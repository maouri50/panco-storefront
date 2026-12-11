import { useEffect, useState } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { useLocale } from "@/contexts/LocaleContext";
import { getVisitorConsent, setVisitorConsent, type AnalyticsConsent } from "@/lib/visitorTracking";
import "@/components/AnalyticsPrivacy.css";

const copy = {
  en: {
    back: "Back to Interpanco", eyebrow: "Privacy / visitor analytics", title: "A clearer store. Less personal data.",
    intro: "Interpanco uses first-party visit statistics to understand how its storefront is used. These statistics are private to the signed-in store owner.",
    collectedTitle: "What the visit statistics contain", collected: "Public page paths, visit and page-view counts, times, a broad device category, an approximate city/country and a masked IP address. Your full IP and raw browser user-agent are not stored in the analytics table. URL queries, order details and contact-form content are not sent by the analytics tracker.",
    locationTitle: "Locations are approximate", location: "The hosting provider, Vercel, estimates city and country from your network IP. We do not ask for GPS or browser location permission. A mobile network, shared connection or VPN can show another city, or no city at all.",
    retentionTitle: "Short-lived, first-party statistics", retention: "Visitor records are kept within a rolling 30-day window. No advertising or analytics tracking cookies are used. A daily-changing keyed network/browser estimate helps count visits; it cannot tell us the exact number of people. The same person may be counted again on another day and people on a shared network may be grouped. No external IP-lookup service is contacted.",
    choiceTitle: "Your choice", choice: "We respect Do Not Track and Global Privacy Control signals. You can also stop this browser from sending future analytics visits below. This choice does not affect shopping, checkout or contact forms. Your preference is saved in this browser’s local storage; clearing browser data resets it.",
    enabled: "You have allowed optional visit statistics in this browser.", disabled: "You have declined visit statistics in this browser.", unset: "No choice is saved. Visit statistics stay off unless you allow them.", stop: "Decline visit statistics", allow: "Allow visit statistics", error: "This browser could not save the preference. Visit statistics remain off.",
    contact: "For privacy questions, contact Interpanco.", contactLink: "Contact the store",
  },
  fr: {
    back: "Retour à Interpanco", eyebrow: "Confidentialité / statistiques de visite", title: "Une boutique plus claire. Moins de données personnelles.",
    intro: "Interpanco utilise des statistiques internes pour comprendre l’utilisation de sa boutique. Elles sont accessibles uniquement au propriétaire connecté.",
    collectedTitle: "Données contenues dans les statistiques", collected: "Pages publiques consultées, nombres de visites et de pages vues, horaires, catégorie générale d’appareil, ville/pays approximatifs et adresse IP partiellement masquée. L’adresse IP complète et l’identifiant brut du navigateur ne sont pas stockés dans la table statistique. Les paramètres d’URL, les commandes et le contenu du formulaire de contact ne sont pas envoyés par le suivi statistique.",
    locationTitle: "Des emplacements approximatifs", location: "L’hébergeur Vercel estime la ville et le pays à partir de l’adresse IP du réseau. Aucune autorisation GPS ou de géolocalisation du navigateur n’est demandée. Un réseau mobile, une connexion partagée ou un VPN peut indiquer une autre ville, ou aucune ville.",
    retentionTitle: "Statistiques internes de courte durée", retention: "Les données de visiteurs sont limitées aux 30 derniers jours. Aucun cookie publicitaire ou de suivi statistique n’est utilisé. Une estimation réseau/navigateur chiffrée qui change chaque jour permet d’estimer les visites, pas le nombre exact de personnes. Une même personne peut être comptée à nouveau un autre jour et un réseau partagé peut regrouper plusieurs personnes. Aucun service externe de recherche IP n’est contacté.",
    choiceTitle: "Votre choix", choice: "Nous respectons Do Not Track et Global Privacy Control. Vous pouvez aussi arrêter l’envoi de nouvelles visites depuis ce navigateur. Ce choix ne change pas les achats, le paiement ou les formulaires de contact. Il est enregistré dans le stockage local du navigateur ; effacer ses données réinitialise ce choix.",
    enabled: "Vous avez autorisé les statistiques facultatives dans ce navigateur.", disabled: "Vous avez refusé les statistiques de visite dans ce navigateur.", unset: "Aucun choix n’est enregistré. Les statistiques restent désactivées tant que vous ne les autorisez pas.", stop: "Refuser les statistiques", allow: "Autoriser les statistiques", error: "Le navigateur n’a pas pu enregistrer ce choix. Les statistiques restent désactivées.",
    contact: "Pour toute question sur la confidentialité, contactez Interpanco.", contactLink: "Contacter la boutique",
  },
  ar: {
    back: "العودة إلى إنتر بانكو", eyebrow: "الخصوصية / إحصاءات الزيارات", title: "متجر أوضح. بيانات شخصية أقل.",
    intro: "تستخدم إنتر بانكو إحصاءات زيارات داخلية لفهم استخدام المتجر. لا يطلع عليها إلا صاحب المتجر بعد تسجيل الدخول.",
    collectedTitle: "ما تتضمنه الإحصاءات", collected: "مسارات الصفحات العامة وعدد الزيارات والمشاهدات والأوقات وفئة عامة للجهاز ومدينة وبلد تقريبيان وعنوان IP مخفي جزئياً. لا نخزن عنوان IP الكامل أو بيانات تعريف المتصفح الخام في جدول الإحصاءات. لا يرسل متتبع الإحصاءات معاملات الروابط أو تفاصيل الطلبات أو محتوى نموذج الاتصال.",
    locationTitle: "المواقع تقريبية", location: "يقدّر مزود الاستضافة Vercel المدينة والبلد من عنوان IP للشبكة. لا نطلب إذن GPS أو تحديد الموقع من المتصفح. قد تشير شبكة الهاتف أو الاتصال المشترك أو VPN إلى مدينة أخرى أو لا توفر مدينة.",
    retentionTitle: "إحصاءات داخلية قصيرة المدة", retention: "تقتصر بيانات الزوار على آخر 30 يوماً. لا نستخدم ملفات تعريف ارتباط للإعلانات أو التتبع الإحصائي. يساعد تقدير للشبكة والمتصفح بمفتاح يتغير يومياً في تقدير الزيارات، وليس معرفة عدد الأشخاص بدقة. قد يُحسب الشخص مرة أخرى في يوم آخر وقد تضم الشبكة المشتركة عدة أشخاص. لا نتصل بخدمة خارجية للبحث عن عناوين IP.",
    choiceTitle: "اختيارك", choice: "نحترم إشارات Do Not Track وGlobal Privacy Control. ويمكنك أيضاً إيقاف إرسال إحصاءات زيارات مستقبلية من هذا المتصفح. لا يؤثر ذلك على التسوق أو الدفع أو نماذج الاتصال. يُحفظ الاختيار في التخزين المحلي للمتصفح ويُعاد ضبطه عند مسح بياناته.",
    enabled: "لقد سمحت بإحصاءات الزيارات الاختيارية في هذا المتصفح.", disabled: "لقد رفضت إحصاءات الزيارات في هذا المتصفح.", unset: "لم يُحفظ اختيار. تظل الإحصاءات متوقفة حتى تسمح بها.", stop: "رفض إحصاءات الزيارات", allow: "السماح بإحصاءات الزيارات", error: "تعذّر حفظ الاختيار. تظل الإحصاءات متوقفة.",
    contact: "للأسئلة حول الخصوصية، تواصل مع إنتر بانكو.", contactLink: "الاتصال بالمتجر",
  },
};

