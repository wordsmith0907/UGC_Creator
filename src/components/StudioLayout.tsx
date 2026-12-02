import { useEffect, useState, useRef, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  brandConfig,
  flagshipSolutionNav,
  navigationLinks,
  serviceNavDepartments,
} from "../data/studio-config";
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
        <div className="footer-inner">
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand-link" aria-label="Designmela Studio Home">
              <OptimizedImage
                src={brandConfig.logoLight}
                alt={brandConfig.fullName}
                sizes="220px"
                className="footer-brand-logo"
              />
            </Link>
            <p className="footer-tagline">{brandConfig.descriptor}</p>
            <p className="footer-bio">{brandConfig.tagline}</p>
          </div>

          <div className="footer-nav-col">
            <p className="footer-col-title">STUDIO</p>
            <nav className="footer-nav-links" aria-label="Footer Navigation">
              {navigationLinks.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
              <Link to="/creative-capabilities">Creative Capabilities</Link>
              <Link to="/contact">Contact</Link>
            </nav>
          </div>

          <div className="footer-nav-col">
            <p className="footer-col-title">SERVICES &amp; FORMATS</p>
            <nav className="footer-nav-links" aria-label="Services and Formats">
              <Link to="/services/tiktok-ai-ugc">TikTok AI UGC</Link>
              <Link to="/services/instagram-reels-ugc">Instagram Reels</Link>
              <Link to="/services/ai-product-video-ads">AI Product Video Ads</Link>
              <Link to="/services/virtual-influencer-content">Virtual Influencer Content</Link>
              <Link to="/services/ai-product-photography">AI Product Photography</Link>
              <Link to="/services/carousel-design">Carousel Design</Link>
              <Link to="/work/consistent-virtual-models">Virtual Model Ecosystem</Link>
              <Link to="/work/one-product-multiple-concepts">One Product, Multiple Concepts</Link>
            </nav>
          </div>

          <div className="footer-social-col">
            <p className="footer-col-title">CONNECT</p>
            <div className="footer-social-stack">
              <a
                href={brandConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <svg
                  className="footer-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{brandConfig.social.instagramHandle}</span>
              </a>

              <a
                href={brandConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <svg
                  className="footer-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>WhatsApp Studio</span>
              </a>

              <a href={brandConfig.phoneHref} className="footer-social-link">
                <svg
                  className="footer-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{brandConfig.phoneDisplay}</span>
              </a>

              <a href={`mailto:${brandConfig.contactEmail}`} className="footer-social-link">
                <svg
                  className="footer-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{brandConfig.contactEmail}</span>
              </a>

              <a
                href={brandConfig.parentBrandUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <svg
                  className="footer-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3.6 9h16.8" />
                  <path d="M3.6 15h16.8" />
                  <path d="M12 3a14 14 0 0 0 0 18" />
                  <path d="M12 3a14 14 0 0 1 0 18" />
                </svg>
                <span>designmela.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} {brandConfig.fullName}. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <Link to="/privacy" className="footer-credit-link">
              Privacy Policy
            </Link>
            <span className="footer-bottom-sep" aria-hidden="true">
              ·
            </span>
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
