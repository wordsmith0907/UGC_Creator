import { createFileRoute } from "@tanstack/react-router";
import { studioProjects, studioServices } from "../../data/projects";
import { brandConfig } from "../../data/studio-config";
import { ServiceDepartmentPage } from "../../components/ServiceDepartmentPage";

export const Route = createFileRoute("/services/visual-production")({
  head: () => ({
    meta: [
      { title: "AI Visual Production | Designmela Studio" },
      {
        name: "description",
        content:
          "AI Product Photography, packaging visuals, e-commerce images, seasonal campaign creative and multi-concept lookbooks by Designmela Studio.",
      },
      { property: "og:title", content: "AI Visual Production | Designmela Studio" },
      { property: "og:url", content: `${brandConfig.studioDomain}/services/visual-production` },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}/services/visual-production` }],
  }),
  component: VisualProductionServicePage,
});

function VisualProductionServicePage() {
  const service = studioServices[0]!;
  const otherServices = studioServices.filter((s) => s.id !== service.id);
  const relatedProjects = studioProjects
    .filter((p) => p.category === "Product Worlds" || p.category === "Campaign Concepts")
    .slice(0, 6);

  return (
    <ServiceDepartmentPage
      service={service}
      relatedProjects={relatedProjects}
      otherServices={otherServices}
    />
  );
}
