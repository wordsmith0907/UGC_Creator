import { useEffect, useState, useRef, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  brandConfig,
  flagshipSolutionNav,
  navigationLinks,
  serviceNavDepartments,
} from "../data/studio-config";
import { consentManager } from "../lib/consent-manager";
import { OptimizedImage } from "./StudioMedia";

interface StudioLayoutProps {
  children: ReactNode;
  transparentHeroNav?: boolean;
}

export function StudioLayout({ children, transparentHeroNav = false }: StudioLayoutProps) {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(!transparentHeroNav);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(e.target as Node)) {
        setServicesMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesMenuOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesMenuOpen]);

  useEffect(() => {
    if (!transparentHeroNav) {
      setIsScrolled(true);
      return;
    }
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparentHeroNav]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const isNavItemActive = (to: string) => {
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <div className="studio-page-shell">
      <header className={`site-nav ${isScrolled ? "is-scrolled" : ""}`}>
        <Link
          className="site-nav-brand"
          to="/"
          aria-label="Designmela Studio Home"
          onClick={() => setMobileMenuOpen(false)}
        >
          <OptimizedImage
            src={brandConfig.logoDark}
            alt={brandConfig.fullName}
            sizes="220px"
            priority
            className="site-nav-logo"
          />
        </Link>

        <nav className="site-nav-links" aria-label="Primary Navigation">
          {navigationLinks.map((item) => {
            const isActive = isNavItemActive(item.to);
            if (item.to === "/services") {
              return (
                <div
                  key={item.to}
                  ref={servicesDropdownRef}
                  className={`site-nav-dropdown-wrap ${servicesMenuOpen ? "is-open" : ""}`}
                >
                  <div className="site-nav-dropdown-trigger-group">
                    <Link
                      to="/services"
                      className={isActive ? "is-active" : undefined}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className="site-nav-dropdown-chevron"
                      aria-label="Toggle Services menu"
                      aria-expanded={servicesMenuOpen}
                      aria-haspopup="menu"
                      onClick={() => setServicesMenuOpen((prev) => !prev)}
                    >
                      <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                        <path
                          d="M1 1L5 5L9 1"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <div
                    className={`site-nav-mega-dropdown ${servicesMenuOpen ? "is-visible" : ""}`}
                    role="menu"
                    aria-label="Complete solutions and creative services"
                  >
                    <div className="site-nav-flagship-band">
                      <Link
                        to={flagshipSolutionNav.to}
                        className="site-nav-flagship-link"
                        role="menuitem"
                        onClick={() => setServicesMenuOpen(false)}
                      >
                        <div>
                          <span className="site-nav-flagship-eyebrow">
                            {flagshipSolutionNav.eyebrow}
                          </span>
                          <strong className="site-nav-flagship-title">
                            {flagshipSolutionNav.label} →
                          </strong>
                          <p className="site-nav-flagship-summary">{flagshipSolutionNav.summary}</p>
                        </div>
                        <span className="site-nav-flagship-cta">View System</span>
                      </Link>
                    </div>

                    <p className="site-nav-services-section-label">CREATIVE SERVICES</p>
                    <div className="site-nav-mega-grid">
                      {serviceNavDepartments.map((dept) => (
                        <div key={dept.id} className="site-nav-dept-col">
                          <Link
                            to={dept.to as "/services"}
                            className="site-nav-dept-heading"
                            onClick={() => setServicesMenuOpen(false)}
                          >
                            {dept.label} →
                          </Link>
                          <div className="site-nav-dept-links">
                            {dept.links.map((sub) =>
                              sub.searchCategory ? (
                                <Link
                                  key={sub.label}
                                  to="/work"
                                  search={{ category: sub.searchCategory }}
                                  className="site-nav-dept-item"
                                  role="menuitem"
                                  onClick={() => setServicesMenuOpen(false)}
                                >
                                  {sub.label}
                                </Link>
                              ) : (
                                <Link
                                  key={sub.label}
                                  to={sub.to as "/services"}
                                  className="site-nav-dept-item"
                                  role="menuitem"
                                  onClick={() => setServicesMenuOpen(false)}
                                >
                                  {sub.label}
                                </Link>
                              ),
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={item.to}
                to={item.to}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-nav-actions">
          <Link to="/contact" className="site-nav-cta">
            Start a Project
          </Link>

          <button
            type="button"
            className="site-nav-burger"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className={`burger-lines ${mobileMenuOpen ? "is-open" : ""}`}>
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileMenuOpen ? "is-open" : ""}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)} />
        <nav className="mobile-drawer-panel" aria-label="Mobile Navigation">
          <div className="mobile-drawer-links">
            {navigationLinks.map((item) => {
              const isActive = isNavItemActive(item.to);
              if (item.to === "/services") {
                return (
                  <div key={item.to} className="mobile-drawer-services-block">
                    <div className="mobile-drawer-service-row">
                      <Link
                        to="/services"
                        className={isActive ? "is-active" : undefined}
                        tabIndex={mobileMenuOpen ? 0 : -1}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className="mobile-drawer-expand-btn"
                        aria-expanded={mobileServicesOpen}
                        aria-label="Expand service categories"
                        tabIndex={mobileMenuOpen ? 0 : -1}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                      >
                        {mobileServicesOpen ? "−" : "+"}
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <div className="mobile-drawer-subgroups">
                        <div className="mobile-drawer-subgroup">
                          <Link
                            to={flagshipSolutionNav.to}
                            className="mobile-drawer-dept-label"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {flagshipSolutionNav.label} (Complete Launch)
                          </Link>
                        </div>
                        {serviceNavDepartments.map((dept) => (
                          <div key={dept.id} className="mobile-drawer-subgroup">
                            <Link
                              to={dept.to as "/services"}
                              className="mobile-drawer-dept-label"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {dept.label}
                            </Link>
                            {dept.links.map((sub) =>
                              sub.searchCategory ? (
                                <Link
                                  key={sub.label}
                                  to="/work"
                                  search={{ category: sub.searchCategory }}
                                  className="mobile-drawer-sublink"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {sub.label}
                                </Link>
                              ) : (
                                <Link
                                  key={sub.label}
                                  to={sub.to as "/services"}
                                  className="mobile-drawer-sublink"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {sub.label}
                                </Link>
                              ),
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={isActive ? "is-active" : undefined}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mobile-drawer-footer">
            <Link
              to="/contact"
              className="btn-studio-primary btn-full"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
            >
              Start a Project
            </Link>
          </div>
        </nav>
      </div>

      <div className="studio-main-content">{children}</div>

      <footer className="site-footer">
        <div className="footer-inner footer-inner--five">
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand-link" aria-label="Designmela Studio Home">
              <OptimizedImage
                src={brandConfig.logoLight}
                alt={brandConfig.fullName}
                sizes="220px"
                priority
                className="footer-brand-logo"
              />
            </Link>
            <p className="footer-tagline">{brandConfig.descriptor}</p>
            <p className="footer-bio">
              India-based creative production studio working with brands worldwide.
            </p>
            <div className="footer-direct-contacts">
              <a href={`mailto:${brandConfig.contactEmail}`} className="footer-social-link">
                <span>{brandConfig.contactEmail}</span>
              </a>
              <a
                href={brandConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <span>WhatsApp · {brandConfig.phoneDisplay}</span>
              </a>
              <a
                href={brandConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <span>Instagram · {brandConfig.social.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="footer-nav-col">
            <p className="footer-col-title">01 — STUDIO</p>
            <nav className="footer-nav-links" aria-label="Studio Links">
              <Link to="/about">About</Link>
              <Link to="/work">Work</Link>
              <Link to="/process">Process</Link>
              <Link to="/contact">Contact</Link>
            </nav>
          </div>

          <div className="footer-nav-col">
            <p className="footer-col-title">02 — SERVICES</p>
            <nav className="footer-nav-links" aria-label="Services Links">
              <Link to="/services/full-brand-launch">Full Brand Launch</Link>
              <Link to="/services/visual-production">Visual Production</Link>
              <Link to="/services/video-production">Video Production</Link>
              <Link to="/services/social-content">Social Media &amp; Content</Link>
              <Link to="/services/carousel-design">Carousel Design</Link>
            </nav>
          </div>

          <div className="footer-nav-col">
            <p className="footer-col-title">03 — EXPLORE</p>
            <nav className="footer-nav-links" aria-label="Explore Formats">
              <Link to="/creative-capabilities">Creative Capabilities</Link>
              <Link to="/services/tiktok-ai-ugc">AI UGC</Link>
              <Link to="/services/ai-product-video-ads">Product Video Ads</Link>
              <Link to="/services/ai-product-photography">Product Photography</Link>
            </nav>
          </div>

          <div className="footer-nav-col">
            <p className="footer-col-title">04 — LEGAL &amp; TRUST</p>
            <nav className="footer-nav-links" aria-label="Legal and Trust">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <button
                type="button"
                className="footer-pref-trigger"
                onClick={() => consentManager.openPreferencesModal()}
              >
                Cookie Preferences
              </button>
              <Link to="/security-and-trust">Security &amp; Trust</Link>
              <Link to="/ai-transparency">AI Transparency</Link>
              <Link to="/accessibility">Accessibility</Link>
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} {brandConfig.fullName}. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <p className="footer-credit">
              <span className="footer-credit-label">A creative studio by </span>
              <a
                href={brandConfig.parentBrandUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-credit-link"
              >
                {brandConfig.parentBrandName}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
