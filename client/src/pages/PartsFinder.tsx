import { useMemo, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import {
  ArrowLeft, ArrowRight, BatteryCharging, Bolt, Cable, ChevronRight,
  CircleDot, Cog, Cpu, Gauge, Lightbulb, PackageSearch, ShieldCheck, Wrench,
} from "lucide-react";
import { PancoLogo } from "@/components/PancoLogo";
import { useLocale } from "@/contexts/LocaleContext";
import { useManagedCatalog } from "@/hooks/useManagedCatalog";
import { partsFinderModels, type PartsModel } from "@shared/partsFinderModels";
import { WHATSAPP_CONTACT_URL } from "@shared/contactLinks";
import { BISON_REFERENCE_PARTS, BISON_REFERENCE_PHOTO } from "@shared/bisonReferenceParts";
import "@/sparePartsFinder.css";

type Locale = "en" | "fr" | "ar";
type Family = { id: string; zone: string; icon: typeof Cog; en: string; fr: string; ar: string };
type Zone = { id: string; icon: typeof Cog; en: string; fr: string; ar: string };

const zones: Zone[] = [
  { id: "rolling", icon: CircleDot, en: "Tires & wheels", fr: "Pneus & roues", ar: "الإطارات والعجلات" },
  { id: "braking", icon: ShieldCheck, en: "Brakes & suspension", fr: "Freinage & suspensions", ar: "الفرامل والتعليق" },
  { id: "frame", icon: Wrench, en: "Steering & folding", fr: "Direction & pliage", ar: "التوجيه والطي" },
  { id: "electrical", icon: Bolt, en: "Battery & controller", fr: "Batterie & contrôleur", ar: "البطارية ووحدة التحكم" },
  { id: "controls", icon: Gauge, en: "Controls & display", fr: "Commandes et écran", ar: "أدوات التحكم والشاشة" },
  { id: "lighting", icon: Lightbulb, en: "Lighting & visibility", fr: "Éclairage et visibilité", ar: "الإضاءة والرؤية" },
];

const families: Family[] = [
  { id: "wheels", zone: "rolling", icon: CircleDot, en: "Wheels & rims", fr: "Roues & jantes", ar: "العجلات والجنوط" },
  { id: "brakes", zone: "braking", icon: ShieldCheck, en: "Brakes", fr: "Freins", ar: "الفرامل" },
  { id: "suspension", zone: "braking", icon: Cog, en: "Suspension & shock absorbers", fr: "Suspensions & amortisseurs", ar: "التعليق وممتصات الصدمات" },
  { id: "bodywork", zone: "frame", icon: PackageSearch, en: "Bodywork & plastics", fr: "Carrosserie & plastiques", ar: "الغطاء والأجزاء البلاستيكية" },
  { id: "frame", zone: "frame", icon: Wrench, en: "Folding & frame", fr: "Pliage & châssis", ar: "الطي والهيكل" },
  { id: "battery", zone: "electrical", icon: BatteryCharging, en: "Batteries", fr: "Batteries", ar: "البطاريات" },
  { id: "wiring", zone: "electrical", icon: Cable, en: "Wiring & connectors", fr: "Câblage et connecteurs", ar: "الأسلاك والموصلات" },
  { id: "controller", zone: "electrical", icon: Cpu, en: "Controllers", fr: "Contrôleurs", ar: "وحدات التحكم" },
  { id: "motor", zone: "electrical", icon: Cog, en: "Motors", fr: "Moteurs", ar: "المحركات" },
  { id: "display", zone: "controls", icon: Gauge, en: "Display & dashboard", fr: "Écran et tableau de bord", ar: "الشاشة ولوحة القيادة" },
  { id: "handlebar", zone: "controls", icon: Cog, en: "Handlebar & switches", fr: "Guidon et commandes", ar: "المقود وأزرار التحكم" },
  { id: "lights", zone: "lighting", icon: Lightbulb, en: "Lights & reflectors", fr: "Feux et réflecteurs", ar: "الأضواء والعاكسات" },
];

const copy = {
  en: {
    back: "Back to scooters", shop: "Shop scooters", contact: "Contact", crumb: "Parts finder",
    eyebrow: "INTERPANCO · AFTER-SALES", title: "Find the right part.", titleAccent: "For your ride.",
    intro: "Choose your scooter, then tell us which area or part you’re looking for. Our team will check compatibility and current availability with you.",
    chooseModel: "Your scooter model", modelHint: "Select the exact model shown on your product page.",
    modelCount: "models in the Interpanco catalog", finderLabel: "PARTS FINDER", notice: "We confirm each part individually",
    noticeBody: "Parts, compatibility, and availability have not yet been verified in the online catalog. Send us a request and Interpanco will check before you order.",
    selectorTitle: "Where do you need a part?", selectorIntro: "Select a zone on the scooter or choose one below.",
    families: "Browse part families", partCount: "part families", allParts: "All families", inquiryTitle: "Ask about this part",
    inquiryBody: "We don’t show unverified parts or prices. Ask Interpanco to confirm whether this part fits your selected model and is currently available.",
    referenceNotice: "Reference photos only—not confirmed fitment, stock or pricing for this exact 800W or 1000W model. Ask Interpanco to verify the version and availability before ordering.",
    ask: "Ask Interpanco", model: "Selected model", noModel: "No scooter models are available right now.",
    compatibility: "Compatibility note", compatibilityBody: "Model names and appearances can be similar while fittings differ. Please provide your scooter’s exact model and version; our team will confirm compatibility before any purchase.",
    help: "Not sure which part?", helpBody: "Describe the issue and share a photo in your message. We’ll help identify what to check.",
    selectModel: "Select a model", noImage: "Product photo unavailable", zoneLabels: ["Wheels", "Brakes", "Frame", "Electrical", "Controls", "Lights"],
  },
  fr: {
    back: "Retour aux trottinettes", shop: "Voir les trottinettes", contact: "Contact", crumb: "Trouver mes pièces",
    eyebrow: "INTERPANCO · SERVICE APRÈS-VENTE", title: "Trouvez la bonne pièce.", titleAccent: "Pour votre trajet.",
    intro: "Choisissez votre trottinette, puis indiquez la zone ou la pièce recherchée. Notre équipe vérifiera avec vous la compatibilité et la disponibilité actuelle.",
    chooseModel: "Votre modèle de trottinette", modelHint: "Sélectionnez le modèle exact indiqué sur sa fiche produit.",
    modelCount: "modèles au catalogue Interpanco", finderLabel: "TROUVER MES PIÈCES", notice: "Chaque pièce est confirmée individuellement",
    noticeBody: "Les pièces, leur compatibilité et leur disponibilité ne sont pas encore vérifiées dans le catalogue en ligne. Envoyez-nous une demande : Interpanco vérifiera avant toute commande.",
    selectorTitle: "Quelle pièce voulez-vous remplacer ?", selectorIntro: "Choisissez une zone sur la trottinette ou dans la liste ci-dessous.",
    families: "Parcourir les familles de pièces", partCount: "familles de pièces", allParts: "Toutes les familles", inquiryTitle: "Demander cette pièce",
    inquiryBody: "Nous n’affichons pas de pièces ni de prix non vérifiés. Demandez à Interpanco de confirmer la compatibilité avec votre modèle et la disponibilité actuelle.",
    referenceNotice: "Photos de référence uniquement : compatibilité, stock et prix non confirmés pour ces versions 800W ou 1000W. Interpanco vérifiera le modèle exact et la disponibilité avant toute commande.",
    ask: "Demander à Interpanco", model: "Modèle sélectionné", noModel: "Aucun modèle de trottinette n’est disponible pour le moment.",
    compatibility: "À propos de la compatibilité", compatibilityBody: "Deux modèles peuvent se ressembler sans avoir les mêmes fixations. Indiquez le nom exact et la version de votre trottinette ; notre équipe vérifiera la compatibilité avant tout achat.",
    help: "Vous ne savez pas quelle pièce choisir ?", helpBody: "Décrivez le problème et joignez une photo à votre message. Nous vous aiderons à identifier les points à vérifier.",
    selectModel: "Choisir un modèle", noImage: "Photo produit indisponible", zoneLabels: ["Roues", "Freins", "Châssis", "Électrique", "Commandes", "Éclairage"],
  },
  ar: {
    back: "العودة إلى السكوترات", shop: "تسوّق السكوترات", contact: "تواصل معنا", crumb: "العثور على القطع",
    eyebrow: "إنتر بانكو · خدمة ما بعد البيع", title: "اعثر على القطعة المناسبة.", titleAccent: "لسكوترك.",
    intro: "اختر السكوتر ثم حدّد المنطقة أو القطعة التي تبحث عنها. سيتحقق فريقنا من التوافق والتوفر الحالي معك.",
    chooseModel: "طراز السكوتر", modelHint: "اختر الطراز الدقيق كما يظهر في صفحة المنتج.",
    modelCount: "طرازات في كتالوج إنتر بانكو", finderLabel: "العثور على القطع", notice: "نؤكد كل قطعة على حدة",
    noticeBody: "لم يتم التحقق بعد من القطع أو التوافق أو التوفر في الكتالوج الإلكتروني. أرسل طلباً وسيتحقق فريق إنتر بانكو قبل الطلب.",
    selectorTitle: "أين تحتاج إلى قطعة؟", selectorIntro: "اختر منطقة على السكوتر أو من القائمة أدناه.",
    families: "تصفّح فئات القطع", partCount: "فئة قطع", allParts: "كل الفئات", inquiryTitle: "اسأل عن هذه القطعة",
    inquiryBody: "لا نعرض قطعاً أو أسعاراً غير مؤكدة. اطلب من إنتر بانكو تأكيد ملاءمة القطعة للطراز المختار ومدى توفرها حالياً.",
    referenceNotice: "هذه صور مرجعية فقط؛ لم يتم تأكيد التوافق أو المخزون أو السعر لطرازي 800W و1000W. تواصل مع إنتر بانكو للتحقق من النسخة والتوفر قبل الطلب.",
    ask: "اسأل إنتر بانكو", model: "الطراز المحدد", noModel: "لا تتوفر طرازات سكوتر حالياً.",
    compatibility: "ملاحظة حول التوافق", compatibilityBody: "قد تتشابه الطرازات في الاسم أو الشكل مع اختلاف المثبتات. يرجى تزويدنا بالطراز والنسخة بدقة؛ وسيتحقق فريقنا من التوافق قبل الشراء.",
    help: "غير متأكد من القطعة؟", helpBody: "اشرح المشكلة وأرفق صورة في رسالتك، وسنساعدك في تحديد ما يجب فحصه.",
    selectModel: "اختر طرازاً", noImage: "صورة المنتج غير متاحة", zoneLabels: ["العجلات", "الفرامل", "الهيكل", "الكهرباء", "التحكم", "الإضاءة"],
  },
} as const;

function productPath(slug: string) { return `/trouver-mes-pieces/${encodeURIComponent(slug)}`; }
function contactPath(product: PartsModel, family: Family, locale: Locale) {
  const query = new URLSearchParams({ product: product.slug, part: family[locale], lang: locale });
  return `/contact?${query.toString()}`;
}

export default function PartsFinder() {
  const [, params] = useRoute("/trouver-mes-pieces/:slug");
  const [location, navigate] = useLocation();
  const { locale, direction } = useLocale();
  const text = copy[locale];
  const { products } = useManagedCatalog();
  const availableModels = useMemo(() => partsFinderModels(products), [products]);
  const defaultProduct = availableModels.find(item => /bison-gt-800w|bison.*800/i.test(`${item.slug} ${item.name}`)) ?? availableModels[0];
  const routeSlug = params?.slug;
  const selectedProduct = (routeSlug ? availableModels.find(item => item.slug === routeSlug) : defaultProduct) ?? defaultProduct;
  const unknownModel = Boolean(routeSlug && !availableModels.some(item => item.slug === routeSlug));
  const localizedProduct = selectedProduct;
  const isBisonReference = selectedProduct?.slug === "bison-gt-800w" || selectedProduct?.slug === "bison-gt-1000w";
  const modelPhoto = selectedProduct?.slug === "bison-gt-800w" ? BISON_REFERENCE_PHOTO : selectedProduct?.image;
  const accessories = products.filter(item => /accessor|accessoire|ملحق/i.test(item.category) && !/preview|illustrative/i.test(item.tag ?? ""));
  const [zoneId, setZoneId] = useState("rolling");
  const [familyId, setFamilyId] = useState("wheels");
  const [showAllFamilies, setShowAllFamilies] = useState(true);
  const [referenceFilter, setReferenceFilter] = useState<string | null>(null);
  const activeZone = zones.find(zone => zone.id === zoneId) ?? zones[0]!;
  const visibleFamilies = showAllFamilies ? families : families.filter(family => family.zone === zoneId);
  const activeFamily = visibleFamilies.find(family => family.id === familyId) ?? visibleFamilies[0] ?? families[0]!;
  const referenceParts = BISON_REFERENCE_PARTS.filter(part => !referenceFilter || (referenceFilter.startsWith("zone:") ? families.find(family => family.id === part.family)?.zone === referenceFilter.slice(5) : part.family === referenceFilter));
  const setZone = (id: string) => {
    setZoneId(id);
    setShowAllFamilies(false);
    setReferenceFilter(`zone:${id}`);
    const nextFamily = families.find(family => family.zone === id);
    if (nextFamily) setFamilyId(nextFamily.id);
  };
  const selectModel = (slug: string) => { setReferenceFilter(null); setShowAllFamilies(true); navigate(`${productPath(slug)}?lang=${locale}`); };
  const isFinderRoot = location === "/trouver-mes-pieces";
  const modelCount = availableModels.length;

  if (unknownModel || !selectedProduct || !localizedProduct) return <main className="parts-page parts-page--empty" dir={direction}><Link href="/" className="parts-brand"><PancoLogo variant="dark" /></Link><p>{text.noModel}</p><Link href="/trouver-mes-pieces">{text.back}</Link></main>;

  return (
    <div className="parts-page" dir={direction}>
      <div className="parts-topline">
        <Link href="/"><ArrowLeft size={15} /> {text.back}</Link>
        <span>INTERPANCO / {text.crumb}</span>
        <Link href="/contact">{text.contact}<ArrowRight size={14} /></Link>
      </div>
      <header className="parts-nav">
        <Link href="/" className="parts-brand" aria-label="Interpanco home"><PancoLogo variant="dark" /></Link>
        <nav aria-label="Main navigation">
          <Link href="/#shop">{text.shop}</Link>
          <Link href="/trouver-mes-pieces" aria-current={isFinderRoot ? "page" : undefined}>{text.crumb}</Link>
          <Link href="/contact">{text.contact}</Link>
        </nav>
      </header>

      <main>
        <nav className="parts-breadcrumb" aria-label={locale === "fr" ? "Fil d’Ariane" : locale === "ar" ? "مسار التصفح" : "Breadcrumb"}><Link href="/">{locale === "fr" ? "Accueil" : locale === "ar" ? "الرئيسية" : "Home"}</Link><ChevronRight size={11} /><Link href="/trouver-mes-pieces">{text.crumb}</Link><ChevronRight size={11} /><span>{selectedProduct.name}</span></nav>
        <section className="parts-hero">
          <span className="parts-hero__watermark" aria-hidden="true">{isBisonReference ? "BISON" : selectedProduct.name}</span>
          <div className="parts-hero__copy">
            <p className="parts-kicker"><span />{text.eyebrow}</p>
            <p className="parts-hero__subtitle">{locale === "fr" ? "Pièces détachées" : locale === "ar" ? "قطع الغيار" : "Spare parts"}</p>
            <h1>{selectedProduct.name}</h1>
            <p className="parts-hero__intro">{text.intro}</p>
            <a href="#parts-zone-title" className="parts-hero__action">{text.crumb}<ArrowRight size={17} /></a>
            <div className="parts-model-control">
              <label htmlFor="parts-model">{text.chooseModel}</label>
              <select id="parts-model" value={selectedProduct.slug} onChange={event => selectModel(event.target.value)}>
                {availableModels.map(model => <option value={model.slug} key={model.slug}>{model.name}</option>)}
              </select>
              <small>{text.modelHint}</small>
            </div>
            <div className="parts-proof-row">
              <span><b>{String(modelCount).padStart(2, "0")}</b><small>{text.modelCount}</small></span>
              <span className="parts-proof-row__divider" />
              <span><b>{String(zones.length).padStart(2, "0")}</b><small>{locale === "fr" ? "zones de recherche" : locale === "ar" ? "مناطق للبحث" : "search areas"}</small></span>
            </div>
          </div>
          <div className="parts-hero__visual">
            <div className="parts-hero__orbit" aria-hidden="true" />
            <div className="parts-hero__model-label"><span>{text.finderLabel}</span><b>{localizedProduct.name}</b></div>
            {modelPhoto ? <img className="parts-hero__scooter" src={modelPhoto} alt={localizedProduct.name} fetchPriority="high" /> : <div className="parts-hero__no-image">{text.noImage}</div>}
            <div className="parts-hero__stat parts-hero__stat--families"><b>12</b><small>{text.partCount}</small></div>
            <div className="parts-hero__stat parts-hero__stat--zones"><b>06</b><small>{locale === "fr" ? "zones de recherche" : locale === "ar" ? "مناطق البحث" : "search zones"}</small></div>
            {isBisonReference && <div className="parts-hero__stat parts-hero__stat--reference"><b>30</b><small>{locale === "fr" ? "repères visuels" : locale === "ar" ? "مرجعاً بصرياً" : "visual references"}</small></div>}
          </div>
        </section>

        <section className="parts-selector" aria-labelledby="parts-zone-title">
          <div className="parts-section-heading">
            <div><p className="parts-kicker">01 / {text.finderLabel}</p><h2 id="parts-zone-title">{text.selectorTitle}</h2><p>{text.selectorIntro}</p></div>
            <span className="parts-index">{String(zones.findIndex(zone => zone.id === zoneId) + 1).padStart(2, "0")} <i>/ 06</i></span>
          </div>
          <div className="parts-zone-layout">
            <div className="parts-scooter-map" aria-label={text.selectorTitle}>
              <div className="parts-map-circle" />
              <img src={modelPhoto} alt="" />
              {zones.map((zone, index) => {
                const ZoneIcon = zone.icon;
                return <button key={zone.id} type="button" className={`parts-hotspot parts-hotspot--${index + 1}${zoneId === zone.id ? " is-active" : ""}`} aria-label={zone[locale]} aria-pressed={zoneId === zone.id} onClick={() => setZone(zone.id)}><span><ZoneIcon size={17} /></span><small>{text.zoneLabels[index]}</small></button>;
              })}
              <div className="parts-map-caption">{localizedProduct.name} <span>·</span> {activeZone[locale]}</div>
            </div>
            <div className="parts-zone-list" role="group" aria-label={text.selectorTitle}>
              {zones.map((zone, index) => {
                const ZoneIcon = zone.icon;
                return <button key={zone.id} type="button" aria-pressed={zoneId === zone.id} className={zoneId === zone.id ? "is-active" : ""} onClick={() => setZone(zone.id)}><span className="parts-zone-number">0{index + 1}</span><ZoneIcon size={19} /><span>{zone[locale]}</span><ChevronRight size={15} /></button>;
              })}
            </div>
          </div>
        </section>

        <section className="parts-families" aria-labelledby="parts-families-title">
          <div className="parts-section-heading parts-section-heading--families">
            <div><p className="parts-kicker">02 / {text.families}</p><h2 id="parts-families-title">{text.families}</h2></div>
            <button className="parts-count" type="button" aria-pressed={showAllFamilies && !referenceFilter} onClick={() => { setShowAllFamilies(true); setReferenceFilter(null); }}>{text.allParts} · {families.length}</button>
          </div>
          <div className="parts-family-grid">
            {visibleFamilies.map((family, index) => {
              const FamilyIcon = family.icon;
              return <button key={family.id} type="button" onClick={() => { setFamilyId(family.id); setZoneId(family.zone); setReferenceFilter(family.id); }} aria-pressed={activeFamily.id === family.id} className={`parts-family-card${activeFamily.id === family.id ? " is-active" : ""}`}>
                <span className="parts-family-card__number">{isBisonReference ? BISON_REFERENCE_PARTS.filter(part => part.family === family.id).length : String(index + 1).padStart(2, "0")}</span><FamilyIcon size={24} strokeWidth={1.5} /><b>{family[locale]}</b><span className="parts-family-card__arrow"><ArrowRight size={15} /></span>
              </button>;
            })}
          </div>
          <div className="parts-inquiry" aria-live="polite">
            <div className="parts-inquiry__icon"><PackageSearch size={25} /></div>
            <div className="parts-inquiry__copy"><p className="parts-kicker">{text.inquiryTitle}</p><h3>{activeFamily[locale]} <span>· {localizedProduct.name}</span></h3><p>{text.inquiryBody}</p></div>
            <Link href={contactPath(selectedProduct, activeFamily, locale)}>{text.ask}<ArrowRight size={16} /></Link>
          </div>
        </section>

        {isBisonReference && (
          <section className="parts-reference" aria-labelledby="parts-reference-title">
            <div className="parts-reference__heading">
              <div><p className="parts-kicker">BISON / {locale === "fr" ? "CATALOGUE VISUEL" : locale === "ar" ? "كتالوج بصري" : "VISUAL CATALOGUE"}</p><h2 id="parts-reference-title">{locale === "fr" ? "Les pièces de votre Bison" : locale === "ar" ? "قطع سكوتر Bison" : "Parts for your Bison"}</h2></div>
              <button type="button" onClick={() => { setReferenceFilter(null); setShowAllFamilies(true); }}>{locale === "fr" ? "Voir les 30 références" : locale === "ar" ? "عرض 30 مرجعاً" : "View all 30 references"}<ArrowRight size={16} /></button>
            </div>
            <p className="parts-reference__notice"><ShieldCheck size={16} />{text.referenceNotice}</p>
            <div className="parts-reference__toolbar"><span>{referenceParts.length} {locale === "fr" ? "références affichées" : locale === "ar" ? "مراجع معروضة" : "references shown"}</span>{referenceFilter && <button type="button" onClick={() => setReferenceFilter(null)}>{locale === "fr" ? "Effacer le filtre" : locale === "ar" ? "مسح الفلتر" : "Clear filter"}</button>}</div>
            <div className="parts-reference__grid">
              {referenceParts.map(part => {
                const family = families.find(item => item.id === part.family)!;
                const query = new URLSearchParams({ product: selectedProduct.slug, part: part.name.split(" — ")[0]!, lang: locale });
                return <article key={part.id} className="parts-reference-card">
                  <Link href={`/contact?${query.toString()}`}><div className="parts-reference-card__image"><img src={part.image} alt={part.name} loading="lazy" decoding="async" /></div><div className="parts-reference-card__body"><span>{family[locale]}</span><h3>{part.name}</h3><p>{locale === "fr" ? "Référence à confirmer" : locale === "ar" ? "مرجع يحتاج للتأكيد" : "Reference to confirm"}</p><b>{locale === "fr" ? "Demander cette pièce" : locale === "ar" ? "اسأل عن هذه القطعة" : "Ask about this part"}<ArrowRight size={15} /></b></div></Link>
                </article>;
              })}
            </div>
          </section>
        )}

        <section className="parts-accessories" aria-labelledby="parts-accessories-title">
          <details><summary><span><small>{locale === "fr" ? "À DÉCOUVRIR" : locale === "ar" ? "اكتشف" : "EXPLORE"}</small><h2 id="parts-accessories-title">{locale === "fr" ? "Accessoires du catalogue Interpanco" : locale === "ar" ? "ملحقات كتالوج إنتر بانكو" : "Accessories in the Interpanco catalogue"}</h2></span><ChevronRight size={22} /></summary>
            <p>{locale === "fr" ? "Uniquement les accessoires déjà publiés dans notre boutique. Vérifiez leur usage et leur compatibilité avec l’équipe Interpanco." : locale === "ar" ? "فقط الملحقات المنشورة بالفعل في متجرنا. تحقق من التوافق والاستخدام مع فريق إنتر بانكو." : "Only accessories already published in our store. Confirm their intended use and fit with the Interpanco team."}</p>
            {accessories.length ? <div className="parts-accessories__grid">{accessories.map(item => <Link key={item.slug} href={`/products/${encodeURIComponent(item.slug)}?lang=${locale}`}><img src={item.image} alt={item.name} loading="lazy" /><b>{item.name}</b><span>{text.shop}<ArrowRight size={15} /></span></Link>)}</div> : <Link className="parts-accessories__empty" href="/contact">{text.ask}<ArrowRight size={15} /></Link>}
          </details>
        </section>

        <section className="parts-guide" aria-labelledby="parts-guide-title">
          <p className="parts-kicker">DIAGNOSTIC → PIÈCE → MONTAGE</p>
          <h2 id="parts-guide-title">{locale === "fr" ? `Reconnaître sa ${selectedProduct.name}, et demander la bonne pièce` : locale === "ar" ? `حدد طراز ${selectedProduct.name} واطلب القطعة المناسبة` : `Identify your ${selectedProduct.name}, and ask for the right part`}</h2>
          <div className="parts-guide__columns">
            <article><h3>{locale === "fr" ? "Le modèle exact, pas seulement le nom" : locale === "ar" ? "الطراز الدقيق، وليس الاسم فقط" : "The exact model, not just the name"}</h3><p>{text.compatibilityBody}</p><h3>{locale === "fr" ? "Les cotes qui décident, pièce par pièce" : locale === "ar" ? "القياسات التي تحدد القطعة" : "Measurements decide which part fits"}</h3><p>{locale === "fr" ? "Photographiez la pièce déposée, ses fixations et la dimension inscrite sur le pneu. Pour les freins, montrez le disque et l’étrier. Pour la direction ou le pliage, comparez l’axe, l’entraxe et le côté gauche ou droit avant de choisir." : locale === "ar" ? "صوّر القطعة ونقاط تثبيتها والقياس المكتوب على الإطار. أظهر قرص الفرامل والكاليبر، وقارن محاور التوجيه والطي قبل اختيار البديل." : "Photograph the part, its mounting points and the tire size printed on the sidewall. Show the brake disc and caliper; compare steering and folding pivots and mounting distances before choosing a replacement."}</p></article>
            <article><h3>{locale === "fr" ? "Les repères électriques" : locale === "ar" ? "مراجع النظام الكهربائي" : "Electrical reference points"}</h3><p>{locale === "fr" ? "Relevez la tension indiquée sur la batterie et le chargeur. Photographiez l’étiquette du contrôleur et les prises en bout de câble, avec le nombre de broches et leur forme. Les versions Bison 800W et 1000W ne doivent pas être confondues." : locale === "ar" ? "تحقق من الجهد المكتوب على البطارية والشاحن، وصوّر ملصق وحدة التحكم وشكل الموصلات وعدد أطرافها. لا تخلط بين إصداري Bison 800W و1000W." : "Read the voltage on the battery and charger, and photograph the controller label, connector shapes and pin counts. Do not treat Bison 800W and 1000W versions as interchangeable."}</p><h3>{locale === "fr" ? "Avant le montage" : locale === "ar" ? "قبل التركيب" : "Before fitting"}</h3><p>{locale === "fr" ? "Coupez l’alimentation et confiez les opérations électriques ou de freinage à un réparateur qualifié. Faites confirmer la référence et les instructions du fabricant avant toute réparation." : locale === "ar" ? "افصل الطاقة واترك أعمال البطارية والفرامل لفني مؤهل. أكد المرجع وتعليمات الشركة المصنعة قبل أي إصلاح." : "Switch off power and have electrical or brake work performed by a qualified repairer. Confirm the reference and manufacturer instructions before any repair."}</p></article>
          </div>
          <h3 className="parts-guide__faq-title">{locale === "fr" ? "Questions fréquentes" : locale === "ar" ? "الأسئلة الشائعة" : "Frequently asked questions"}</h3>
          <details><summary>{locale === "fr" ? "Comment être sûr de choisir la bonne pièce ?" : locale === "ar" ? "كيف أتأكد من اختيار القطعة المناسبة؟" : "How do I choose the right part?"}</summary><p>{text.compatibilityBody}</p></details>
          <details><summary>{locale === "fr" ? "Les pièces 800W et 1000W sont-elles identiques ?" : locale === "ar" ? "هل قطع 800W و1000W متطابقة؟" : "Are 800W and 1000W parts the same?"}</summary><p>{locale === "fr" ? "Pas automatiquement. Le nom et l’apparence ne suffisent pas : notre équipe vérifie la version, les dimensions et les connecteurs avec vous." : locale === "ar" ? "ليس بالضرورة. نتحقق من الإصدار والقياسات والموصلات معك." : "Not automatically. Our team checks the version, measurements and connectors with you."}</p></details>
          <details><summary>{locale === "fr" ? "Les pièces affichées sont-elles en stock ?" : locale === "ar" ? "هل القطع المعروضة متوفرة؟" : "Are the pictured parts in stock?"}</summary><p>{text.noticeBody}</p></details>
          <details><summary>{text.help}</summary><p>{text.helpBody}</p><a href={WHATSAPP_CONTACT_URL} target="_blank" rel="noopener noreferrer">WhatsApp<ArrowRight size={15} /></a></details>
        </section>

        <section className="parts-assurance">
          <article><span>03 /</span><div><h3>{text.compatibility}</h3><p>{text.compatibilityBody}</p></div></article>
          <article><span>04 /</span><div><h3>{text.help}</h3><p>{text.helpBody}</p><a href={WHATSAPP_CONTACT_URL} target="_blank" rel="noopener noreferrer">WhatsApp<ArrowRight size={15} /></a></div></article>
        </section>
      </main>
      <footer className="parts-footer"><Link href="/"><PancoLogo variant="light" /></Link><span>© {new Date().getFullYear()} Interpanco</span><Link href="/#shop">{text.shop}<ArrowRight size={14} /></Link></footer>
    </div>
  );
}
