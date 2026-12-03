import { useState, useRef, useEffect, useCallback, type FormEvent, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { EyeFollowCTA } from "./EyeFollowCTA";
import { brandConfig, contactConfig } from "../data/studio-config";
import {
  validateContactForm,
  submitContactForm,
  extractFirstName,
  type ContactFormData,
  type FormErrors,
} from "../lib/contact-submission";

export type ContactSectionState =
  "invitation" | "opening" | "form" | "submitting" | "closingToSuccess" | "success" | "error";

interface EditorialContactProps {
  preselectedService?: string | undefined;
  openSignal?: number;
  initialExpanded?: boolean;
}

const initialFormState: ContactFormData = {
  name: "",
  email: "",
  brand: "",
  country: "",
  service: "",
  message: "",
  website: "",
  budget: "",
  preferredMethod: "Email",
  timeline: "",
  referenceLinks: "",
  launchStage: "",
  neededAssets: [],
  assetQuantity: "",
  hasExistingPhotography: "",
  targetPlatforms: [],
  portfolioPermissionInterest: false,
  companyWebsiteConfirm: "",
  referenceFile: null,
};

export function EditorialContact({
  preselectedService,
  openSignal = 0,
  initialExpanded = false,
}: EditorialContactProps) {
  const [state, setState] = useState<ContactSectionState>(initialExpanded ? "form" : "invitation");
  const [formData, setFormData] = useState<ContactFormData>({
    ...initialFormState,
    service: preselectedService || "",
  });
  const [showOptional, setShowOptional] = useState(
    () => preselectedService === "Full Brand Launch",
  );

  const [confirmedFirstName, setConfirmedFirstName] = useState<string>("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [fileError, setFileError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const backBtnRef = useRef<HTMLButtonElement>(null);
  const thankYouHeadingRef = useRef<HTMLHeadingElement>(null);

  const isFormVisible =
    state === "opening" || state === "form" || state === "submitting" || state === "error";
  const isClosing = state === "closingToSuccess";
  const isSuccess = state === "success";

  useEffect(() => {
    if (state === "form") {
      nameInputRef.current?.focus({ preventScroll: true });
    }
  }, [state]);

  useEffect(() => {
    if (state === "success") {
      thankYouHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [state]);

  const clearFieldError = useCallback((field: keyof FormErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const openFormWithOptionalService = useCallback(
    (serviceValue?: string) => {
      if (state === "opening" || state === "submitting" || state === "closingToSuccess") {
        return;
      }

      if (state === "success") {
        setConfirmedFirstName("");
        setFormData({
          ...initialFormState,
          service: serviceValue || "",
        });
        setErrors({});
        setServerError(null);
      } else if (serviceValue) {
        setFormData((prev) => ({ ...prev, service: serviceValue }));
        clearFieldError("service");
      }

      if (state === "form" || state === "error") {
        nameInputRef.current?.focus({ preventScroll: true });
        return;
      }

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const introEl = introRef.current;

      if (reducedMotion || !introEl) {
        setState("form");
        return;
      }

      const firstRect = introEl.getBoundingClientRect();
      setState("opening");

      requestAnimationFrame(() => {
        const lastRect = introEl.getBoundingClientRect();
        const deltaX = firstRect.left - lastRect.left;
        const deltaY = firstRect.top - lastRect.top;

        introEl.style.transition = "none";
        introEl.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0)`;
        void introEl.offsetHeight;

        introEl.style.transition = "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
        introEl.style.transform = "translate3d(0, 0, 0)";

        setTimeout(() => {
          introEl.style.transition = "";
          introEl.style.transform = "";
          setState("form");
        }, 700);
      });
    },
    [state, clearFieldError],
  );

  // Triggered when another CTA ("Start a Project" / Service Enquiry) targets #contact
  useEffect(() => {
    if (openSignal > 0) {
      openFormWithOptionalService(preselectedService);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openSignal, preselectedService]);

  const handleOpenForm = (e?: MouseEvent) => {
    if (e) e.preventDefault();
    if (state !== "invitation" && state !== "success") return;
    openFormWithOptionalService(preselectedService);
  };

  const handleBackToInvitation = () => {
    if (state !== "form" && state !== "error") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const introEl = introRef.current;

    if (reducedMotion || !introEl) {
      setState("invitation");
      return;
    }

    const firstRect = introEl.getBoundingClientRect();
    setState("opening");

    requestAnimationFrame(() => {
      setState("invitation");

      requestAnimationFrame(() => {
        const lastRect = introEl.getBoundingClientRect();
        const deltaX = firstRect.left - lastRect.left;
        const deltaY = firstRect.top - lastRect.top;

        introEl.style.transition = "none";
        introEl.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0)`;
        void introEl.offsetHeight;

        introEl.style.transition = "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
        introEl.style.transform = "translate3d(0, 0, 0)";

        setTimeout(() => {
          introEl.style.transition = "";
          introEl.style.transform = "";
          const ctaBtn = ctaWrapRef.current?.querySelector("a, button") as HTMLElement | null;
          ctaBtn?.focus();
        }, 700);
      });
    });
  };

  const triggerSuccessCollapse = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setState("success");
      return;
    }

    const introEl = introRef.current;
    const firstRect = introEl ? introEl.getBoundingClientRect() : null;

    setState("closingToSuccess");

    setTimeout(() => {
      if (introEl && firstRect) {
        introEl.style.transition = "none";
        introEl.style.transform = "";
      }

      setTimeout(() => {
        setState("success");

        if (window.innerWidth < 900 && sectionRef.current) {
          const rect = sectionRef.current.getBoundingClientRect();
          if (rect.top < 0) {
            window.scrollBy({
              top: rect.top - 20,
              behavior: "smooth",
            });
          }
        }
      }, 700);
    }, 250);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "submitting" || state === "closingToSuccess") return;

    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) {
        nameInputRef.current?.focus();
      } else if (validationErrors.email) {
        document.getElementById("contact-email")?.focus();
      } else if (validationErrors.brand) {
        document.getElementById("contact-brand")?.focus();
      } else if (validationErrors.service) {
        document.getElementById("contact-service")?.focus();
      } else if (validationErrors.message) {
        document.getElementById("contact-message")?.focus();
      }
      return;
    }

    setState("submitting");
    setServerError(null);

    try {
      const result = await submitContactForm(formData);

      if (result.success) {
        const parsedName = extractFirstName(formData.name);
        setConfirmedFirstName(parsedName);
        triggerSuccessCollapse();
      } else {
        setState("error");
        setServerError(
          result.error ||
            "Your enquiry couldn't be confirmed. Please try again, or contact us directly.",
        );
      }
    } catch {
      setState("error");
      setServerError(
        "Your enquiry couldn't be confirmed. Please try again, or contact us directly.",
      );
    }
  };

  const isExpanded = isFormVisible || isClosing;

  return (
    <section
      className={`editorial-contact-section ${isExpanded ? "is-revealed" : "is-collapsed"} ${
        isClosing ? "is-closing" : ""
      } ${isSuccess ? "is-success" : ""}`}
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
    >
      <div className="editorial-contact-inner">
        {/* LEFT COLUMN / CENTER INVITATION */}
        <div className="editorial-intro-col" ref={introRef}>
          <div className="editorial-eyebrows-wrap">
            <p
              className={`editorial-eyebrow eyebrow-state-a ${!isExpanded ? "is-active" : ""}`}
              aria-hidden={isExpanded}
            >
              {contactConfig.collapsedEyebrow}
            </p>
            <p
              className={`editorial-eyebrow eyebrow-state-b ${isExpanded ? "is-active" : ""}`}
              aria-hidden={!isExpanded}
            >
              {contactConfig.expandedEyebrow}
            </p>
          </div>

          <div className="editorial-headings-wrap">
            <h2
              className={`editorial-heading heading-state-a ${!isExpanded ? "is-active" : ""}`}
              id="contact-heading"
              aria-hidden={isExpanded}
            >
              {contactConfig.collapsedHeading}
            </h2>
            {initialExpanded ? (
              <h1
                className={`editorial-heading heading-state-b ${isExpanded ? "is-active" : ""}`}
                aria-hidden={!isExpanded}
              >
                {contactConfig.expandedHeading}
              </h1>
            ) : (
              <h2
                className={`editorial-heading heading-state-b ${isExpanded ? "is-active" : ""}`}
                aria-hidden={!isExpanded}
              >
                {contactConfig.expandedHeading}
              </h2>
            )}
          </div>

          <div className="editorial-subtext-wrap">
            <p
              className={`editorial-subtext subtext-state-a ${!isExpanded ? "is-active" : ""}`}
              aria-hidden={isExpanded}
            >
              {contactConfig.collapsedSubtext}
            </p>
            <p
              className={`editorial-subtext subtext-state-b ${isExpanded ? "is-active" : ""}`}
              aria-hidden={!isExpanded}
            >
              {contactConfig.expandedSubtext}
            </p>
          </div>

          <div
            className={`editorial-cta-wrap ${!isExpanded ? "is-visible" : "is-hidden"}`}
            ref={ctaWrapRef}
            aria-hidden={isExpanded}
          >
            <EyeFollowCTA text={contactConfig.ctaLabel} href="#contact" onClick={handleOpenForm} />
          </div>

          <div
            className={`editorial-back-wrap ${isExpanded ? "is-visible" : "is-hidden"}`}
            aria-hidden={!isExpanded}
          >
            <button
              type="button"
              className="editorial-back-link"
              onClick={handleBackToInvitation}
              ref={backBtnRef}
              disabled={state === "submitting" || isClosing}
              tabIndex={isExpanded && !isClosing ? 0 : -1}
            >
              BACK TO OVERVIEW
            </button>
          </div>

          {/* Direct Studio Contact Channels (Icon Logos) */}
          <div className="editorial-direct-links" role="group" aria-label="Direct studio channels">
            <a
              href={brandConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-icon-link"
              aria-label={`WhatsApp Studio (${brandConfig.phoneDisplay})`}
              title={`WhatsApp · ${brandConfig.phoneDisplay}`}
            >
              <svg
                className="editorial-icon-svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L3 21l1.7-4.8A8.5 8.5 0 1 1 20.5 11.8Z" />
                <path
                  d="M9.6 8.8c-.2-.4-.4-.4-.6-.4h-.4c-.2 0-.5.1-.7.4s-.8.8-.8 2 .9 2.4 1 2.6c.1.2 1.7 2.6 4.1 3.6 2 .8 2.4.7 2.8.6.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.3-.2-.6-.4l-1.4-.7c-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.5l.4-.5c.1-.1.2-.3.3-.4s0-.3-.1-.5l-.7-1.6Z"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>

            <a
              href={brandConfig.phoneHref}
              className="editorial-icon-link"
              aria-label={`Call ${brandConfig.phoneDisplay}`}
              title={`Phone · ${brandConfig.phoneDisplay}`}
            >
              <svg
                className="editorial-icon-svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>

            <a
              href={`mailto:${brandConfig.contactEmail}`}
              className="editorial-icon-link"
              aria-label={`Email ${brandConfig.contactEmail}`}
              title={`Email · ${brandConfig.contactEmail}`}
            >
              <svg
                className="editorial-icon-svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2.5" />
                <path d="m22 6.5-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 6.5" />
              </svg>
            </a>

            <a
              href={brandConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-icon-link"
              aria-label={`Instagram ${brandConfig.social.instagramHandle}`}
              title={`Instagram · ${brandConfig.social.instagramHandle}`}
            >
              <svg
                className="editorial-icon-svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="18" height="18" x="3" y="3" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>

          {isSuccess && (
            <div className="editorial-thankyou-reveal" role="status" aria-live="polite">
              <div className="thankyou-reveal-divider" aria-hidden="true" />
              <p className="thankyou-reveal-eyebrow">ENQUIRY RECEIVED</p>
              <h3 className="thankyou-reveal-heading" ref={thankYouHeadingRef} tabIndex={-1}>
                Thank you for reaching out.
              </h3>
              <p className="thankyou-reveal-body">
                {confirmedFirstName
                  ? `Thank you, ${confirmedFirstName}. Your project brief has been received by Designmela Studio. We look forward to reviewing your brief and getting in touch.`
                  : "Your project brief has been received by Designmela Studio. We look forward to reviewing your brief and getting in touch."}
              </p>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Project Enquiry Sheet */}
        <div
          className={`editorial-form-col ${isExpanded ? "is-revealed" : "is-collapsed"} ${
            isClosing ? "is-exiting" : ""
          }`}
          aria-hidden={!isExpanded}
        >
          <div className="enquiry-sheet">
            <div className="enquiry-header">
              <h3 className="enquiry-title">Project Brief</h3>
              <p className="enquiry-subtitle">
                Required fields are marked with *. Optional details help us scope your direction
                faster.
              </p>
            </div>

            {serverError && (
              <div
                className="enquiry-status-region enquiry-error-banner"
                role="alert"
                aria-live="assertive"
              >
                <p>{serverError}</p>
              </div>
            )}

            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              {/* Name * */}
              <div
                className={`enquiry-field ${errors.name ? "has-error" : ""}`}
                style={{ "--field-i": 0 } as React.CSSProperties}
              >
                <label htmlFor="contact-name">YOUR NAME *</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  ref={nameInputRef}
                  disabled={state === "submitting" || isClosing}
                  placeholder="Full name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData((p) => ({ ...p, name: e.target.value }));
                    clearFieldError("name");
                  }}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                  aria-invalid={errors.name ? "true" : undefined}
                  aria-describedby={errors.name ? "error-name" : undefined}
                />
                {errors.name && (
                  <span className="enquiry-error" id="error-name">
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email * */}
              <div
                className={`enquiry-field ${errors.email ? "has-error" : ""}`}
                style={{ "--field-i": 1 } as React.CSSProperties}
              >
                <label htmlFor="contact-email">EMAIL ADDRESS *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={state === "submitting" || isClosing}
                  placeholder="you@brand.com"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData((p) => ({ ...p, email: e.target.value }));
                    clearFieldError("email");
                  }}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                  aria-invalid={errors.email ? "true" : undefined}
                  aria-describedby={errors.email ? "error-email" : undefined}
                />
                {errors.email && (
                  <span className="enquiry-error" id="error-email">
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Business / Brand * */}
              <div
                className={`enquiry-field ${errors.brand ? "has-error" : ""}`}
                style={{ "--field-i": 2 } as React.CSSProperties}
              >
                <label htmlFor="contact-brand">BUSINESS / BRAND NAME *</label>
                <input
                  id="contact-brand"
                  name="brand"
                  type="text"
                  required
                  disabled={state === "submitting" || isClosing}
                  placeholder="Your brand or company name"
                  value={formData.brand}
                  onChange={(e) => {
                    setFormData((p) => ({ ...p, brand: e.target.value }));
                    clearFieldError("brand");
                  }}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                  aria-invalid={errors.brand ? "true" : undefined}
                  aria-describedby={errors.brand ? "error-brand" : undefined}
                />
                {errors.brand && (
                  <span className="enquiry-error" id="error-brand">
                    {errors.brand}
                  </span>
                )}
              </div>

              {/* Country * (does not assume visitor is in India) */}
              <div
                className={`enquiry-field ${errors.country ? "has-error" : ""}`}
                style={{ "--field-i": 3 } as React.CSSProperties}
              >
                <label htmlFor="contact-country">COUNTRY / MARKET *</label>
                <select
                  id="contact-country"
                  name="country"
                  required
                  disabled={state === "submitting" || isClosing}
                  value={formData.country}
                  onChange={(e) => {
                    setFormData((p) => ({ ...p, country: e.target.value }));
                    clearFieldError("country");
                  }}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                  aria-invalid={errors.country ? "true" : undefined}
                  aria-describedby={errors.country ? "error-country" : undefined}
                >
                  <option value="">Select your country</option>
                  {contactConfig.countryOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.country && (
                  <span className="enquiry-error" id="error-country">
                    {errors.country}
                  </span>
                )}
              </div>

              {/* Service Required * */}
              <div
                className={`enquiry-field ${errors.service ? "has-error" : ""}`}
                style={{ "--field-i": 4 } as React.CSSProperties}
              >
                <label htmlFor="contact-service">SERVICE REQUIRED *</label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  disabled={state === "submitting" || isClosing}
                  value={formData.service}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFormData((p) => ({ ...p, service: val }));
                    if (val === "Full Brand Launch") setShowOptional(true);
                    clearFieldError("service");
                  }}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                  aria-invalid={errors.service ? "true" : undefined}
                  aria-describedby={errors.service ? "error-service" : undefined}
                >
                  <option value="">Select a discipline</option>
                  {contactConfig.serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <span className="enquiry-error" id="error-service">
                    {errors.service}
                  </span>
                )}
              </div>

              {/* Preferred Communication Method */}
              <div className="enquiry-field" style={{ "--field-i": 4 } as React.CSSProperties}>
                <label htmlFor="contact-comm">PREFERRED COMMUNICATION</label>
                <select
                  id="contact-comm"
                  name="preferredMethod"
                  disabled={state === "submitting" || isClosing}
                  value={formData.preferredMethod || "Email"}
                  onChange={(e) => setFormData((p) => ({ ...p, preferredMethod: e.target.value }))}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                >
                  {contactConfig.communicationOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Website or social profile */}
              <div className="enquiry-field" style={{ "--field-i": 5 } as React.CSSProperties}>
                <label htmlFor="contact-website">WEBSITE OR SOCIAL PROFILE</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  disabled={state === "submitting" || isClosing}
                  placeholder="https://brand.com or @handle"
                  value={formData.website}
                  onChange={(e) => setFormData((p) => ({ ...p, website: e.target.value }))}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                />
              </div>

              {/* Approximate budget (optional international ranges + custom quote) */}
              <div className="enquiry-field" style={{ "--field-i": 5 } as React.CSSProperties}>
                <label htmlFor="contact-budget">APPROXIMATE BUDGET</label>
                <select
                  id="contact-budget"
                  name="budget"
                  disabled={state === "submitting" || isClosing}
                  value={formData.budget}
                  onChange={(e) => setFormData((p) => ({ ...p, budget: e.target.value }))}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                >
                  <option value="">Discuss budget via brief</option>
                  {contactConfig.budgetOptions.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Project Description * */}
              <div
                className={`enquiry-field enquiry-field--full ${errors.message ? "has-error" : ""}`}
                style={{ "--field-i": 4 } as React.CSSProperties}
              >
                <label htmlFor="contact-message">PROJECT DESCRIPTION *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  disabled={state === "submitting" || isClosing}
                  placeholder="Tell us about your product, visual goals, and the deliverables you're looking for..."
                  value={formData.message}
                  onChange={(e) => {
                    setFormData((p) => ({ ...p, message: e.target.value }));
                    clearFieldError("message");
                  }}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={errors.message ? "error-message" : undefined}
                />
                {errors.message && (
                  <span className="enquiry-error" id="error-message">
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Optional Fields Disclosure Toggle */}
              <div
                className="enquiry-field enquiry-field--full enquiry-optional-toggle-wrap"
                style={{ "--field-i": 5 } as React.CSSProperties}
              >
                <button
                  type="button"
                  className="enquiry-optional-toggle"
                  onClick={() => setShowOptional((prev) => !prev)}
                  aria-expanded={showOptional}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                >
                  <span>
                    {showOptional
                      ? "Hide optional launch scope, timeline & reference details"
                      : "+ Add launch stage, asset scope, timeline & references (optional)"}
                  </span>
                </button>
              </div>

              {showOptional && (
                <>
                  {/* Product Launch Stage */}
                  <div className="enquiry-field" style={{ "--field-i": 6 } as React.CSSProperties}>
                    <label htmlFor="contact-launch-stage">LAUNCH STAGE (OPTIONAL)</label>
                    <select
                      id="contact-launch-stage"
                      name="launchStage"
                      disabled={state === "submitting" || isClosing}
                      value={formData.launchStage || ""}
                      onChange={(e) => setFormData((p) => ({ ...p, launchStage: e.target.value }))}
                      tabIndex={isFormVisible && !isClosing ? 0 : -1}
                    >
                      <option value="">Select launch readiness</option>
                      {contactConfig.launchStageOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Existing Photography */}
                  <div className="enquiry-field" style={{ "--field-i": 6 } as React.CSSProperties}>
                    <label htmlFor="contact-existing-photos">
                      EXISTING PRODUCT PHOTOGRAPHY (OPTIONAL)
                    </label>
                    <select
                      id="contact-existing-photos"
                      name="hasExistingPhotography"
                      disabled={state === "submitting" || isClosing}
                      value={formData.hasExistingPhotography || ""}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, hasExistingPhotography: e.target.value }))
                      }
                      tabIndex={isFormVisible && !isClosing ? 0 : -1}
                    >
                      <option value="">Let us know what you have</option>
                      {contactConfig.existingPhotographyOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Approximate Quantity */}
                  <div className="enquiry-field" style={{ "--field-i": 6 } as React.CSSProperties}>
                    <label htmlFor="contact-asset-qty">APPROXIMATE ASSET QUANTITY (OPTIONAL)</label>
                    <select
                      id="contact-asset-qty"
                      name="assetQuantity"
                      disabled={state === "submitting" || isClosing}
                      value={formData.assetQuantity || ""}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, assetQuantity: e.target.value }))
                      }
                      tabIndex={isFormVisible && !isClosing ? 0 : -1}
                    >
                      <option value="">Flexible / help me recommend</option>
                      {contactConfig.assetQuantityOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Needed Creative Assets (Multi-select pills) */}
                  <div
                    className="enquiry-field enquiry-field--full"
                    style={{ "--field-i": 6 } as React.CSSProperties}
                  >
                    <span className="enquiry-group-label">CREATIVE ASSETS NEEDED (OPTIONAL)</span>
                    <div className="enquiry-pill-grid">
                      {contactConfig.neededAssetsOptions.map((asset) => {
                        const checked = (formData.neededAssets || []).includes(asset);
                        return (
                          <button
                            key={asset}
                            type="button"
                            className={`enquiry-select-pill ${checked ? "is-checked" : ""}`}
                            aria-pressed={checked}
                            disabled={state === "submitting" || isClosing}
                            onClick={() =>
                              setFormData((p) => {
                                const prev = p.neededAssets || [];
                                return {
                                  ...p,
                                  neededAssets: prev.includes(asset)
                                    ? prev.filter((item) => item !== asset)
                                    : [...prev, asset],
                                };
                              })
                            }
                            tabIndex={isFormVisible && !isClosing ? 0 : -1}
                          >
                            {asset}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Target Platforms (Multi-select pills) */}
                  <div
                    className="enquiry-field enquiry-field--full"
                    style={{ "--field-i": 6 } as React.CSSProperties}
                  >
                    <span className="enquiry-group-label">TARGET PLATFORMS (OPTIONAL)</span>
                    <div className="enquiry-pill-grid">
                      {contactConfig.targetPlatformOptions.map((platform) => {
                        const checked = (formData.targetPlatforms || []).includes(platform);
                        return (
                          <button
                            key={platform}
                            type="button"
                            className={`enquiry-select-pill ${checked ? "is-checked" : ""}`}
                            aria-pressed={checked}
                            disabled={state === "submitting" || isClosing}
                            onClick={() =>
                              setFormData((p) => {
                                const prev = p.targetPlatforms || [];
                                return {
                                  ...p,
                                  targetPlatforms: prev.includes(platform)
                                    ? prev.filter((item) => item !== platform)
                                    : [...prev, platform],
                                };
                              })
                            }
                            tabIndex={isFormVisible && !isClosing ? 0 : -1}
                          >
                            {platform}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project timeline */}
                  <div className="enquiry-field" style={{ "--field-i": 7 } as React.CSSProperties}>
                    <label htmlFor="contact-timeline">TARGET TIMELINE</label>
                    <input
                      id="contact-timeline"
                      name="timeline"
                      type="text"
                      disabled={state === "submitting" || isClosing}
                      placeholder="e.g., launch window or flexible"
                      value={formData.timeline}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          timeline: e.target.value,
                        }))
                      }
                      tabIndex={isFormVisible && !isClosing ? 0 : -1}
                    />
                  </div>

                  {/* Reference links */}
                  <div className="enquiry-field" style={{ "--field-i": 7 } as React.CSSProperties}>
                    <label htmlFor="contact-references">REFERENCE LINKS</label>
                    <input
                      id="contact-references"
                      name="referenceLinks"
                      type="text"
                      disabled={state === "submitting" || isClosing}
                      placeholder="Moodboard, product URL or inspirations"
                      value={formData.referenceLinks}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          referenceLinks: e.target.value,
                        }))
                      }
                      tabIndex={isFormVisible && !isClosing ? 0 : -1}
                    />
                  </div>

                  {/* Optional Protected Packshot / Reference Upload */}
                  <div
                    className="enquiry-field enquiry-field--full"
                    style={{ "--field-i": 7 } as React.CSSProperties}
                  >
                    <label htmlFor="contact-reference-file">
                      OPTIONAL REFERENCE PACKSHOT OR BRIEF (JPG, PNG, WEBP OR PDF · MAX 5 MB)
                    </label>
                    <div className="enquiry-file-row">
                      <input
                        id="contact-reference-file"
                        name="referenceFile"
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                        disabled={state === "submitting" || isClosing}
                        onChange={(e) => {
                          const file = e.target.files?.[0] || null;
                          setFileError(null);
                          if (!file) {
                            setFormData((p) => ({ ...p, referenceFile: null }));
                            return;
                          }
                          if (file.size > 5 * 1024 * 1024) {
                            setFileError("Selected file exceeds 5 MB limit.");
                            e.target.value = "";
                            return;
                          }
                          const allowed = [
                            "image/jpeg",
                            "image/png",
                            "image/webp",
                            "application/pdf",
                          ];
                          if (!allowed.includes(file.type)) {
                            setFileError("Only JPG, PNG, WebP, and PDF files are accepted.");
                            e.target.value = "";
                            return;
                          }
                          setFormData((p) => ({ ...p, referenceFile: file }));
                        }}
                        tabIndex={isFormVisible && !isClosing ? 0 : -1}
                      />
                      {formData.referenceFile && (
                        <button
                          type="button"
                          className="enquiry-file-clear"
                          onClick={() => {
                            setFormData((p) => ({ ...p, referenceFile: null }));
                            setFileError(null);
                            const el = document.getElementById(
                              "contact-reference-file",
                            ) as HTMLInputElement | null;
                            if (el) el.value = "";
                          }}
                          tabIndex={isFormVisible && !isClosing ? 0 : -1}
                        >
                          Remove file
                        </button>
                      )}
                    </div>
                    {fileError && <span className="enquiry-error">{fileError}</span>}
                    <span className="enquiry-file-hint">
                      Validated by file signature and kept confidential—never saved in public web
                      folders.
                    </span>
                  </div>
                </>
              )}

              {/* Anti-spam honeypot field — intentionally hidden from real visitors */}
              <div className="enquiry-hp-field" aria-hidden="true">
                <label htmlFor="contact-hp-confirm">Leave this field empty</label>
                <input
                  id="contact-hp-confirm"
                  name="companyWebsiteConfirm"
                  type="text"
                  autoComplete="off"
                  tabIndex={-1}
                  value={formData.companyWebsiteConfirm || ""}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, companyWebsiteConfirm: e.target.value }))
                  }
                />
              </div>

              {/* Separate unticked optional portfolio permission & Privacy acknowledgement */}
              <div
                className="enquiry-field enquiry-field--full enquiry-privacy-block"
                style={{ "--field-i": 8 } as React.CSSProperties}
              >
                <label className="enquiry-checkbox-row" htmlFor="contact-portfolio-permission">
                  <input
                    id="contact-portfolio-permission"
                    type="checkbox"
                    disabled={state === "submitting" || isClosing}
                    checked={Boolean(formData.portfolioPermissionInterest)}
                    onChange={(e) =>
                      setFormData((p) => ({
                        ...p,
                        portfolioPermissionInterest: e.target.checked,
                      }))
                    }
                    tabIndex={isFormVisible && !isClosing ? 0 : -1}
                  />
                  <span>
                    Optional: I am open to discussing future public portfolio showcase of completed
                    work (never published without separate explicit written permission).
                  </span>
                </label>
                <p className="enquiry-privacy-ack">
                  By submitting this form, you acknowledge that your information will be handled as
                  described in our <Link to="/privacy-policy">Privacy Policy</Link>. Project
                  materials are kept strictly confidential under{" "}
                  <Link to="/security-and-trust">Security &amp; Trust</Link>.
                </p>
              </div>

              {/* Submit button & international pricing clarity */}
              <div className="enquiry-submit-row" style={{ "--field-i": 8 } as React.CSSProperties}>
                <button
                  type="submit"
                  className="enquiry-submit-btn"
                  disabled={state === "submitting" || isClosing}
                  tabIndex={isFormVisible && !isClosing ? 0 : -1}
                >
                  {state === "submitting" ? "SENDING BRIEF..." : "START A PROJECT"}
                </button>
                <p className="enquiry-footer-note">
                  India-based creative production working globally. Custom international project
                  quotes are scoped personally via email or WhatsApp (+91 9599320907).
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
