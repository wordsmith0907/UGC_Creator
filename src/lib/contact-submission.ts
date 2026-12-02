import { brandConfig } from "../data/studio-config";

/**
 * Contact Submission Adapter — Designmela Studio
 *
 * Handles validation, client-side rate limiting, sanitized dispatch,
 * and confirmed delivery reporting for the Editorial Project Enquiry Experience.
 *
 * Configuration:
 * 1. Transactional Email API / Webhook (Preferred):
 *    Set environment variable `VITE_CONTACT_API_URL` to your production endpoint
 *    (e.g., Resend webhook, Formspree endpoint, or serverless function).
 *
 * 2. Test / Development Mode:
 *    Set `VITE_CONTACT_TEST_MODE="true"` to safely simulate confirmed API acceptance
 *    without sending real emails.
 *
 * 3. Recipient Email Placeholder:
 *    Configured in `src/data/studio-config.ts` (`brandConfig.contactEmail`).
 */

export interface ContactFormData {
  name: string;
  email: string;
  brand: string;
  country: string;
  service: string;
  message: string;
  website?: string;
  budget?: string;
  preferredMethod?: string;
  timeline?: string;
  referenceLinks?: string;
  launchStage?: string;
  neededAssets?: string[];
  assetQuantity?: string;
  hasExistingPhotography?: string;
  targetPlatforms?: string[];
  portfolioPermissionInterest?: boolean;
  companyWebsiteConfirm?: string;
  referenceFile?: File | null;
}

export interface FormErrors {
  name?: string;
  email?: string;
  brand?: string;
  country?: string;
  service?: string;
  message?: string;
}

export interface SubmissionResult {
  success: boolean;
  error?: string | undefined;
  unconfigured?: boolean | undefined;
}

// Client-side rate-limiting / duplicate prevention state
const RATE_LIMIT_WINDOW_MS = 30000; // 30 seconds
let lastSubmissionTimestamp = 0;
let lastSubmissionHash = "";

/**
 * Validates the contact form inputs according to Section 08 brief:
 * Required: Name, Email address, Brand / Company, Service required, Project description
 */
export function validateContactForm(data: ContactFormData): FormErrors {
  const errors: FormErrors = {};

  const trimmedName = data.name.trim();
  if (!trimmedName) {
    errors.name = "Please enter your name.";
  } else if (trimmedName.length > 100) {
    errors.name = "Name must be less than 100 characters.";
  }

  const trimmedEmail = data.email.trim();
  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  const trimmedBrand = data.brand.trim();
  if (!trimmedBrand) {
    errors.brand = "Please enter your business or brand name.";
  } else if (trimmedBrand.length > 120) {
    errors.brand = "Brand or company name must be under 120 characters.";
  }

  const trimmedCountry = data.country.trim();
  if (!trimmedCountry) {
    errors.country = "Please select or enter your country.";
  }

  const trimmedService = data.service.trim();
  if (!trimmedService) {
    errors.service = "Please select a creative discipline.";
  }

  const trimmedMessage = data.message.trim();
  if (!trimmedMessage) {
    errors.message = "Please describe your project or creative idea.";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Please include a few more details (at least 10 characters).";
  } else if (trimmedMessage.length > 3000) {
    errors.message = "Project description must be under 3,000 characters.";
  }

  return errors;
}

/**
 * Extracts the first name safely for personalization.
 */
