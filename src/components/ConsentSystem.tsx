import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  consentManager,
  type ConsentPreferences,
  type ConsentRecord,
} from "../lib/consent-manager";

export function ConsentSystem() {
  const [record, setRecord] = useState<ConsentRecord>(() => consentManager.getRecord());
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState<Omit<ConsentPreferences, "necessary">>({
    analytics: false,
    marketing: false,
    functional: false,
  });

  const modalCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const initial = consentManager.init();
    setRecord(initial);
    setDraft({
      analytics: initial.categories.analytics,
      marketing: initial.categories.marketing,
      functional: initial.categories.functional,
    });

    const unsub = consentManager.subscribe((next) => {
      setRecord(next);
      setDraft({
        analytics: next.categories.analytics,
        marketing: next.categories.marketing,
        functional: next.categories.functional,
      });
    });

    const unsubModal = consentManager.onOpenModal(() => {
      const curr = consentManager.getRecord();
      setDraft({
        analytics: curr.categories.analytics,
        marketing: curr.categories.marketing,
        functional: curr.categories.functional,
      });
      setModalOpen(true);
    });

    return () => {
      unsub();
      unsubModal();
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    modalCloseRef.current?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const showBanner = record.status === "unset" && !modalOpen;

  return (
    <>
      {showBanner && (
        <aside className="cookie-banner" role="region" aria-label="Cookie and Privacy Consent">
          <div className="cookie-banner-inner">
            <div className="cookie-banner-copy">
              <p className="cookie-banner-title">Privacy &amp; Cookie Preferences</p>
              <p className="cookie-banner-text">
                We use essential technologies to keep this website working. With your permission, we
                may also use analytics and other optional technologies to understand how visitors
                use the site and improve your experience.{" "}
                <Link to="/privacy-policy" className="cookie-inline-link">
                  Read Privacy Policy
                </Link>
              </p>
              {record.browserPrivacySignalDetected && (
                <p className="cookie-gpc-note">
                  Browser privacy signal (GPC / DNT) detected: optional tracking remains disabled by
                  default.
                </p>
              )}
            </div>

            <div className="cookie-banner-actions">
              <button
                type="button"
                className="cookie-btn cookie-btn--equal"
                onClick={() => consentManager.rejectOptional()}
              >
                Reject Optional
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--outline"
                onClick={() => setModalOpen(true)}
              >
                Manage Preferences
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--equal"
                onClick={() => consentManager.acceptAll()}
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      )}

      {modalOpen && (
        <div
          className="lightbox cookie-modal-backdrop"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-heading"
        >
          <div className="cookie-modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cookie-modal-header">
              <div>
                <p className="studio-eyebrow">
                  <span className="studio-eyebrow-dot" aria-hidden="true" />
                  CONSENT MANAGEMENT · POLICY V{record.policyVersion}
                </p>
                <h2 id="cookie-modal-heading" className="cookie-modal-title">
                  Manage Cookie &amp; Privacy Preferences
                </h2>
              </div>
              <button
                ref={modalCloseRef}
                type="button"
                className="cookie-modal-close"
                onClick={() => setModalOpen(false)}
                aria-label="Close cookie preferences"
              >
                ✕
              </button>
            </div>

            <p className="cookie-modal-intro">
              Choose which categories you permit. Essential functionality stays active; optional
              categories stay off unless explicitly enabled and can be withdrawn anytime.
            </p>

            <div className="cookie-categories-list">
              <div className="cookie-cat-row">
                <div className="cookie-cat-info">
                  <strong>Strictly Necessary</strong>
                  <p>
                    Essential security protections, form navigation, and saving your own consent
                    choices. Always active.
                  </p>
                </div>
                <span className="cookie-always-badge">Always Active</span>
              </div>

              <label className="cookie-cat-row cookie-cat-toggle" htmlFor="consent-analytics">
                <div className="cookie-cat-info">
                  <strong>Analytics (Optional)</strong>
                  <p>
                    Privacy-aware measurement to understand page performance and visitor flow.
                    Enquiry briefs and uploaded assets are never shared with analytics tools.
                  </p>
                </div>
                <input
                  id="consent-analytics"
                  type="checkbox"
                  checked={draft.analytics}
                  onChange={(e) => setDraft((p) => ({ ...p, analytics: e.target.checked }))}
                />
              </label>

              <label className="cookie-cat-row cookie-cat-toggle" htmlFor="consent-marketing">
                <div className="cookie-cat-info">
                  <strong>Marketing &amp; Advertising (Optional)</strong>
                  <p>
                    Optional campaign attribution if advertising measurement is enabled in the
                    future. No advertising pixels currently load without permission.
                  </p>
                </div>
                <input
                  id="consent-marketing"
                  type="checkbox"
                  checked={draft.marketing}
                  onChange={(e) => setDraft((p) => ({ ...p, marketing: e.target.checked }))}
                />
              </label>

              <label className="cookie-cat-row cookie-cat-toggle" htmlFor="consent-functional">
                <div className="cookie-cat-info">
                  <strong>Functional / Embedded Media (Optional)</strong>
                  <p>
                    Supports optional external media embeds when introduced. Our core portfolio
                    videos are self-hosted and run without third-party trackers.
                  </p>
                </div>
                <input
                  id="consent-functional"
                  type="checkbox"
                  checked={draft.functional}
                  onChange={(e) => setDraft((p) => ({ ...p, functional: e.target.checked }))}
                />
              </label>
            </div>

            <div className="cookie-modal-meta">
              <span>
                Current status:{" "}
                <strong>{record.status === "unset" ? "Not yet selected" : record.status}</strong>
              </span>
              {record.timestamp && (
                <span>Last updated: {new Date(record.timestamp).toLocaleDateString("en-GB")}</span>
              )}
            </div>

            <div className="cookie-modal-footer">
              <button
                type="button"
                className="cookie-btn cookie-btn--outline"
                onClick={() => {
                  consentManager.withdrawAll();
                  setModalOpen(false);
                }}
              >
                Reject Optional / Withdraw
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--outline"
                onClick={() => {
                  consentManager.savePreferences(draft, "customized");
                  setModalOpen(false);
                }}
              >
                Save Preferences
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--equal"
                onClick={() => {
                  consentManager.acceptAll();
                  setModalOpen(false);
                }}
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
