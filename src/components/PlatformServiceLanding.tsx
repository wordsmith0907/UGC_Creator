import { useState, useCallback, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { getProjectById, studioServices, type StudioProject } from "../data/projects";
import { brandConfig } from "../data/studio-config";
import type { PlatformLandingConfig } from "../data/platform-services";
import { StudioLayout } from "./StudioLayout";
import { PortfolioCard } from "./PortfolioCard";
import { ProjectLightbox } from "./ProjectLightbox";
import { OptimizedImage } from "./StudioMedia";
import { ManagedVideo } from "./ManagedVideo";

interface PlatformServiceLandingProps {
  config: PlatformLandingConfig;
}

export function PlatformServiceLanding({ config }: PlatformServiceLandingProps) {
  const [activeProject, setActiveProject] = useState<StudioProject | null>(null);

  const relatedProjects = config.relatedProjectIds
    .map((id) => getProjectById(id))
    .filter((p): p is StudioProject => Boolean(p));

  const departmentMeta =
    studioServices.find((s) => s.to === config.departmentTo) ?? studioServices[1]!;

  // Emit valid JSON-LD Service + BreadcrumbList schema cleanly
  useEffect(() => {
    const scriptId = "studio-service-jsonld";
    let el = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = scriptId;
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: config.h1,
          serviceType: config.seo.serviceType,
          description: config.seo.description,
          url: `${brandConfig.studioDomain}${config.slug}`,
          areaServed: [
            "United States",
            "United Kingdom",
            "Canada",
            "Australia",
            "United Arab Emirates",
            "India",
          ],
          provider: {
            "@type": "ProfessionalService",
            name: brandConfig.fullName,
            url: brandConfig.studioDomain,
            email: brandConfig.contactEmail,
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Services",
              item: `${brandConfig.studioDomain}/services`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: config.departmentLabel,
              item: `${brandConfig.studioDomain}${config.departmentTo}`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: config.h1,
              item: `${brandConfig.studioDomain}${config.slug}`,
            },
          ],
        },
      ],
    };

    el.textContent = JSON.stringify(schema);
    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [config]);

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
      {/* 1. DISTINCTIVE HERO WITH VERTICAL/EDITORIAL MEDIA STAGE */}
      <main className="page-hero-band pl-hero-band">
        <div className="studio-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <Link to={config.departmentTo}>{config.departmentLabel}</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">{config.h1}</span>
          </nav>

          <div className="pl-hero-grid">
            <div className="pl-hero-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                {config.eyebrow}
              </p>
              <h1 className="page-hero-title">{config.h1}</h1>
              <p className="page-hero-lead">{config.positioningLead}</p>
              <p className="pl-intro-body">{config.introBody}</p>

              <div className="hero-cta-group" style={{ justifyContent: "flex-start" }}>
                <Link
                  to="/contact"
                  search={{ service: config.enquiryServiceValue }}
                  className="btn-studio-primary"
                >
                  {config.ctaLabel} <span aria-hidden="true">→</span>
                </Link>
                {config.relatedWorkRoute.searchCategory ? (
                  <Link
                    to="/work"
                    search={{ category: config.relatedWorkRoute.searchCategory }}
                    className="btn-studio-secondary"
                  >
                    {config.relatedWorkRoute.label}
                  </Link>
                ) : (
                  <Link to={config.relatedWorkRoute.to as "/work"} className="btn-studio-secondary">
                    {config.relatedWorkRoute.label}
                  </Link>
                )}
              </div>

              <p className="pl-india-global-note">
                India-based creative production · Collaborating directly with international brands
                across the US, UK, Canada, Australia &amp; UAE.
              </p>
            </div>

            <figure className="pl-hero-stage">
              <div
                className={`pl-media-frame ${config.heroMedia.kind === "video" ? "is-vertical-video" : ""}`}
              >
                {config.heroMedia.kind === "video" && config.heroMedia.video ? (
                  <ManagedVideo
                    videoId={`platform-hero-${config.slug}`}
                    src={config.heroMedia.video}
                    poster={config.heroMedia.poster || config.heroMedia.image}
                    controls
                    muted={false}
                    playsInline
                    preload="auto"
                    className="pl-hero-video"
                  />
                ) : (
                  <OptimizedImage
                    src={config.heroMedia.image}
                    alt={config.heroMedia.alt}
                    sizes="(max-width: 767px) 92vw, 480px"
                    priority
                    className="pl-hero-img"
                  />
                )}
              </div>
              <figcaption className="svc-media-caption">{config.heroMedia.caption}</figcaption>
            </figure>
          </div>
        </div>
      </main>

      {/* 2. CREATIVE FORMATS + DELIVERABLES */}
      <section className="pl-formats-band" aria-labelledby="pl-formats-heading">
        <div className="studio-container">
          <div className="sc-header-row">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                CREATIVE FORMATS &amp; DELIVERABLES
              </p>
              <h2 className="sc-heading" id="pl-formats-heading">
                {config.formatsHeading}
              </h2>
            </div>
            <Link to={departmentMeta.to} className="sc-archive-link">
              Part of {departmentMeta.title} →
            </Link>
          </div>

          <div className="pl-formats-grid">
            {config.formats.map((f) => (
              <article key={f.code} className="pl-format-card">
                <span className="pl-format-code">{f.code}</span>
                <h3 className="pl-format-title">{f.title}</h3>
                <p className="pl-format-desc">{f.description}</p>
              </article>
            ))}
          </div>

          <div className="pl-specs-two-col">
            <div className="pl-spec-panel">
              <h3 className="svc-detail-subheading">Included Deliverables</h3>
              <ul className="svc-deliverables-list">
                {config.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="pl-spec-panel pl-spec-panel--disclosure">
              <h3 className="svc-detail-subheading">{config.disclosureTitle}</h3>
              <p className="pl-disclosure-text">{config.disclosureCopy}</p>
              <p className="pl-disclosure-sub">
                Enquire from any market—custom project scopes and international quotes are discussed
                directly via{" "}
                <a href={`mailto:${brandConfig.contactEmail}`}>{brandConfig.contactEmail}</a> or
                WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RELATED PORTFOLIO EXAMPLES (INTERACTIVE LIGHTBOX) */}
      <section className="sc-section" aria-labelledby="pl-examples-heading">
        <div className="sc-container">
          <div className="sc-header-row">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                RELEVANT STUDIO EXAMPLES
              </p>
              <h2 className="sc-heading" id="pl-examples-heading">
                Selected Work Demonstrating This Craft
              </h2>
            </div>
            <Link to="/work" className="sc-archive-link">
              Full Portfolio Archive →
            </Link>
          </div>

          <div className="sc-grid">
            {relatedProjects.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onOpen={openLightbox}
                showCaseStudyLink
                compactMeta
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SHORT PRODUCTION PROCESS */}
      <section className="home-process-section" aria-labelledby="pl-process-heading">
        <div className="studio-container">
          <div className="sc-header-row sc-header-row--dark">
            <div className="sc-header-copy">
              <p className="studio-eyebrow studio-eyebrow--light">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                HOW PROJECTS RUN
              </p>
              <h2 className="sc-heading sc-heading--light" id="pl-process-heading">
                Focused Four-Step Production
              </h2>
            </div>
            <Link to="/process" className="home-process-all-link">
              Inspect 7-Node Studio Canvas →
            </Link>
          </div>

          <div className="home-process-steps">
            {config.productionSteps.map((st) => (
              <div key={st.step} className="home-process-step">
                <span className="home-process-num">{st.step}</span>
                <h3 className="home-process-title">{st.title}</h3>
                <p className="home-process-summary">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECT ENQUIRY CTA */}
      <section className="page-cta-band">
        <div className="studio-container page-cta-inner">
          <div>
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              INTERNATIONAL ENQUIRIES WELCOME
            </p>
            <h2 className="page-cta-heading">{config.ctaHeading}</h2>
          </div>
          <div className="hero-cta-group" style={{ marginBottom: 0 }}>
            <Link
              to="/contact"
              search={{ service: config.enquiryServiceValue }}
              className="btn-studio-primary"
            >
              {config.ctaLabel} <span aria-hidden="true">→</span>
            </Link>
            <Link to="/services" className="btn-studio-secondary">
              All Departments
            </Link>
          </div>
        </div>
      </section>

      <ProjectLightbox project={activeProject} onClose={closeLightbox} />
    </StudioLayout>
  );
}
