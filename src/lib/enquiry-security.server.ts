// Server-side enquiry security: CORS/origin check, rate limiting, honeypot,
// validation, MIME + binary magic-byte inspection, and safe env forwarding.

export interface EnquiryPayloadResult {
  status: number;
  body: {
    success: boolean;
    unconfigured?: boolean;
    error?: string;
    message?: string;
  };
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const ipHits = new Map<string, number[]>();

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB strict cap
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  if (ipHits.size > 500) {
    for (const [key, list] of ipHits.entries()) {
      if (list.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        ipHits.delete(key);
      }
    }
  }
  return true;
}

function sanitizeFilename(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
  return cleaned || "reference-file";
}

function matchesBinarySignature(bytes: Uint8Array, mime: string, ext: string): boolean {
  if (bytes.length < 4) return false;

  // JPEG: FF D8 FF
  if (mime === "image/jpeg" || ext === "jpg" || ext === "jpeg") {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (mime === "image/png" || ext === "png") {
    return (
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47
    );
  }
  // WebP: RIFF....WEBP
  if (mime === "image/webp" || ext === "webp") {
    return (
      bytes.length >= 12 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    );
  }
  // PDF: %PDF-
  if (mime === "application/pdf" || ext === "pdf") {
    return (
      bytes.length >= 5 &&
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46 &&
      bytes[4] === 0x2d
    );
  }
  return false;
}

export async function handleEnquiryApiRequest(request: Request): Promise<EnquiryPayloadResult> {
  if (request.method !== "POST") {
    return {
      status: 405,
      body: { success: false, error: "Method not allowed." },
    };
  }

  // Same-origin / CSRF origin check
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      const originUrl = new URL(origin);
      if (originUrl.host !== host) {
        return {
          status: 403,
          body: { success: false, error: "Cross-origin enquiry submission rejected." },
        };
      }
    } catch {
      return {
        status: 400,
        body: { success: false, error: "Invalid request origin." },
      };
    }
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp =
    forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip")?.trim() || "local";
  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        success: false,
        error:
          "Too many enquiry attempts. Please wait a few minutes or email hello@designmela.com.",
      },
    };
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader && Number(contentLengthHeader) > 6.5 * 1024 * 1024) {
    return {
      status: 413,
      body: {
        success: false,
        error: "Request size exceeds limit. Keep optional reference files under 5 MB.",
      },
    };
  }

  const contentType = request.headers.get("content-type") || "";
  const fields: Record<string, string> = {};
  let attachedMeta: { name: string; mime: string; sizeBytes: number } | null = null;

  try {
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      for (const [k, v] of formData.entries()) {
        if (typeof v === "string") {
          fields[k] = v.slice(0, 3500);
        } else if (k === "referenceFile" && v.size > 0) {
          if (v.size > MAX_UPLOAD_BYTES) {
            return {
              status: 413,
              body: { success: false, error: "Attached file exceeds the 5 MB limit." },
            };
          }
          const mime = (v.type || "").toLowerCase();
          const safeName = sanitizeFilename(v.name || "reference");
          const ext = (safeName.split(".").pop() || "").toLowerCase();
          if (!ALLOWED_MIME_TYPES.has(mime)) {
            return {
              status: 400,
              body: {
                success: false,
                error: "Unsupported file format. Only JPG, PNG, WebP, and PDF files are accepted.",
              },
            };
          }
          const buf = new Uint8Array(await v.arrayBuffer());
          if (!matchesBinarySignature(buf, mime, ext)) {
            return {
              status: 400,
              body: {
                success: false,
                error: "Uploaded file signature does not match the declared file type.",
              },
            };
          }
          attachedMeta = { name: safeName, mime, sizeBytes: v.size };
        }
      }
    } else if (contentType.includes("application/json")) {
      const json = (await request.json()) as Record<string, unknown>;
      for (const [k, v] of Object.entries(json)) {
        if (typeof v === "string") fields[k] = v.slice(0, 3500);
        else if (Array.isArray(v)) fields[k] = v.filter((x) => typeof x === "string").join(", ");
        else if (typeof v === "boolean") fields[k] = v ? "Yes" : "No";
      }
    } else {
      return {
        status: 415,
        body: { success: false, error: "Unsupported request content type." },
      };
    }
  } catch {
    return {
      status: 400,
      body: { success: false, error: "Malformed enquiry payload." },
    };
  }

  // Honeypot anti-spam trap (hidden field must stay blank)
  if ((fields["companyWebsiteConfirm"] || "").trim().length > 0) {
    return {
      status: 400,
      body: { success: false, error: "Automated submission rejected." },
    };
  }

  // Server-side validation of essential fields
  const name = (fields["name"] || "").trim();
  const email = (fields["email"] || "").trim();
  const brand = (fields["brand"] || "").trim();
  const country = (fields["country"] || "").trim();
  const service = (fields["service"] || "").trim();
  const message = (fields["message"] || "").trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || name.length > 100) {
    return { status: 400, body: { success: false, error: "Please provide a valid name." } };
  }
  if (!email || !emailRegex.test(email)) {
    return {
      status: 400,
      body: { success: false, error: "Please provide a valid email address." },
    };
  }
  if (!brand || brand.length > 120) {
    return { status: 400, body: { success: false, error: "Please provide your brand name." } };
  }
  if (!country) {
    return {
      status: 400,
      body: { success: false, error: "Please indicate your country or market." },
    };
  }
  if (!service) {
    return {
      status: 400,
      body: { success: false, error: "Please choose a creative service." },
    };
  }
  if (!message || message.length < 10) {
    return {
      status: 400,
      body: { success: false, error: "Please share at least a short project brief." },
    };
  }

  const envVars = (typeof process !== "undefined" ? process.env : {}) || {};
  const serverWebhook = envVars["CONTACT_WEBHOOK_URL"];

  if (serverWebhook) {
    try {
      const upstreamPayload = {
        studio: "Designmela Studio",
        name,
        email,
        brand,
        country,
        service,
        message,
        website: fields["website"] || "",
        budget: fields["budget"] || "",
        preferredMethod: fields["preferredMethod"] || "Email",
        timeline: fields["timeline"] || "",
        referenceLinks: fields["referenceLinks"] || "",
        launchStage: fields["launchStage"] || "",
        neededAssets: fields["neededAssets"] || "",
        assetQuantity: fields["assetQuantity"] || "",
        hasExistingPhotography: fields["hasExistingPhotography"] || "",
        targetPlatforms: fields["targetPlatforms"] || "",
        portfolioPermissionInterest: fields["portfolioPermissionInterest"] || "No",
        attachedFileMetadata: attachedMeta,
        submittedAt: new Date().toISOString(),
      };

      const upstreamRes = await fetch(serverWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(upstreamPayload),
      });

      if (!upstreamRes.ok) {
        return {
          status: 502,
          body: {
            success: false,
            error: "Unable to confirm brief dispatch. Please email hello@designmela.com directly.",
          },
        };
      }

      return {
        status: 200,
        body: { success: true, message: "Brief received." },
      };
    } catch {
      return {
        status: 502,
        body: {
          success: false,
          error: "Network error reaching studio inbox. Please email hello@designmela.com directly.",
        },
      };
    }
  }

  return {
    status: 503,
    body: {
      success: false,
      unconfigured: true,
      error:
        "Server enquiry delivery is not yet wired to CONTACT_WEBHOOK_URL. Please send your brief directly to hello@designmela.com or WhatsApp +91 9599320907.",
    },
  };
}
