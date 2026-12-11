import { useEffect } from "react";
import { useLocation } from "wouter";
import { ANALYTICS_PREFERENCE_EVENT, canTrackVisitor, getVisitorConsent, isTrackedStorePath } from "@/lib/visitorTracking";

export default function VisitorTracker() {
  const [path] = useLocation();
  useEffect(() => {
    if (!isTrackedStorePath(path)) return;
    let sent = false;
    const track = () => {
      const browser = navigator as Navigator & { globalPrivacyControl?: boolean; msDoNotTrack?: string };
      if (sent || document.visibilityState !== "visible" || !canTrackVisitor({ hostname: window.location.hostname, protocol: window.location.protocol, doNotTrack: browser.doNotTrack || browser.msDoNotTrack, globalPrivacyControl: browser.globalPrivacyControl, consent: getVisitorConsent() })) return;
      sent = true;
      void fetch("/api/analytics/visit", { method: "POST", credentials: "same-origin", keepalive: true, headers: { "Content-Type": "application/json", "X-Interpanco-Analytics-Consent": "1" }, body: JSON.stringify({ path }), signal: AbortSignal.timeout(5000) }).catch(() => { /* Analytics must never interrupt browsing or checkout. */ });
    };
    const timer = window.setTimeout(track, 250);
    document.addEventListener("visibilitychange", track);
    window.addEventListener(ANALYTICS_PREFERENCE_EVENT, track);
    return () => { window.clearTimeout(timer); document.removeEventListener("visibilitychange", track); window.removeEventListener(ANALYTICS_PREFERENCE_EVENT, track); };
  }, [path]);
  return null;
}
