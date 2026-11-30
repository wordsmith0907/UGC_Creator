import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig } from "../data/studio-config";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: `Privacy Policy | ${brandConfig.fullName}` },
      {
        name: "description",
        content: `Privacy notice for ${brandConfig.fullName}.`,
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="privacy-page">
      <header className="site-nav is-scrolled">
        <Link className="site-nav-brand" to="/" aria-label="Designmela Studio Home">
          <img
            src={brandConfig.logoDark}
            alt={brandConfig.fullName}
            className="site-nav-logo"
            draggable={false}
          />
        </Link>
        <Link className="site-nav-cta" to="/">
          Back to Studio
        </Link>
      </header>

      <main className="privacy-main">
        <div className="privacy-container">
          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            LEGAL NOTICE · PLACEHOLDER
          </p>
          <h1 className="privacy-heading">Privacy Policy</h1>
          <p className="privacy-updated">
            {brandConfig.fullName} · {brandConfig.studioDomain.replace("https://", "")}
          </p>

          <div className="privacy-body">
            <p>
              This Privacy Policy page is a placeholder prepared for{" "}
              <strong>{brandConfig.fullName}</strong> (part of{" "}
              <a href={brandConfig.parentBrandUrl} target="_blank" rel="noopener noreferrer">
                {brandConfig.parentBrandName}
              </a>
              ). Final legal terms should be reviewed and published prior to public launch.
            </p>

            <h2>1. Information We Collect</h2>
            <p>
              When you submit a project enquiry through our contact form, we collect the details you
              voluntarily provide—including your name, email address, brand or company name,
              requested service, project description, and optional brief links.
            </p>

            <h2>2. How Information Is Used</h2>
            <p>
              Submitted project details are used strictly to respond to your enquiry, evaluate
              creative direction scope, and communicate about potential studio collaborations.
            </p>

            <h2>3. Contact</h2>
            <p>
              For questions regarding this privacy notice or submitted enquiries, contact{" "}
              <a href={`mailto:${brandConfig.contactEmail}`}>{brandConfig.contactEmail}</a>.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
