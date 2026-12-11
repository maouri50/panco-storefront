export const ANALYTICS_CONSENT_KEY = "interpanco-analytics-consent";
export const ANALYTICS_PREFERENCE_EVENT = "interpanco-analytics-preference";
export type AnalyticsConsent = "unset" | "allow" | "deny";

export function isTrackedStorePath(path: string): boolean {
  return path === "/" || /^\/(wheelchairs|contact|ma-trottinette|trouver-mes-pieces)$/.test(path) || /^\/(products|trouver-mes-pieces)\/[a-z0-9][a-z0-9-]{0,190}$/.test(path);
}

export function canTrackVisitor(browser: { hostname: string; protocol: string; doNotTrack?: string | null; globalPrivacyControl?: boolean; consent: AnalyticsConsent }): boolean {
  return ["www.interpanco.com", "interpanco.com"].includes(browser.hostname) && browser.protocol === "https:" && browser.consent === "allow" && browser.doNotTrack !== "1" && browser.doNotTrack !== "yes" && !browser.globalPrivacyControl;
}

export function getVisitorConsent(): AnalyticsConsent {
  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return value === "allow" || value === "deny" ? value : "unset";
  } catch { return "deny"; }
}

export function visitorHasConsented(): boolean { return getVisitorConsent() === "allow"; }

export function setVisitorConsent(value: "allow" | "deny"): boolean {
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
    window.dispatchEvent(new Event(ANALYTICS_PREFERENCE_EVENT));
    return true;
  } catch { return false; }
}
