import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";

const PAGE_URL = `${brandConfig.studioDomain}/accessibility`;

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility Statement | Designmela Studio" },
      {
        name: "description",
        content:
          "Designmela Studio's accessibility approach toward WCAG 2.2 AA navigation, keyboard access, reduced motion and accessible forms.",
      },
      { property: "og:title", content: "Accessibility | Designmela Studio" },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: AccessibilityPage,
});

function AccessibilityPage() {
  return (
    <StudioLayout>
      <main className="legal-main">
        <div className="legal-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">Accessibility</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            INCLUSIVE DESIGN · WCAG 2.2 AA TARGET
          </p>
          <h1 className="legal-heading">Accessibility Commitment</h1>
          <p className="legal-meta">
            Accessibility Feedback:{" "}
            <a href={`mailto:${brandConfig.contactEmail}`}>{brandConfig.contactEmail}</a>
          </p>

          <div className="legal-body">
            <h2>1. Practical Measures Built Into This Website</h2>
            <ul>
              <li>
                <strong>Semantic Structure &amp; Landmarks:</strong> Headings, header navigation,
                main content, forms, and dialogs use semantic landmarks and descriptive ARIA labels.
              </li>
              <li>
                <strong>Keyboard-Only Operation:</strong> Navigation dropdowns, portfolio
                lightboxes, carousel slide buttons, cookie preference modals, and project enquiry
                forms work without a mouse, supporting Tab navigation and Escape key dismissal.
              </li>
              <li>
                <strong>Visible Focus Indicators:</strong> High-contrast focus outlines remain
                preserved across interactive controls and links.
              </li>
              <li>
                <strong>Reduced Motion Support:</strong> Our centralised video controller and CSS
                transitions automatically honour <code>prefers-reduced-motion: reduce</code>,
                disabling background video autoplay and transitions for motion-sensitive visitors.
              </li>
              <li>
                <strong>Media Restraint &amp; Audio Safety:</strong> Showcase videos default to
                muted state on load; unmuted playback starts only on explicit user interaction, and
                only one video plays on screen at a time.
              </li>
              <li>
                <strong>Accessible Forms &amp; Clear Feedback:</strong> Inputs link cleanly to{" "}
                <code>&lt;label&gt;</code> elements, descriptive validation messages, and live
                status regions without relying on colour alone.
              </li>
            </ul>

            <h2>2. Ongoing Improvements &amp; Contact</h2>
            <p>
              We work continually toward WCAG 2.2 AA conformance across desktop and mobile
              viewports, including extending descriptive transcripts/captions on future client video
              showcases. If you encounter any barrier or need information in an alternative format,
              please write to{" "}
              <a href={`mailto:${brandConfig.contactEmail}`}>{brandConfig.contactEmail}</a> or call{" "}
              <a href={brandConfig.phoneHref}>{brandConfig.phoneDisplay}</a>.
            </p>
          </div>
        </div>
      </main>
    </StudioLayout>
  );
}
