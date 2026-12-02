import { createFileRoute } from "@tanstack/react-router";
import { studioProjects, studioServices } from "../../data/projects";
import { ServiceDepartmentPage } from "../../components/ServiceDepartmentPage";

export const Route = createFileRoute("/services/video-production")({
  head: () => ({
    meta: [
      { title: "AI Video Production | Designmela Studio" },
      {
        name: "description",
        content:
          "Vertical AI UGC videos, creator-style product reels and brand showcase commercials engineered for modern social feeds.",
      },
    ],
  }),
  component: VideoProductionServicePage,
});

function VideoProductionServicePage() {
  const service = studioServices[1]!;
  const otherServices = studioServices.filter((s) => s.id !== service.id);
  const relatedProjects = studioProjects
    .filter((p) => p.category === "Product Films" || p.category === "Creator Content")
    .slice(0, 6);

  return (
    <ServiceDepartmentPage
      service={service}
      relatedProjects={relatedProjects}
      otherServices={otherServices}
    />
  );
}
