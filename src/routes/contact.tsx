import { createFileRoute } from "@tanstack/react-router";
import { StudioLayout } from "../components/StudioLayout";
import { EditorialContact } from "../components/EditorialContact";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } =>
    typeof search["service"] === "string" ? { service: search["service"] } : {},
  head: () => ({
    meta: [
      { title: "Start a Project · Contact | Designmela Studio" },
      {
        name: "description",
        content:
          "Start a creative production enquiry with Designmela Studio via form, WhatsApp, phone or email.",
      },
    ],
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
