import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";

const PAGE_URL = `${brandConfig.studioDomain}/terms`;

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service & Creative Production Terms | Designmela Studio" },
      {
        name: "description",
        content:
          "Website terms of use alongside project scope, intellectual property distinctions, portfolio written permission and client review guidelines at Designmela Studio.",
      },
      { property: "og:title", content: "Terms of Service | Designmela Studio" },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <StudioLayout>
      <main className="legal-main">
        <div className="legal-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">Terms of Service</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            WEBSITE &amp; SERVICE FRAMEWORK · EFFECTIVE DEC 2, 2026
          </p>
          <h1 className="legal-heading">Terms of Service &amp; Project Framework</h1>
          <p className="legal-meta">
            Effective Date: December 2, 2026 · Enquiries:{" "}
            <a href={`mailto:${brandConfig.contactEmail}`}>{brandConfig.contactEmail}</a>
          </p>

          <div className="legal-body">
            <h2>Part I — Website Terms of Use</h2>

            <h3>1. Using This Website</h3>
            <p>
              By accessing {brandConfig.studioDomain.replace("https://", "")}, you agree to use the
              website lawfully and avoid attempting unauthorized access, automated scraping,
              denial-of-service interference, or uploading malicious files through our forms.
            </p>

            <h3>2. Website Intellectual Property &amp; Concept Samples</h3>
            <p>
              All studio layout, copy, code, visual compositions, case studies, and fictional
              demonstration campaigns (such as SOLÈNE and KOTO) remain the intellectual property of{" "}
              {brandConfig.fullName} or respective brand owners. Nothing on this site grants a
              license to reuse studio showcase media without written authorization.
            </p>

            <h3>3. Project Enquiries Are Non-Binding</h3>
            <p>
              Submitting an enquiry form, sharing reference briefs, or discussing scope over email
              or WhatsApp does not automatically create a client relationship, bind the studio to
              availability, or constitute acceptance of a commission. All deliverables, timelines,
              pricing, and usage terms take effect only once confirmed in a separate written
              proposal or engagement agreement.
            </p>

            <h3>4. Accuracy, External Links &amp; Availability</h3>
            <p>
              We work to keep capabilities and service descriptions accurate, though examples may be
              updated without notice. External links (such as{" "}
              <a href={brandConfig.parentBrandUrl} target="_blank" rel="noopener noreferrer">
                designmela.com
              </a>{" "}
              or social profiles) are governed by their own terms and privacy practices. While we
              aim for dependable uptime, continuous uninterrupted access cannot be guaranteed.
            </p>

            <h3>5. Limitation of Liability &amp; Governing Law</h3>
            <p>
              To the fullest extent permitted by applicable law, {brandConfig.fullName} is not
              liable for indirect or consequential losses arising from browsing this website or
              temporary unavailability. Formal governing jurisdiction and dispute-resolution forum
              (aligned with the confirmed Indian operating entity) are specified in each written
              project agreement and pending final legal operator confirmation for general public
              publication.
            </p>

            <hr className="legal-divider" />

            <h2>Part II — Creative Production Service &amp; Project Terms</h2>
            <p>
              Because a studio production commission differs from browsing a public site, formal
              engagements follow these structured service principles (finalized per signed SOW /
              written proposal):
            </p>

            <h3>6. Project Scope, Revisions &amp; Approval</h3>
            <ul>
              <li>
                Every proposal specifies included creative disciplines, asset counts, aspect ratios,
                delivery formats, dependency inputs required from the client, target schedule
                windows, and included revision rounds.
              </li>
              <li>
                Concept changes beyond agreed revision stages or newly added SKUs are quoted as
                separate change requests before additional work begins.
              </li>
              <li>
                Scope encompasses creative direction and asset production (product photography,
                e-commerce visuals, AI UGC/video, carousels, and advertising creatives). Website
                development, e-commerce store builds, media buying, and ad-account management are
                explicitly excluded unless separately agreed.
              </li>
            </ul>

            <h3>7. Quotations, Payments &amp; Cancellations</h3>
            <p>
              Project fees, milestone payment schedules (such as booking deposits and pre-final
              delivery balances where agreed), applicable taxes, and cancellation or pause
              conditions are confirmed transparently in writing within each proposal before work
              starts.
            </p>

            <h3>8. Intellectual Property &amp; AI-Assisted Assets</h3>
            <p>
              Written project agreements clearly separate ownership and licensing across categories:
            </p>
            <ul>
              <li>
                <strong>Client-Supplied Assets:</strong> Brand trademarks, packaging artwork,
                product references, and logos remain 100% owned by the client.
              </li>
              <li>
                <strong>Studio-Created &amp; Final Deliverables:</strong> Agreed final exported
                stills, videos, and carousels receive agreed commercial usage rights upon settlement
                of contracted fees. Underlying project/working source files remain separate unless
                expressly included in the proposal.
              </li>
              <li>
                <strong>Third-Party &amp; Licensed Material:</strong> Fonts, audio tracks, or stock
                elements remain subject to third-party licensor terms.
              </li>
              <li>
                <strong>AI-Assisted Outputs:</strong> Copyrightability and exclusivity over purely
                AI-generated visual elements vary across jurisdictions and upstream tool terms.
                Designmela Studio combines human art direction, curation, compositing, and
                post-production alongside software tools, without promising universal statutory
                exclusivity over raw AI outputs beyond what applicable law and tool terms permit.
              </li>
            </ul>

            <h3>9. Portfolio Display Permissions (Strict Opt-In Only)</h3>
            <div className="legal-callout">
              <p className="legal-callout-title">Explicit Written Permission Required</p>
              <p>
                Client work, unpublished products, confidential briefs, and delivered creative
                assets are never added to Designmela Studio&apos;s public portfolio, website, social
                feeds, or promotional case studies without separate explicit written permission from
                the client. Submitting an enquiry or completing a project is never treated as
                portfolio consent.
              </p>
            </div>

            <h3>10. Synthetic Performers, Likeness Rights &amp; Product Accuracy</h3>
            <ul>
              <li>
                <strong>Performers &amp; Likeness:</strong> Where virtual characters or synthetic
                presenters are agreed for a campaign, they are wholly synthetic creations—never real
                people or real customer testimonials. No real person&apos;s face, voice, name, or
                likeness is depicted without documented authorization.
              </li>
              <li>
                <strong>Product Claims &amp; Review:</strong> Clients remain responsible for
                supplying accurate product specifications, packaging labels, ingredient details,
                regulatory disclosures, and compliant advertising claims. Designmela Studio applies
                human visual quality checks for obvious errors prior to handover, while recognizing
                that automated software generation requires careful human verification.
              </li>
            </ul>
          </div>
        </div>
      </main>
    </StudioLayout>
  );
}