export default function Privacy() {
  const { locale, direction } = useLocale();
  const text = copy[locale];
  const [consent, setConsent] = useState<AnalyticsConsent>("unset");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => { setConsent(getVisitorConsent()); setReady(true); }, []);
  return <main className="analytics-privacy-page" dir={direction}>
    <Link href={`/?lang=${locale}`} className="analytics-privacy-back"><ArrowLeft size={15} aria-hidden="true" />{text.back}</Link>
    <p className="analytics-privacy-eyebrow"><ShieldCheck size={16} aria-hidden="true" />{text.eyebrow}</p><h1>{text.title}</h1><p className="analytics-privacy-intro">{text.intro}</p>
    {[[text.collectedTitle, text.collected], [text.locationTitle, text.location], [text.retentionTitle, text.retention]].map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    <section><h2>{text.choiceTitle}</h2><p>{text.choice}</p><p role="status">{ready ? (consent === "allow" ? text.enabled : consent === "deny" ? text.disabled : text.unset) : "…"}</p><div className="analytics-privacy-actions">{consent !== "deny" && <button type="button" disabled={!ready} onClick={() => { const saved = setVisitorConsent("deny"); setError(!saved); if (saved) setConsent("deny"); }}>{text.stop}</button>}{consent !== "allow" && <button type="button" disabled={!ready} onClick={() => { const saved = setVisitorConsent("allow"); setError(!saved); if (saved) setConsent("allow"); }}>{text.allow}</button>}</div>{error && <p role="alert">{text.error}</p>}</section>
    <section><p>{text.contact}</p><Link href={`/contact?lang=${locale}`}>{text.contactLink}</Link></section>
  </main>;
}
