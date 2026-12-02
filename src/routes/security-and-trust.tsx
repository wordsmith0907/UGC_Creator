import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";

const PAGE_URL = `${brandConfig.studioDomain}/security-and-trust`;

export const Route = createFileRoute("/security-and-trust")({
  head: () => ({
    meta: [
      { title: "Security, Confidentiality & Client Asset Trust | Designmela Studio" },
      {
        name: "description",
        content:
          "How Designmela Studio protects confidential product briefs, unpublished packshots, enquiry submissions, website headers and AI tool workflows.",
      },
      { property: "og:title", content: "Security & Trust | Designmela Studio" },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: SecurityAndTrustPage,
});

function SecurityAndTrustPage() {
  return (
    <StudioLayout>
      <main className="legal-main">
        <div className="legal-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">Security &amp; Trust</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            CONFIDENTIALITY &amp; SECURITY ARCHITECTURE
          </p>
          <h1 className="legal-heading">Your brand. Your ideas. Your assets. Treated with care.</h1>
          <p className="legal-meta">
            Security &amp; Confidentiality Contact:{" "}
            <a href={`mailto:${brandConfig.contactEmail}`}>{brandConfig.contactEmail}</a>
          </p>

          <div className="legal-callout">
            <p className="legal-callout-title">Core Confidentiality Promise</p>
            <p>
              Your unpublished product images, creative briefs, reference files and project
              materials are treated as confidential. We do not publish or use your project materials
              for promotional purposes without your explicit written permission.
            </p>
          </div>

          <div className="legal-body">
            <h2>1. Technical Controls Active on This Website</h2>
            <ul>
              <li>
                <strong>Encrypted Transport &amp; HTTP Security Headers:</strong> Responses enforce
                Content-Security-Policy (CSP), <code>X-Frame-Options: DENY</code>,{" "}
                <code>X-Content-Type-Options: nosniff</code>,{" "}
                <code>Referrer-Policy: strict-origin-when-cross-origin</code>, restricted{" "}
                <code>Permissions-Policy</code>, and HTTPS HSTS headers on production hosting.
              </li>
              <li>
                <strong>Enquiry Endpoint Protection:</strong> The server handler (
                <code>/api/enquiry</code>) enforces same-origin validation against cross-site POSTs,
                size limits, server-side input verification, honeypot filtering, and sliding rate
                limits—without printing sensitive brief fields in public logs.
              </li>
              <li>
                <strong>Upload File Verification:</strong> Optional reference packshots and PDF
                briefs (up to 5 MB) are validated on both client and server against strict
                allowlists (JPG, PNG, WebP, PDF) and verified using binary magic-byte header checks
                before acceptance. Uploaded client files are never saved into public web folders.
              </li>
              <li>
                <strong>Secrets Isolation:</strong> API endpoints, webhook targets, and private
                credentials live strictly in server-side deployment environment variables and are
                never exposed inside browser JavaScript bundles.
              </li>
              <li>
                <strong>Analytics &amp; Privacy Isolation:</strong> Project descriptions, briefs,
                contact info, and attached assets are never transmitted to optional analytics or
                tracking services.
              </li>
            </ul>

            <h2>2. Client File Handling &amp; Access Separation</h2>
            <p>
              Currently, Designmela Studio does not host an open multi-tenant client portal;
              submitted briefs and delivered files are handled exclusively within authorised
              internal studio workflows rather than user-facing shared folders. One client&apos;s
              unpublished files are never placed in directories accessible to other clients or site
              visitors, and public showcase media consists solely of studio concept works or
              explicitly authorised client examples.
            </p>

            <h2>3. Third-Party Infrastructure &amp; AI Tool Disclosure</h2>
            <p>
              Necessary external providers may process information under strict operational need:
            </p>
            <ul>
              <li>
                <strong>Application Hosting:</strong> Static assets and SSR endpoints hosted on
                managed edge cloud infrastructure providing encryption in transit and provider-level
                access controls.
              </li>
              <li>
                <strong>Studio Communications:</strong> Configured transactional email / webhook
                services,{" "}
                <a href={`mailto:${brandConfig.contactEmail}`}>{brandConfig.contactEmail}</a>, and
                WhatsApp direct studio channels. For highly confidential unreleased hardware or
                embargoed files, we recommend requesting an encrypted private transfer link or NDA
                prior to attaching files.
              </li>
              <li>
                <strong>AI-Assisted Production Providers:</strong> When generating or refining
                campaign visuals, selected product references may be processed through contracted
                generative imaging/video platforms. We configure commercial/opt-out training
                controls where offered by each provider, review vendor data terms prior to
                enterprise client onboarding, and confirm provider specifics whenever a client
                requires bespoke closed-training or NDA workflows.
              </li>
            </ul>

            <h2>4. Incident Response Process</h2>
            <p>
              In the event of a suspected unauthorized access incident or credential issue involving
              studio systems, our internal protocol covers:
            </p>
            <ol>
              <li>Immediately isolating affected access tokens, storage shares, or API keys.</li>
              <li>Preserving relevant hosting and gateway logs for assessment.</li>
              <li>Identifying what briefs or assets may have been exposed.</li>
              <li>
                Notifying affected clients promptly and complying with applicable breach
                notification rules where required.
              </li>
              <li>
                Remediating underlying configuration vulnerabilities before resuming transfers.
              </li>
            </ol>
          </div>
        </div>
      </main>
    </StudioLayout>
  );
}
