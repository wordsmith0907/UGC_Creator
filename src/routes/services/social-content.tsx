import { createFileRoute } from "@tanstack/react-router";
import { studioProjects, studioServices } from "../../data/projects";
import { ServiceDepartmentPage } from "../../components/ServiceDepartmentPage";

export const Route = createFileRoute("/services/social-content")({
  head: () => ({
    meta: [
      { title: "Social Media & Content | Designmela Studio" },
      {
        name: "description",
        content:
          "Cohesive social feed post suites, multi-slide strategy carousels and campaign content systems by Designmela Studio.",
      },
    ],
  }),
  component: SocialContentServicePage,
});

function SocialContentServicePage() {
  const service = studioServices[2]!;
  const otherServices = studioServices.filter((s) => s.id !== service.id);
  const relatedProjects = studioProjects
    .filter((p) => p.category === "Carousels" || p.category === "Social Media Posts")
    .slice(0, 6);

  return (
    <ServiceDepartmentPage
      service={service}
      relatedProjects={relatedProjects}
      otherServices={otherServices}
    />
  );
}
