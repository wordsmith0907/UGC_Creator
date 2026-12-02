import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig, filmCaseStudyData } from "../../data/studio-config";
import { StudioLayout } from "../../components/StudioLayout";
import { OptimizedImage } from "../../components/StudioMedia";
import { ManagedVideo } from "../../components/ManagedVideo";

export const Route = createFileRoute("/work/from-brief-to-final-film")({
  head: () => ({
    meta: [
      { title: "From Brief to Final Film | Designmela Studio" },
      {
        name: "description",
        content:
          "Short-form vertical advertising case study for Elysore Mandala Candle—from brief and generated moodboard through four storyboard beats to the playable final vertical commercial.",
      },
      { property: "og:title", content: "From Brief to Final Film | Designmela Studio" },
      {
        property: "og:url",
        content: `${brandConfig.studioDomain}/work/from-brief-to-final-film`,
      },
    ],
    links: [
      { rel: "canonical", href: `${brandConfig.studioDomain}/work/from-brief-to-final-film` },
    ],
  }),
  component: BriefToFinalFilmPage,
});

function BriefToFinalFilmPage() {
  const {
    eyebrow,
    title,
    subtitle,
    projectName,
    classificationNote,
    videoSrc,
    videoPoster,
    moodboardImage,
    brief,
    direction,
    storyboardBeats,
    productionNote,
  } = filmCaseStudyData;

  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/work">Work</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">From Brief to Final Film</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="page-hero-title">{title}</h1>
          <p className="page-hero-lead">{subtitle}</p>
          <p className="film-project-pill">{projectName}</p>
          <p className="film-classification-note">{classificationNote}</p>
        </div>
      </main>

      {/* STAGE 01 — THE BRIEF */}
      <section className="film-stage-band">
        <div className="studio-container">
          <div className="film-stage-header">
            <span className="film-stage-num">01</span>
            <div>
              <p className="film-stage-kicker">THE BRIEF</p>
              <h2 className="film-stage-title">Product, Audience &amp; Campaign Objective</h2>
            </div>
          </div>

          <div className="film-brief-grid">
            <div className="film-brief-card">
              <span className="film-brief-label">PRODUCT</span>
              <p>{brief.product}</p>
            </div>
            <div className="film-brief-card">
              <span className="film-brief-label">AUDIENCE</span>
              <p>{brief.audience}</p>
            </div>
            <div className="film-brief-card">
              <span className="film-brief-label">CAMPAIGN OBJECTIVE</span>
              <p>{brief.objective}</p>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 02 — CREATIVE DIRECTION */}
      <section className="film-stage-band film-stage-band--stone">
        <div className="studio-container">
          <div className="film-stage-header">
            <span className="film-stage-num">02</span>
            <div>
              <p className="film-stage-kicker">CREATIVE DIRECTION</p>
              <h2 className="film-stage-title">Mood, Material Palette &amp; Visual Continuity</h2>
            </div>
          </div>

          <div className="film-direction-grid">
            <figure className="film-moodboard-figure">
              <OptimizedImage
                src={moodboardImage}
                alt="Warm linen flat-lay moodboard with beeswax, cinnamon sticks, dried orange slice, saffron-crimson textile, oak block and brass matchbox"
                sizes="(max-width: 767px) 92vw, 560px"
              />
              <figcaption className="svc-media-caption">
                Generated Materiality Board — Raw beeswax, crimson/saffron pattern cues, oak grain
                &amp; brass ignition prop.
              </figcaption>
            </figure>

            <div className="film-direction-specs">
              <div className="film-spec-block">
                <h3>Concept Direction</h3>
                <p>{direction.concept}</p>
              </div>
              <div className="film-spec-block">
                <h3>Lighting Strategy</h3>
                <p>{direction.lighting}</p>
              </div>
              <div className="film-spec-block">
                <h3>Palette System</h3>
                <div className="film-palette-row">
                  {direction.palette.map((color) => (
                    <span key={color} className="film-palette-chip">
                      {color}
                    </span>
                  ))}
                </div>
              </div>
              <div className="film-spec-block">
                <h3>Continuity Rules Locked Across All Cuts</h3>
                <ul className="wf-decisions-list">
                  {direction.continuityRules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 03 — STORYBOARD */}
      <section className="film-stage-band">
        <div className="studio-container">
          <div className="film-stage-header">
            <span className="film-stage-num">03</span>
            <div>
              <p className="film-stage-kicker">STORYBOARD</p>
              <h2 className="film-stage-title">Four Sequential Narrative Beats</h2>
            </div>
          </div>

          <div className="film-storyboard-grid">
            {storyboardBeats.map((beat) => (
              <article key={beat.beat} className="film-beat-card">
                <div className="film-beat-frame">
                  <OptimizedImage
                    src={beat.image}
                    alt={beat.title}
                    sizes="(max-width: 767px) 92vw, 320px"
                  />
                </div>
                <div className="film-beat-body">
                  <span className="film-beat-time">{beat.beat}</span>
                  <h3 className="film-beat-title">{beat.title}</h3>
                  <p className="film-beat-desc">{beat.description}</p>
                  <span className="film-beat-camera">{beat.camera}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STAGE 04 & 05 — PRODUCTION & FINAL PLAYABLE FILM */}
      <section className="film-stage-band film-stage-band--dark">
        <div className="studio-container">
          <div className="film-final-layout">
            <div className="film-final-copy">
              <div className="film-stage-header film-stage-header--light">
                <span className="film-stage-num film-stage-num--light">04 — 05</span>
                <div>
                  <p className="film-stage-kicker film-stage-kicker--light">
                    PRODUCTION &amp; FINAL PLAYABLE FILM
                  </p>
                  <h2 className="film-stage-title film-stage-title--light">
                    The Finished 10-Second Vertical Ad
                  </h2>
                </div>
              </div>

              <p className="film-final-lead">
                From handheld opening framing down to the un-hurried match strike and final settled
                packshot, every cut maintains consistent sunlight angle, tin illustration fidelity
                and warm interior grading.
              </p>

              <p className="film-provider-note">{productionNote}</p>

              <div className="film-final-actions">
                <Link
                  to="/contact"
                  search={{ service: "AI Video Production" }}
                  className="btn-studio-light"
                >
                  Commission a Video Campaign <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/work"
                  search={{ category: "Product Films" }}
                  className="home-process-all-link"
                >
                  Browse Product Films →
                </Link>
              </div>
            </div>

            <div className="film-final-player-wrap">
              <ManagedVideo
                videoId="from-brief-final-film"
                src={videoSrc}
                poster={videoPoster}
                controls
                muted={false}
                playsInline
                preload="metadata"
                className="film-final-video"
              />
              <p className="film-player-caption">
                9:16 Vertical Commercial (.mp4 · 10.05s · Native Audio &amp; Controls)
              </p>
            </div>
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
