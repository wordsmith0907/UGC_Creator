import { Link } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import type { StudioServiceGroup, StudioProject } from "../data/projects";
import { serviceNavDepartments } from "../data/studio-config";
import { StudioLayout } from "./StudioLayout";
import { PortfolioCard } from "./PortfolioCard";
import { ProjectLightbox } from "./ProjectLightbox";
import { OptimizedImage } from "./StudioMedia";
import { ManagedVideo } from "./ManagedVideo";

interface ServiceDepartmentPageProps {
  service: StudioServiceGroup;
  relatedProjects: StudioProject[];
  otherServices: StudioServiceGroup[];
}

export function ServiceDepartmentPage({
  service,
  relatedProjects,
  otherServices,
}: ServiceDepartmentPageProps) {
  const [activeProject, setActiveProject] = useState<StudioProject | null>(null);

  const openLightbox = useCallback((p: StudioProject) => {
    setActiveProject(p);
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
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">{service.title}</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            SERVICE DEPARTMENT · {service.number}
          </p>
          <h1 className="page-hero-title">{service.title}</h1>
          <p className="page-hero-lead">{service.extendedIntro}</p>

          <div className="hero-cta-group" style={{ justifyContent: "flex-start" }}>
            <Link
              to="/contact"
              search={{ service: service.enquiryValue }}
              className="btn-studio-primary"
            >
              Enquire About {service.title} <span aria-hidden="true">→</span>
            </Link>
            {service.id === "svc-social" && (
              <Link to="/services/carousel-design" className="btn-studio-secondary">
                Dedicated Carousel Design →
              </Link>
            )}
            <Link to="/work" className="btn-studio-secondary">
              Browse Portfolio
            </Link>
          </div>
        </div>
      </main>

      <section className="svc-detail-overview">
        <div className="studio-container svc-detail-grid">
          <div className="svc-detail-specs">
            <h2 className="svc-detail-subheading">Core Capabilities</h2>
            <ul className="svc-capabilities-grid">
              {service.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2 className="svc-detail-subheading" style={{ marginTop: "32px" }}>
              Standard Deliverables
            </h2>
            <ul className="svc-deliverables-list">
              {service.deliverables.map((del) => (
                <li key={del}>{del}</li>
              ))}
            </ul>

            {(() => {
              const deptNav = serviceNavDepartments.find((d) => d.to === service.to);
              if (!deptNav) return null;
              return (
                <div className="svc-dept-format-links">
                  <h2 className="svc-detail-subheading" style={{ marginTop: "32px" }}>
                    Specialised Service Pages
                  </h2>
                  <div className="svc-format-pills">
                    {deptNav.links.map((sub) =>
                      sub.searchCategory ? (
                        <Link
                          key={sub.label}
                          to="/work"
                          search={{ category: sub.searchCategory }}
                          className="svc-format-pill-link"
                        >
                          {sub.label} →
                        </Link>
                      ) : (
                        <Link
                          key={sub.label}
                          to={sub.to as "/services"}
                          className="svc-format-pill-link"
                        >
                          {sub.label} →
                        </Link>
                      ),
                    )}
                  </div>
                </div>
              );
            })()}

            {service.note && <p className="svc-scope-note-light">{service.note}</p>}
          </div>

          <figure className="svc-detail-featured-media">
            {service.media.video ? (
              <ManagedVideo
                videoId={`svc-dept-${service.id}`}
                src={service.media.video}
                poster={service.media.poster || service.media.image}
                controls
                muted={false}
                playsInline
                preload="metadata"
                className="svc-detail-video"
              />
            ) : (
              <OptimizedImage
                src={service.media.image}
                alt={service.media.alt}
                sizes="(max-width: 767px) 92vw, 560px"
                priority
                className="svc-detail-image"
              />
            )}
            <figcaption className="svc-media-caption">{service.media.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="sc-section" aria-labelledby="svc-samples-heading">
        <div className="sc-container">
          <div className="sc-header-row">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                SELECTED EXAMPLES
              </p>
              <h2 className="sc-heading" id="svc-samples-heading">
                Work From This Department
              </h2>
            </div>
            <Link to="/work" className="sc-archive-link">
              View Complete Archive →
            </Link>
          </div>

          <div className="sc-grid">
            {relatedProjects.map((project) => (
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

      <section className="svc-other-band">
        <div className="studio-container">
          <h2 className="svc-detail-subheading">Other Studio Departments</h2>
          <div className="home-svc-grid">
            {otherServices.map((other) => (
              <Link key={other.id} to={other.to} className="home-svc-card">
                <span className="svc-index">{other.number}</span>
                <h3 className="home-svc-title">{other.title}</h3>
                <p className="home-svc-desc">{other.description}</p>
                <span className="svc-enquire-link">
                  Explore Department <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProjectLightbox project={activeProject} onClose={closeLightbox} />
    </StudioLayout>
  );
}
