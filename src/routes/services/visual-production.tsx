import { createFileRoute } from "@tanstack/react-router";
import { studioProjects, studioServices } from "../../data/projects";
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
    ],
  }),
  component: VisualProductionServicePage,
});

function VisualProductionServicePage() {
  const service = studioServices[0]!;
  const otherServices = studioServices.filter((s) => s.id !== service.id);
  const relatedProjects = studioProjects
    .filter(
      (p) =>
        p.category === "AI Product Photography" ||
        p.category === "Packaging & Product Design" ||
        p.category === "One Product, Multiple Concepts",
    )
    .slice(0, 6);

  return (
    <ServiceDepartmentPage
      service={service}
      relatedProjects={relatedProjects}
      otherServices={otherServices}
    />
  );
}
