import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, useCallback, useRef, useEffect } from "react";
import {
  PORTFOLIO_CATEGORIES,
  VIDEO_SUBCATEGORIES,
  curatedAllProjects,
  studioProjects,
  type PortfolioCategoryFilter,
  type VideoSubcategory,
  type StudioProject,
} from "../../data/projects";
import { signatureExperiencesConfig } from "../../data/studio-config";
import { StudioLayout } from "../../components/StudioLayout";
import { PortfolioCard } from "../../components/PortfolioCard";
import { ProjectLightbox } from "../../components/ProjectLightbox";

export const Route = createFileRoute("/work/")({
  validateSearch: (search: Record<string, unknown>): { category?: string } =>
    typeof search["category"] === "string" ? { category: search["category"] } : {},
  head: () => ({
    meta: [
      { title: "Work & Portfolio | Designmela Studio" },
      {
        name: "description",
        content:
          "Curated creative portfolio spanning AI Product Photography, AI Video Production & UGC, One Product Multiple Concepts, Carousels, Social Posts, and Packaging.",
      },
    ],
  }),
  component: WorkPortfolioPage,
});

function WorkPortfolioPage() {
  const { category: searchCategory } = Route.useSearch();

  const resolvedInitialCategory: PortfolioCategoryFilter = useMemo(() => {
    if (searchCategory && (PORTFOLIO_CATEGORIES as readonly string[]).includes(searchCategory)) {
      return searchCategory as PortfolioCategoryFilter;
    }
    return "All";
  }, [searchCategory]);

  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategoryFilter>(resolvedInitialCategory);
  const [activeVideoSubcategory, setActiveVideoSubcategory] =
    useState<VideoSubcategory>("All Videos");
  const [activeProject, setActiveProject] = useState<StudioProject | null>(null);

  const workGridRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveCategory(resolvedInitialCategory);
  }, [resolvedInitialCategory]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return curatedAllProjects;
    }
    if (activeCategory === "AI Video Production / UGC") {
      const videos = studioProjects.filter((p) => p.category === "AI Video Production / UGC");
      if (activeVideoSubcategory === "All Videos") return videos;
      return videos.filter((p) => p.videoSubcategory === activeVideoSubcategory);
    }
    return studioProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, activeVideoSubcategory]);

  useEffect(() => {
    const grid = workGridRef.current;
    const cursor = cursorRef.current;
    if (!grid || !cursor) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let rafId = 0;
    let isHovering = false;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const render = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${
        isHovering ? 1 : 0.4
      })`;
      cursor.style.opacity = isHovering ? "1" : "0";
      rafId = requestAnimationFrame(render);
    };

    const updateHoverState = (x: number, y: number, target?: EventTarget | null) => {
      if (document.body.style.overflow === "hidden") {
        isHovering = false;
        return;
      }
      const el = (target instanceof HTMLElement ? target : null) || document.elementFromPoint(x, y);
      const cardMedia = el?.closest(".sc-card-media");
      if (cardMedia && grid.contains(cardMedia)) {
        if (!isHovering) {
          currentX = x;
          currentY = y;
          isHovering = true;
        }
      } else {
        isHovering = false;
      }
    };

    const onPointerMove = (e: globalThis.PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      updateHoverState(targetX, targetY, e.target);
    };
    const onPointerLeave = () => {
      isHovering = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, [activeCategory]);

  useEffect(() => {
    if (activeProject && cursorRef.current) {
      cursorRef.current.style.opacity = "0";
    }
  }, [activeProject]);

  const openLightbox = useCallback((project: StudioProject) => {
    setActiveProject(project);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveProject(null);
    document.body.style.overflow = "";
  }, []);

  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            CURATED PORTFOLIO
          </p>
          <h1 className="page-hero-title">Work &amp; Creative Studies</h1>
          <p className="page-hero-lead">
            A curated body of photography, vertical commercial films, social decks, packaging design
            and identity systems shaped by deliberate creative direction.
          </p>

          {/* Compact quick links into the 3 interactive flagship experiences */}
          <div className="work-exp-strip">
            {signatureExperiencesConfig.map((exp) => (
              <Link key={exp.id} to={exp.to} className="work-exp-chip">
                <span className="work-exp-chip-num">{exp.number}</span>
                <span>{exp.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <section className="sc-section sc-section--page" aria-labelledby="work-archive-heading">
        <div className="sc-container">
          <h2 id="work-archive-heading" className="sr-only">
            Filterable Portfolio Grid
          </h2>

          <div className="sc-filters" role="tablist" aria-label="Filter projects by discipline">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`sc-filter-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {isActive && <span className="sc-filter-dot" aria-hidden="true" />}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

          {activeCategory === "AI Video Production / UGC" && (
            <div className="sc-subfilters" aria-label="Filter video projects by category">
              {VIDEO_SUBCATEGORIES.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  className={`sc-subfilter-btn ${activeVideoSubcategory === sub ? "is-active" : ""}`}
                  onClick={() => setActiveVideoSubcategory(sub)}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}

          <div className="sc-grid" ref={workGridRef}>
            {filteredProjects.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onOpen={openLightbox}
                showCaseStudyLink
              />
            ))}
          </div>
        </div>
      </section>

      <section className="page-cta-band">
        <div className="studio-container page-cta-inner">
          <div>
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              COMMISSION A PROJECT
            </p>
            <h2 className="page-cta-heading">Want a visual system tailored to your product?</h2>
          </div>
          <Link to="/contact" className="btn-studio-primary">
            Start a Project <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <div ref={cursorRef} className="sw-custom-cursor" aria-hidden="true">
        <span>VIEW</span>
      </div>

      <ProjectLightbox project={activeProject} onClose={closeLightbox} />
    </StudioLayout>
  );
}
