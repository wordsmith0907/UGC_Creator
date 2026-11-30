import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { getProjectById, studioProjects } from "../../data/projects";
import { StudioLayout } from "../../components/StudioLayout";

export const Route = createFileRoute("/work/$projectId")({
  head: ({ params }) => {
    const project = getProjectById(params.projectId);
    return {
      meta: [
        {
          title: project
            ? `${project.title} | Designmela Studio`
            : "Project Case Study | Designmela Studio",
        },
        {
          name: "description",
          content: project?.concept ?? "Creative production case study by Designmela Studio.",
        },
      ],
    };
  },
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { projectId } = Route.useParams();
  const project = getProjectById(projectId);

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [selectedVariationIdx, setSelectedVariationIdx] = useState<number>(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);

  useEffect(() => {
    setActiveSlideIdx(0);
    setSelectedVariationIdx(0);
    setActiveVideoIdx(0);
  }, [projectId]);

  if (!project) {
    return (
      <StudioLayout>
        <main className="page-hero-band">
          <div className="studio-container">
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              CASE STUDY NOT FOUND
            </p>
            <h1 className="page-hero-title">We couldn&apos;t locate that project.</h1>
            <p className="page-hero-lead">
              Return to the curated portfolio to browse photography, video, social and packaging
              work.
            </p>
            <div className="hero-cta-group" style={{ justifyContent: "flex-start" }}>
              <Link to="/work" className="btn-studio-primary">
                Back to Work Archive →
              </Link>
            </div>
          </div>
        </main>
      </StudioLayout>
    );
  }

  const currentIdx = studioProjects.findIndex((p) => p.id === project.id);
  const nextProject = studioProjects[(currentIdx + 1) % studioProjects.length] ?? studioProjects[0];

  const hasSlides = Boolean(project.slides?.length);
  const activeSlide = hasSlides ? project.slides?.[activeSlideIdx] : undefined;
  const activeVariation = project.variations?.[selectedVariationIdx];
  const activeVideoSpot = project.videoVariations?.[activeVideoIdx];
  const currentVideo = activeVideoSpot?.video ?? project.video;
  const currentPoster = activeVideoSpot?.poster ?? project.poster ?? project.image;

  const displayImage = activeSlide
    ? activeSlide.image
    : activeVariation
      ? activeVariation.image
      : project.image;

  const displayAlt = activeSlide
    ? activeSlide.alt
    : activeVariation
      ? activeVariation.alt
      : project.title;

  return (
    <StudioLayout>
      <main className="project-detail-main">
        <div className="studio-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/work">Work</Link>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
            <span aria-hidden="true">/</span>
            <span className="is-current">{project.title}</span>
          </nav>

          <div className="project-detail-grid">
            <div className="project-detail-media-col">
              <div
                className={`project-detail-stage ${project.mediaFit === "contain" ? "is-contain" : ""}`}
              >
                {currentVideo && !hasSlides ? (
                  <video
                    key={currentVideo}
                    src={currentVideo}
                    poster={currentPoster}
                    controls
                    playsInline
                    className="project-detail-video"
                  />
                ) : (
                  <img src={displayImage} alt={displayAlt} className="project-detail-img" />
                )}
              </div>

              {hasSlides && project.slides && (
                <div className="lightbox-carousel-controls" style={{ justifyContent: "center" }}>
                  <button
                    type="button"
                    className="lightbox-slide-nav-btn"
                    disabled={activeSlideIdx === 0}
                    onClick={() => setActiveSlideIdx((i) => Math.max(0, i - 1))}
                  >
                    ← Prev Slide
                  </button>
                  <span className="lightbox-slide-counter">
                    Slide {String(activeSlideIdx + 1).padStart(2, "0")} /{" "}
                    {String(project.slides.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    className="lightbox-slide-nav-btn"
                    disabled={activeSlideIdx >= project.slides.length - 1}
                    onClick={() =>
                      setActiveSlideIdx((i) => Math.min(project.slides!.length - 1, i + 1))
                    }
                  >
                    Next Slide →
                  </button>
                </div>
              )}
            </div>

            <div className="project-detail-info-col">
              <div className="lightbox-meta-row">
                <span className="lightbox-category-badge">{project.category}</span>
                <span className="lightbox-industry">{project.productIndustry}</span>
              </div>

              <h1 className="project-detail-title">{project.title}</h1>
              <p className="project-detail-concept">{project.concept}</p>

              {project.executionNotes && (
                <div className="lightbox-execution-note">
                  <strong className="detail-note-heading">
                    Creative Direction &amp; Execution:{" "}
                  </strong>
                  {project.executionNotes}
                </div>
              )}

              {project.tags && project.tags.length > 0 && (
                <div className="lightbox-tags" aria-label="Project keywords">
                  {project.tags.map((tag) => (
                    <span key={tag} className="lightbox-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {project.videoVariations && project.videoVariations.length > 0 && (
                <div className="lightbox-variations">
                  <p className="lightbox-variations-label">
                    CAMPAIGN SPOTS ({project.videoVariations.length})
                  </p>
                  <div className="lightbox-variations-strip">
                    {project.videoVariations.map((vv, idx) => (
                      <button
                        key={vv.label}
                        type="button"
                        className={`lightbox-var-thumb ${activeVideoIdx === idx ? "is-active" : ""}`}
                        onClick={() => setActiveVideoIdx(idx)}
                      >
                        <img src={vv.poster} alt={vv.alt} />
                        <span>{vv.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {project.variations && project.variations.length > 0 && (
                <div className="lightbox-variations">
                  <p className="lightbox-variations-label">
                    INCLUDED VISUALS ({project.variations.length})
                  </p>
                  <div className="lightbox-variations-strip">
                    {project.variations.map((v, idx) => (
                      <button
                        key={v.label}
                        type="button"
                        className={`lightbox-var-thumb ${selectedVariationIdx === idx ? "is-active" : ""}`}
                        onClick={() => setSelectedVariationIdx(idx)}
                      >
                        <img src={v.image} alt={v.alt} />
                        <span>{v.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {hasSlides && project.slides && (
                <div className="lightbox-variations">
                  <p className="lightbox-variations-label">CAROUSEL SLIDES</p>
                  <div className="lightbox-variations-strip">
                    {project.slides.map((s, idx) => (
                      <button
                        key={s.slideNumber}
                        type="button"
                        className={`lightbox-var-thumb ${activeSlideIdx === idx ? "is-active" : ""}`}
                        onClick={() => setActiveSlideIdx(idx)}
                      >
                        <img src={s.image} alt={s.alt} />
                        <span>Slide {s.slideNumber}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <p className="lightbox-source-note">{project.source}</p>

              <div className="project-detail-actions">
                <Link to="/contact" className="btn-studio-primary">
                  Commission Similar Work <span aria-hidden="true">→</span>
                </Link>
                {nextProject && (
                  <Link
                    to="/work/$projectId"
                    params={{ projectId: nextProject.id }}
                    className="btn-studio-secondary"
                  >
                    Next Project: {nextProject.number} →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </StudioLayout>
  );
}
