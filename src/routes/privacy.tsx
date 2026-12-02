import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { brandConfig } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: `Privacy Policy Redirect | ${brandConfig.fullName}` },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}/privacy-policy` }],
  }),
  component: LegacyPrivacyRedirect,
});

function LegacyPrivacyRedirect() {
  if (typeof window !== "undefined") {
    return <Navigate to="/privacy-policy" replace />;
  }

  return (
    <StudioLayout>
      <main className="legal-main">
        <div className="legal-container">
          <h1 className="legal-heading">Privacy Policy Moved</h1>
          <p className="legal-meta">
            Our complete Privacy Policy is published at{" "}
            <Link to="/privacy-policy">/privacy-policy</Link>.
          </p>
        </div>
      </main>
    </StudioLayout>
  );
}
