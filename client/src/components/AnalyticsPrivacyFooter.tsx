import { Link, useLocation } from "wouter";
import { useLocale } from "@/contexts/LocaleContext";
import { isTrackedStorePath } from "@/lib/visitorTracking";
import "./AnalyticsPrivacy.css";

export default function AnalyticsPrivacyFooter() {
  const [path] = useLocation();
  const { locale } = useLocale();
  if (!isTrackedStorePath(path)) return null;
  const copy = {
    en: { text: "Privacy-friendly visit statistics · approximate cities · masked IPs", link: "Privacy & analytics choices" },
    fr: { text: "Statistiques de visite respectueuses de la vie privée · villes approximatives · IP masquées", link: "Confidentialité et choix statistiques" },
    ar: { text: "إحصاءات زيارات تراعي الخصوصية · مدن تقريبية · عناوين IP مخفية جزئياً", link: "الخصوصية وخيارات الإحصاءات" },
  }[locale];
  return <div className="analytics-privacy-footer"><span>{copy.text}</span><Link href={`/privacy?lang=${locale}`}>{copy.link}</Link></div>;
}
