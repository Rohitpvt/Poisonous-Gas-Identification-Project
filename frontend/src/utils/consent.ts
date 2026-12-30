export interface ConsentPreferences {
  necessary: true;
  externalMaps: boolean;
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = 'landfillplume_consent_v1';
export const CONSENT_EVENT_NAME = 'landfillplume-consent-changed';

export function getStoredConsent(): ConsentPreferences | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof parsed.externalMaps !== 'boolean') return null;
    return {
      necessary: true,
      externalMaps: parsed.externalMaps,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveConsent(externalMaps: boolean): ConsentPreferences {
  const prefs: ConsentPreferences = {
    necessary: true,
    externalMaps,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota/privacy-mode errors gracefully
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT_NAME, { detail: prefs }));
  return prefs;
}

export function clearAllLocalData(): void {
  try {
    window.localStorage.clear();
    window.sessionStorage.clear();
  } catch {
    // Ignore errors in restricted browser contexts
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT_NAME, { detail: null }));
}
