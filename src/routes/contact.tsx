import { createFileRoute } from "@tanstack/react-router";
import { StudioLayout } from "../components/StudioLayout";
import { EditorialContact } from "../components/EditorialContact";
import { brandConfig } from "../data/studio-config";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } =>
    typeof search["service"] === "string" ? { service: search["service"] } : {},
  head: () => ({
    meta: [
      { title: "Start a Project · International Creative Enquiries | Designmela Studio" },
      {
        name: "description",
        content:
          "India-based creative production studio working with brands worldwide. Enquire about AI UGC video production, AI product photography, Reels, virtual models and carousel design.",
      },
      { property: "og:title", content: "Start a Project | Designmela Studio" },
      {
        property: "og:description",
        content:
          "India-based creative production working globally. Start an enquiry via project brief, WhatsApp (+91 9599320907), or hello@designmela.com.",
      },
      { property: "og:url", content: `${brandConfig.studioDomain}/contact` },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}/contact` }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { service } = Route.useSearch();

  return (
    <StudioLayout>
      <main style={{ paddingTop: "72px" }}>
        <EditorialContact preselectedService={service} initialExpanded />
      </main>
    </StudioLayout>
  );
}
