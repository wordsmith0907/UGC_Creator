// First-party cookie & privacy consent governance (zero pre-ticked optional categories).

export type ConsentCategory = "necessary" | "analytics" | "marketing" | "functional";

export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

export interface ConsentRecord {
  status: "unset" | "accepted_all" | "rejected_optional" | "customized";
  categories: ConsentPreferences;
  policyVersion: string;
  configVersion: string;
  timestamp: string;
  browserPrivacySignalDetected: boolean;
}

export const CONSENT_POLICY_VERSION = "2026-12-02";
export const CONSENT_CONFIG_VERSION = "1.0";
const STORAGE_KEY = "designmela_consent_v1";
const COOKIE_NAME = "dm_consent";

type Listener = (record: ConsentRecord) => void;

function hasBrowserPrivacySignal(): boolean {
  if (typeof navigator === "undefined") return false;
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
  const dnt = navigator.doNotTrack;
  return Boolean(gpc === true || dnt === "1" || dnt === "yes");
}

function defaultRecord(): ConsentRecord {
  return {
    status: "unset",
    categories: {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    },
    policyVersion: CONSENT_POLICY_VERSION,
    configVersion: CONSENT_CONFIG_VERSION,
    timestamp: "",
    browserPrivacySignalDetected: hasBrowserPrivacySignal(),
  };
}

class ConsentManager {
  private current: ConsentRecord = defaultRecord();
  private listeners = new Set<Listener>();
  private modalListeners = new Set<() => void>();
  private initialized = false;

  init(): ConsentRecord {
    if (this.initialized || typeof window === "undefined") {
      return this.current;
    }
    this.initialized = true;

    const signalActive = hasBrowserPrivacySignal();

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
        if (
          parsed &&
          parsed.categories &&
          parsed.policyVersion === CONSENT_POLICY_VERSION &&
          parsed.status &&
          parsed.status !== "unset"
        ) {
          this.current = {
            status: parsed.status,
            categories: {
              necessary: true,
              analytics: signalActive ? false : Boolean(parsed.categories.analytics),
              marketing: signalActive ? false : Boolean(parsed.categories.marketing),
              functional: Boolean(parsed.categories.functional),
            },
            policyVersion: parsed.policyVersion,
            configVersion: parsed.configVersion || CONSENT_CONFIG_VERSION,
            timestamp: parsed.timestamp || "",
            browserPrivacySignalDetected: signalActive,
          };
          return this.current;
        }
      }
    } catch {
      // Ignore storage access errors in strict privacy browsers
    }

    this.current = defaultRecord();
    return this.current;
  }

  getRecord(): ConsentRecord {
    if (!this.initialized && typeof window !== "undefined") {
      return this.init();
    }
    return this.current;
  }

  canLoad(category: ConsentCategory): boolean {
    if (category === "necessary") return true;
    const rec = this.getRecord();
    if (rec.status === "unset") return false;
    return Boolean(rec.categories[category]);
  }

  savePreferences(
    categories: Omit<ConsentPreferences, "necessary">,
    status: ConsentRecord["status"],
  ): ConsentRecord {
    const next: ConsentRecord = {
      status,
      categories: {
        necessary: true,
        analytics: Boolean(categories.analytics),
        marketing: Boolean(categories.marketing),
        functional: Boolean(categories.functional),
      },
      policyVersion: CONSENT_POLICY_VERSION,
      configVersion: CONSENT_CONFIG_VERSION,
      timestamp: new Date().toISOString(),
      browserPrivacySignalDetected: hasBrowserPrivacySignal(),
    };

    this.current = next;
    this.persist(next);
    this.notify();
    return next;
  }

  acceptAll(): ConsentRecord {
    return this.savePreferences(
      { analytics: true, marketing: true, functional: true },
      "accepted_all",
    );
  }

  rejectOptional(): ConsentRecord {
    return this.savePreferences(
      { analytics: false, marketing: false, functional: false },
      "rejected_optional",
    );
  }

  withdrawAll(): ConsentRecord {
    return this.rejectOptional();
  }

  openPreferencesModal(): void {
    this.modalListeners.forEach((fn) => fn());
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  onOpenModal(fn: () => void): () => void {
    this.modalListeners.add(fn);
    return () => {
      this.modalListeners.delete(fn);
    };
  }

  private persist(record: ConsentRecord): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Non-fatal
    }

    try {
      const compact = encodeURIComponent(
        JSON.stringify({
          s: record.status,
          c: record.categories,
          v: record.policyVersion,
        }),
      );
      const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${COOKIE_NAME}=${compact}; Path=/; Max-Age=15552000; SameSite=Lax${secureFlag}`;
    } catch {
      // Non-fatal
    }
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn(this.current));
  }
}

export const consentManager = new ConsentManager();