export function extractFirstName(fullName: string): string {
  const clean = fullName.trim();
  if (!clean) return "";
  const first = clean.split(/\s+/)[0];
  if (!first || first.length > 30 || !/^[A-Za-zÀ-ÖØ-öø-ÿ'-]+$/.test(first)) {
    return "";
  }
  return first;
}

/**
 * Submits the project enquiry to the configured backend or reports unconfigured state.
 * Only returns { success: true } after verified provider acceptance.
 */
export async function submitContactForm(data: ContactFormData): Promise<SubmissionResult> {
  const now = Date.now();
  const submissionHash = `${data.email.trim().toLowerCase()}:${data.brand.trim().toLowerCase()}:${data.message.trim()}`;

  // Duplicate submission protection
  if (
    lastSubmissionHash === submissionHash &&
    now - lastSubmissionTimestamp < RATE_LIMIT_WINDOW_MS
  ) {
    return {
      success: false,
      error:
        "You recently submitted this identical enquiry. Please wait a moment before trying again.",
    };
  }

  // Rate limiting check
  if (now - lastSubmissionTimestamp < 5000) {
    return {
      success: false,
      error: "Please wait a few seconds between submissions.",
    };
  }

  const env = (import.meta as unknown as { env?: Record<string, string> }).env || {};
  const apiUrl = env["VITE_CONTACT_API_URL"] || "/api/enquiry";
  const isTestMode = env["VITE_CONTACT_TEST_MODE"] === "true" || env["MODE"] === "test";

  // Safe testing mode (for automated / local test without sending live email)
  if (isTestMode && !env["VITE_CONTACT_API_URL"]) {
    await new Promise((res) => setTimeout(res, 750));
    lastSubmissionTimestamp = now;
    lastSubmissionHash = submissionHash;
    return { success: true };
  }

  try {
    let response: Response;
    if (data.referenceFile) {
      const fd = new FormData();
      fd.set("name", data.name.trim());
      fd.set("email", data.email.trim());
      fd.set("brand", data.brand.trim());
      fd.set("country", data.country.trim());
      fd.set("service", data.service.trim());
      fd.set("message", data.message.trim());
      fd.set("website", data.website?.trim() || "");
      fd.set("budget", data.budget?.trim() || "");
      fd.set("preferredMethod", data.preferredMethod?.trim() || "Email");
      fd.set("timeline", data.timeline?.trim() || "");
      fd.set("referenceLinks", data.referenceLinks?.trim() || "");
      fd.set("launchStage", data.launchStage?.trim() || "");
      fd.set("neededAssets", data.neededAssets?.join(", ") || "");
      fd.set("assetQuantity", data.assetQuantity?.trim() || "");
      fd.set("hasExistingPhotography", data.hasExistingPhotography?.trim() || "");
      fd.set("targetPlatforms", data.targetPlatforms?.join(", ") || "");
      fd.set("portfolioPermissionInterest", data.portfolioPermissionInterest ? "Yes" : "No");
      fd.set("companyWebsiteConfirm", data.companyWebsiteConfirm || "");
      fd.set("referenceFile", data.referenceFile, data.referenceFile.name);

      response = await fetch(apiUrl, { method: "POST", body: fd });
    } else {
      const payload = {
        studio: brandConfig.fullName,
        name: data.name.trim(),
        email: data.email.trim(),
        brand: data.brand.trim(),
        country: data.country.trim(),
        service: data.service.trim(),
        message: data.message.trim(),
        website: data.website?.trim() || "",
        budget: data.budget?.trim() || "",
        preferredMethod: data.preferredMethod?.trim() || "Email",
        timeline: data.timeline?.trim() || "",
        referenceLinks: data.referenceLinks?.trim() || "",
        launchStage: data.launchStage?.trim() || "",
        neededAssets: data.neededAssets?.join(", ") || "",
        assetQuantity: data.assetQuantity?.trim() || "",
        hasExistingPhotography: data.hasExistingPhotography?.trim() || "",
        targetPlatforms: data.targetPlatforms?.join(", ") || "",
        portfolioPermissionInterest: data.portfolioPermissionInterest ? "Yes" : "No",
        companyWebsiteConfirm: data.companyWebsiteConfirm || "",
        to: brandConfig.contactEmail,
        replyTo: data.email.trim(),
        submittedAt: new Date().toISOString(),
      };

      response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
    }

    const resJson = (await response.json().catch(() => ({}))) as {
      success?: boolean;
      error?: string;
      unconfigured?: boolean;
    };

    if (!response.ok || !resJson.success) {
      return {
        success: false,
        unconfigured: resJson.unconfigured,
        error:
          resJson.error ||
          "Your enquiry couldn't be confirmed. Please try again, or reach us at hello@designmela.com.",
      };
    }

    lastSubmissionTimestamp = now;
    lastSubmissionHash = submissionHash;
    return { success: true };
  } catch {
    return {
      success: false,
      error:
        "Your enquiry couldn't be confirmed. Please try again, or email hello@designmela.com directly.",
    };
  }
}
