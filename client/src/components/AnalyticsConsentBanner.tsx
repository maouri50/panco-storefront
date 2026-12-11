import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useLocale } from "@/contexts/LocaleContext";
import { ANALYTICS_PREFERENCE_EVENT, getVisitorConsent, isTrackedStorePath, setVisitorConsent, type AnalyticsConsent } from "@/lib/visitorTracking";
import "./AnalyticsPrivacy.css";

const copy = {
  en: { title: "Help improve Interpanco?", body: "Optional visit statistics use a masked IP and approximate city. No tracking cookies or GPS. You can change your choice at any time.", privacy: "Details", allow: "Allow statistics", deny: "No thanks" },
  fr: { title: "Améliorer Interpanco ?", body: "Les statistiques facultatives utilisent une IP masquée et une ville approximative. Sans cookie de suivi ni GPS. Vous pouvez changer d’avis à tout moment.", privacy: "Détails", allow: "Autoriser", deny: "Non merci" },
  ar: { title: "هل تساعدنا على تحسين إنتر بانكو؟", body: "تستخدم الإحصاءات الاختيارية عنوان IP مخفياً جزئياً ومدينة تقريبية، دون ملفات تتبع أو GPS. يمكنك تغيير اختيارك في أي وقت.", privacy: "التفاصيل", allow: "السماح بالإحصاءات", deny: "لا شكراً" },
};

export default function AnalyticsConsentBanner() {
  const [path] = useLocation();
  const { locale } = useLocale();
  const [consent, setConsent] = useState<AnalyticsConsent>("unset");
  const [saveError, setSaveError] = useState(false);
  useEffect(() => {
    const update = () => setConsent(getVisitorConsent());
    update();
    window.addEventListener(ANALYTICS_PREFERENCE_EVENT, update);
    return () => window.removeEventListener(ANALYTICS_PREFERENCE_EVENT, update);
  }, []);
  if (!isTrackedStorePath(path) || consent !== "unset") return null;
  const text = copy[locale];
  const choose = (value: "allow" | "deny") => {
    const saved = setVisitorConsent(value);
    setSaveError(!saved);
    if (saved) setConsent(value);
  };
  return <aside className="analytics-consent-banner" aria-label="Analytics preference" dir={locale === "ar" ? "rtl" : "ltr"}>
    <div><strong>{text.title}</strong><p>{text.body} <Link href={`/privacy?lang=${locale}`}>{text.privacy}</Link></p>{saveError && <small role="alert">Your browser could not save this choice. Enable Do Not Track or Global Privacy Control to block analytics.</small>}</div>
    <div className="analytics-consent-banner__actions"><button type="button" onClick={() => choose("deny")}>{text.deny}</button><button type="button" onClick={() => choose("allow")}>{text.allow}</button></div>
  </aside>;
}
