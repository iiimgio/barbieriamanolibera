export type ConsentPreferences = {
  necessary: true;
  externalMedia: boolean;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
  version: number;
};

export const CONSENT_VERSION = 1;
export const CONSENT_STORAGE_KEY = "baml_consent_v1";
export const CONSENT_COOKIE_NAME = "baml_consent_pref";
// 180 giorni (6 mesi) in conformità alle Linee guida cookie del Garante Privacy
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

export const DEFAULT_CONSENT: ConsentPreferences = {
  necessary: true,
  externalMedia: false,
  analytics: false,
  marketing: false,
  updatedAt: "",
  version: CONSENT_VERSION,
};

export function readStoredConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (parsed.version !== CONSENT_VERSION || typeof parsed.updatedAt !== "string") {
      return null;
    }
    const updatedMs = Date.parse(parsed.updatedAt);
    if (Number.isNaN(updatedMs)) return null;
    const ageSeconds = (Date.now() - updatedMs) / 1000;
    if (ageSeconds > CONSENT_MAX_AGE_SECONDS) {
      return null;
    }
    return {
      necessary: true,
      externalMedia: Boolean(parsed.externalMedia),
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      updatedAt: parsed.updatedAt,
      version: CONSENT_VERSION,
    };
  } catch {
    return null;
  }
}

export function persistConsent(prefs: Omit<ConsentPreferences, "necessary" | "updatedAt" | "version">): ConsentPreferences {
  const full: ConsentPreferences = {
    necessary: true,
    externalMedia: prefs.externalMedia,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    updatedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(full));
    } catch {
      // Ignora errori in modalità navigazione privata restrittiva
    }
    const compact = `v${CONSENT_VERSION}:ext=${full.externalMedia ? 1 : 0}:ana=${full.analytics ? 1 : 0}:mkt=${full.marketing ? 1 : 0}`;
    document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(compact)}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax`;
  }

  return full;
}
