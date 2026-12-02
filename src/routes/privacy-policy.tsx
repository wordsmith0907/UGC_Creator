import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig } from "../data/studio-config";
import { consentManager, CONSENT_POLICY_VERSION } from "../lib/consent-manager";
import { StudioLayout } from "../components/StudioLayout";

const PAGE_URL = `${brandConfig.studioDomain}/privacy-policy`;

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy & Data Protection | Designmela Studio" },
      {
        name: "description",
        content:
          "How Designmela Studio collects, safeguards and handles enquiry details, confidential product briefs, cookies and client privacy requests.",
      },
      { property: "og:title", content: "Privacy Policy | Designmela Studio" },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <StudioLayout>
      <main className="legal-main">
        <div className="legal-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">Privacy Policy</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            PRIVACY &amp; DATA PROTECTION · V{CONSENT_POLICY_VERSION}
          </p>
          <h1 className="legal-heading">Privacy Policy</h1>
          <p className="legal-meta">
            Effective Date: December 2, 2026 · Last Updated: December 2, 2026 · Privacy Contact:{" "}
            <a href={`mailto:${brandConfig.contactEmail}`}>{brandConfig.contactEmail}</a>
          </p>

          <div className="legal-callout">
            <p className="legal-callout-title">Confidentiality Commitment</p>
            <p>
              Your project information is treated as confidential. We do not publicly publish your
              briefs, reference files, product information or unpublished creative assets without
              your explicit written permission.
            </p>
          </div>

          <div className="legal-body">
            <h2>1. Who Operates This Website</h2>
            <p>
              This studio website ({brandConfig.studioDomain.replace("https://", "")}) is operated
              under the <strong>{brandConfig.fullName}</strong> brand, an independent India-based
              creative production studio associated with{" "}
              <a href={brandConfig.parentBrandUrl} target="_blank" rel="noopener noreferrer">
                {brandConfig.parentBrandName}
              </a>
              . Where formal engagement agreements or invoices are issued, the contracting
              entity&apos;s complete legal particulars, tax identification, and registered address
              are confirmed in the written proposal prior to project commencement. For privacy
              questions or data requests affecting either Designmela Studio project enquiries or
              coordination with Designmela, contact{" "}
              <a href={`mailto:${brandConfig.contactEmail}`}>{brandConfig.contactEmail}</a>.
            </p>

            <h2>2. Information We Collect</h2>
            <p>We collect only personal and project information necessary to operate the studio:</p>
            <ul>
              <li>
                <strong>Enquiry &amp; Contact Information:</strong> Your name, email address,
                business or brand name, country or target market, selected service, project brief
                description, and phone or WhatsApp contact details if you reach out or request a
                callback.
              </li>
              <li>
                <strong>Optional Brief Materials:</strong> Website or social handles, approximate
                budget range, target timeline, reference links, launch-readiness selections, and any
                optional reference packshot or PDF brief you choose to attach.
              </li>
              <li>
                <strong>Correspondence History:</strong> Email, WhatsApp, or call notes exchanged
                while scoping or delivering a requested project.
              </li>
              <li>
                <strong>Technical &amp; Security Logs:</strong> Minimal server request metadata
                (such as origin checks, HTTP status, and temporary rate-limiting counters) used to
                protect forms and prevent automated abuse.
              </li>
              <li>
                <strong>Cookie &amp; Consent Records:</strong> First-party preference records
                confirming whether optional categories were accepted or rejected, policy version,
                and decision timestamp.
              </li>
            </ul>

            <h2>3. Why Information Is Collected</h2>
            <ul>
              <li>Evaluating and responding to incoming project enquiries.</li>
              <li>Understanding product references, creative requirements, and deliverables.</li>
              <li>Preparing tailored quotations and written production proposals.</li>
              <li>Communicating during active project scoping, direction, and delivery.</li>
              <li>Managing client relationships and fulfilling agreed contractual deliverables.</li>
              <li>
                Securing the application against spam, cross-site abuse, and oversized uploads.
              </li>
              <li>Meeting applicable legal, tax, and record-keeping obligations.</li>
              <li>
                Measuring aggregate site performance only where you grant optional analytics
                consent.
              </li>
            </ul>

            <h2>4. Confidentiality &amp; Necessary Service Providers</h2>
            <p>
              While we never publish your confidential project materials publicly, delivering
              enquiries and creative production requires trusted third-party infrastructure:
            </p>
            <ul>
              <li>
                <strong>Website Hosting &amp; Edge Delivery:</strong> Deployed on cloud application
                hosting (configured for Vercel / Vite SSR edge routing) carrying TLS/HTTPS requests.
              </li>
              <li>
                <strong>Communications &amp; Enquiry Forwarding:</strong> Configured email and
                webhook channels (as set in deployment environment variables) or direct studio
                correspondence via {brandConfig.contactEmail} and WhatsApp (+91 9599320907).
              </li>
              <li>
                <strong>Typography Delivery:</strong> Web fonts loaded from Google Fonts
                (googleapis.com / gstatic.com).
              </li>
              <li>
                <strong>Approved Creative &amp; AI Production Tools:</strong> When executing
                contracted visual or video production, necessary reference inputs may be processed
                in studio software and agreed AI-assisted production tools solely to produce your
                deliverables. Please avoid sending sensitive regulated data unless covered by your
                written project agreement.
              </li>
            </ul>

            <h2>5. No Sale of Personal Information</h2>
            <p>
              Designmela Studio does not sell your personal information, client briefs, or contact
              lists. Optional analytics or marketing scripts do not initialize on initial page load
              and remain blocked unless you expressly accept them via Cookie Preferences. Project
              brief contents and uploaded files are never routed to analytics or advertising pixels.
            </p>

            <h2>6. Data Retention Principles</h2>
            <p>
              We retain information only as long as reasonably required for the purposes outlined
              above, subject to periodic review and legal confirmation:
            </p>
            <div className="legal-table-wrap">
              <table className="legal-table">
                <thead>
                  <tr>
                    <th>Information Category</th>
                    <th>Retention Approach (Owner-Confirmed Schedule)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Unconverted Enquiries</td>
                    <td>
                      Retained for reasonable follow-up and deleted upon written request or periodic
                      studio cleanup once scoping concludes.
                    </td>
                  </tr>
                  <tr>
                    <td>Active Client Project Files</td>
                    <td>Retained throughout production, revisions, and handover milestones.</td>
                  </tr>
                  <tr>
                    <td>Completed Project Files</td>
                    <td>
                      Archived temporarily per written agreement, or purged promptly after final
                      handover if requested in writing.
                    </td>
                  </tr>
                  <tr>
                    <td>Financial &amp; Contractual Records</td>
                    <td>Retained for statutory tax and accounting periods applicable in India.</td>
                  </tr>
                  <tr>
                    <td>Security &amp; Rate-Limit State</td>
                    <td>
                      Short-lived in-memory abuse counters expire automatically within minutes;
                      hosting edge logs follow platform defaults.
                    </td>
                  </tr>
                  <tr>
                    <td>Cookie Consent Preferences</td>
                    <td>
                      Stored first-party in your browser until cleared, expired (180 days), or
                      policy version updates.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>7. Cookies &amp; Privacy Preferences</h2>
            <p>
              Non-essential cookies and tracking technologies stay disabled until you accept them.
              You can review, change, or withdraw your consent at any time.
            </p>
            <p>
              <button
                type="button"
                className="btn-studio-secondary"
                onClick={() => consentManager.openPreferencesModal()}
              >
                Open Cookie Preferences
              </button>
            </p>

            <h2>8. Your Privacy Rights &amp; Requests</h2>
            <p>
              Depending on your jurisdiction (including India&apos;s Digital Personal Data
              Protection framework, GDPR/UK GDPR, or applicable US state laws), you may request
              access to, correction of, or deletion of personal data we hold, or withdraw consent
              for optional processing, subject to legal and contractual exceptions. Send requests to{" "}
              <a href={`mailto:${brandConfig.contactEmail}`}>{brandConfig.contactEmail}</a>.
            </p>

            <h2>9. International Transfers &amp; Policy Updates</h2>
            <p>
              Designmela Studio operates from India and works with international brands across North
              America, Europe, the Middle East, and Asia-Pacific. Hosting, email, or AI software
              infrastructure may process data across jurisdictions using provider-supported security
              and transport encryption. Material updates to this policy will update the Last Updated
              date above and increment the consent version so visitors can re-confirm preferences
              where needed.
            </p>
          </div>
        </div>
      </main>
    </StudioLayout>
  );
}
