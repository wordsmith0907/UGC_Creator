import { createFileRoute } from "@tanstack/react-router";
import { studioProjects, studioServices } from "../../data/projects";
import { brandConfig } from "../../data/studio-config";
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
      { property: "og:title", content: "Social Media & Content | Designmela Studio" },
      { property: "og:url", content: `${brandConfig.studioDomain}/services/social-content` },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}/services/social-content` }],
  }),
  component: SocialContentServicePage,
});

function SocialContentServicePage() {
  const service = studioServices[2]!;
  const otherServices = studioServices.filter((s) => s.id !== service.id);
  const relatedProjects = studioProjects.filter((p) => p.category === "Social Content").slice(0, 6);

  return (
    <ServiceDepartmentPage
      service={service}
      relatedProjects={relatedProjects}
      otherServices={otherServices}
    />
  );
}
