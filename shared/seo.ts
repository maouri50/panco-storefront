import type { Product } from "../client/src/lib/catalog";
import { numericCatalogPrice } from "../client/src/lib/storefrontCatalog";
import { isOrderablePrice } from "./orderMoney";
import { partsFinderModels } from "./partsFinderModels";
import { isWheelchairProduct } from "./wheelchairCatalog";

// Explicit production identity: never use a preview host or a client-supplied Host header.
export const SITE_NAME = "Interpanco";
export const SITE_ORIGIN = "https://www.interpanco.com";
export type SeoLocale = "en" | "fr" | "ar";
export const SEO_LOCALES: SeoLocale[] = ["en", "fr", "ar"];
export type HeadMeta = {
  title: string;
  description: string;
  canonicalPath?: string;
  locale: SeoLocale;
  ogImage?: string;
  ogImageAlt?: string;
  noindex?: boolean;
  notFound?: boolean;
  structuredData?: Record<string, unknown>[];
};

export const seoCopy = {
  en: {
    title: "Electric scooters in Morocco | Interpanco",
    description: "Explore electric scooters (trottinettes électriques) at Interpanco in Morocco. Compare model photos and prices in DH, with Cash on Delivery requests.",
    contact: "Contact Interpanco | Scooter prices & model information",
    contactDescription: "Contact Interpanco in Morocco about electric scooter prices, specifications, availability and Cash on Delivery requests.",
    parts: "Find spare parts for your electric scooter | Interpanco",
    partsDescription: "Choose your scooter and ask Interpanco to confirm replacement-part compatibility and current availability before ordering.",
    selector: "Choose your scooter model | Interpanco",
    selectorDescription: "Search the electric scooters currently listed at Interpanco by brand or model, then continue to the relevant parts guide.",
    wheelchairs: "J&J Mobility electric wheelchairs in Morocco | Interpanco",
    wheelchairsDescription: "Browse J&J Mobility powered wheelchairs at Interpanco in Morocco. Compare individual product photos, model specifications and retail prices in DH.",
    heading: "Electric scooters and electric mobility in Morocco",
    intro: "Explore electric scooters — trottinettes électriques — for your everyday journeys. Compare the models, product photos and prices in Moroccan dirhams (DH) in the Interpanco catalog.",
    orderHeading: "How can I order a scooter?",
    orderBody: "Open a product page to review its photos and details. For a model with a listed price, send a Cash on Delivery request. Interpanco will confirm availability, delivery to your city and delivery costs before dispatch. For a model without a confirmed price, contact our team first.",
    bikeHeading: "Looking for an electric bike?",
    bikeBody: "Electric bikes (vélos électriques or e-bikes) and electric scooters are different types of mobility. Our current catalog focuses on scooters. Contact Interpanco to ask about electric bikes and confirm whether a suitable model is available.",
    safetyHeading: "What should I check before choosing?",
    safetyBody: "Ask for the model’s confirmed battery, motor and equipment details. Follow the manufacturer’s manual, wear a helmet and check local riding rules.",
    notFound: "Page not found | Interpanco",
  },
  fr: {
    title: "Trottinettes électriques au Maroc | Interpanco",
    description: "Découvrez les trottinettes électriques Interpanco au Maroc. Comparez les photos, modèles et prix en DH, et envoyez une demande avec paiement à la livraison.",
    contact: "Contact Interpanco | Prix et modèles de trottinettes",
    contactDescription: "Contactez Interpanco au Maroc pour connaître les prix, les caractéristiques et la disponibilité des trottinettes électriques et les modalités de livraison.",
    parts: "Trouver mes pièces pour trottinette | Interpanco",
    partsDescription: "Choisissez votre trottinette et demandez à Interpanco de confirmer la compatibilité et la disponibilité des pièces avant toute commande.",
    selector: "Choisir ma trottinette | Interpanco",
    selectorDescription: "Recherchez par marque ou modèle parmi les trottinettes publiées dans la boutique Interpanco et ouvrez le guide correspondant.",
    wheelchairs: "Fauteuils roulants électriques J&J Mobility au Maroc | Interpanco",
    wheelchairsDescription: "Découvrez les fauteuils roulants électriques J&J Mobility chez Interpanco au Maroc. Comparez les photos individuelles, les caractéristiques et les prix publics en DH.",
    heading: "Trottinettes électriques et mobilité électrique au Maroc",
    intro: "Découvrez nos trottinettes électriques pour vos trajets quotidiens. Comparez les modèles, leurs photos et leurs prix en dirhams marocains (DH) dans le catalogue Interpanco.",
    orderHeading: "Comment commander une trottinette ?",
    orderBody: "Ouvrez la fiche du produit pour consulter ses photos et ses détails. Pour un modèle avec un prix affiché, envoyez une demande avec paiement à la livraison. Interpanco confirme la disponibilité, la livraison dans votre ville et ses frais avant l’expédition. Si le prix n’est pas confirmé, contactez notre équipe.",
    bikeHeading: "Vous cherchez un vélo électrique ?",
    bikeBody: "Les vélos électriques (e-bikes) et les trottinettes électriques sont deux types de mobilité différents. Notre catalogue actuel est consacré aux trottinettes. Contactez Interpanco pour vous renseigner sur les vélos électriques et vérifier si un modèle adapté est disponible.",
    safetyHeading: "Que vérifier avant de choisir ?",
    safetyBody: "Demandez les caractéristiques confirmées de la batterie, du moteur et des équipements. Suivez le manuel du fabricant, portez un casque et vérifiez les règles locales de circulation.",
    notFound: "Page introuvable | Interpanco",
  },
  ar: {
    title: "سكوترات كهربائية في المغرب | Interpanco",
    description: "اكتشف السكوترات الكهربائية لدى إنتر بانكو في المغرب. قارن صور الطرازات وأسعارها بالدرهم وأرسل طلباً للدفع عند الاستلام.",
    contact: "تواصل مع إنتر بانكو | أسعار السكوترات ومعلومات الطرازات",
    contactDescription: "تواصل مع إنتر بانكو في المغرب للاستفسار عن أسعار السكوترات الكهربائية ومواصفاتها وتوفرها والتوصيل والدفع عند الاستلام.",
    parts: "قطع غيار السكوترات الكهربائية | Interpanco",
    partsDescription: "اختر سكوترك واطلب من إنتر بانكو تأكيد توافق القطعة وتوفرها قبل الطلب.",
    selector: "اختر طراز سكوترك | إنتر بانكو",
    selectorDescription: "ابحث حسب الماركة أو الطراز بين السكوترات المنشورة في متجر إنتر بانكو وانتقل إلى دليل قطع الغيار المناسب.",
    wheelchairs: "كراسي J&J Mobility المتحركة الكهربائية في المغرب | Interpanco",
    wheelchairsDescription: "تصفّح الكراسي المتحركة الكهربائية من J&J Mobility لدى إنتر بانكو في المغرب، وقارن صور المنتجات ومواصفاتها وأسعار البيع بالدرهم.",
    heading: "السكوترات والتنقل الكهربائي في المغرب",
    intro: "اكتشف السكوترات الكهربائية لمشاويرك اليومية. قارن الطرازات وصورها وأسعارها بالدرهم المغربي في كتالوج إنتر بانكو.",
    orderHeading: "كيف أطلب سكوتر؟",
    orderBody: "افتح صفحة المنتج للاطلاع على الصور والتفاصيل. للطراز ذي السعر المحدد، أرسل طلباً للدفع عند الاستلام. يؤكد إنتر بانكو التوفر والتوصيل إلى مدينتك وتكلفته قبل الشحن. للطراز من دون سعر مؤكد، تواصل مع فريقنا أولاً.",
    bikeHeading: "هل تبحث عن دراجة كهربائية؟",
    bikeBody: "الدراجات الكهربائية والسكوترات نوعان مختلفان من التنقل. كتالوجنا الحالي يركز على السكوترات. تواصل مع إنتر بانكو للاستفسار عن الدراجات الكهربائية والتحقق من توفر طراز مناسب.",
    safetyHeading: "ماذا أتحقق منه قبل الاختيار؟",
    safetyBody: "اطلب تفاصيل البطارية والمحرك والتجهيزات المؤكدة. اتبع دليل الشركة المصنّعة وارتدِ خوذة وتحقق من قواعد القيادة المحلية.",
    notFound: "الصفحة غير موجودة | Interpanco",
  },
} as const;

export function textSummary(value: string, max = 180): string {
  const clean = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return Array.from(clean).length > max ? Array.from(clean).slice(0, max - 1).join("") + "…" : clean;
}

export function localeFromUrl(url: string): SeoLocale {
  const value = new URL(url, SITE_ORIGIN).searchParams.get("lang");
  return value === "fr" || value === "ar" ? value : "en";
}

export function localizedPath(path: string, locale: SeoLocale): string {
  return path + (locale === "en" ? "" : `?lang=${locale}`);
}

export function absoluteSeoImage(image?: string): string | undefined {
  if (!image) return undefined;
  try {
    const url = new URL(image, SITE_ORIGIN);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : undefined;
  } catch { return undefined; }
}

export function decodedPath(url: string): string {
  let path = url.split("?")[0];
  try { path = decodeURI(path); } catch { /* Match wouter's fail-safe decodeURI. */ }
  return path.replace(/\/+$/, "") || "/";
}

export function isIllustrativeProduct(product: Product): boolean {
  return /preview\s+model|illustrative|mod[eè]le\s+(?:de\s+)?d[eé]monstration/i.test(product.tag || "");
}

export function buildPageSeo(url: string, locale: SeoLocale, products: Product[] = [], managed = false): HeadMeta {
  const path = decodedPath(url);
  const copy = seoCopy[locale];
  const base: HeadMeta = { title: copy.title, description: copy.description, locale };
  if (path === "/") {
    return { ...base, canonicalPath: localizedPath("/", locale), structuredData: [
      { "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: SITE_NAME, url: SITE_ORIGIN },
      { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_ORIGIN}/#website`, name: SITE_NAME, url: SITE_ORIGIN, inLanguage: locale },
    ] };
  }
  if (path.toLowerCase() === "/contact") return { ...base, title: copy.contact, description: copy.contactDescription, canonicalPath: localizedPath("/contact", locale) };
  if (path.toLowerCase() === "/privacy") return { ...base,
    title: locale === "fr" ? "Confidentialité et statistiques de visite | Interpanco" : locale === "ar" ? "الخصوصية وإحصاءات الزيارات | Interpanco" : "Privacy & visitor analytics choices | Interpanco",
    description: locale === "fr" ? "Découvrez les statistiques internes Interpanco, les IP masquées, les villes approximatives et vos choix de confidentialité." : locale === "ar" ? "تعرّف على إحصاءات إنتر بانكو الداخلية وعناوين IP المخفية والمدن التقريبية وخيارات الخصوصية." : "Learn about Interpanco first-party visit statistics, masked IPs, approximate cities, retention and your privacy choices.",
    canonicalPath: localizedPath("/privacy", locale),
  };
  if (path.toLowerCase() === "/wheelchairs") return { ...base, title: copy.wheelchairs, description: copy.wheelchairsDescription, canonicalPath: localizedPath("/wheelchairs", locale) };
  if (path.toLowerCase() === "/trouver-mes-pieces") return { ...base, title: copy.parts, description: copy.partsDescription, canonicalPath: localizedPath("/trouver-mes-pieces", locale) };
  if (path.toLowerCase() === "/ma-trottinette") return { ...base, title: copy.selector, description: copy.selectorDescription, canonicalPath: localizedPath("/ma-trottinette", locale) };
  const partsMatch = path.match(/^\/trouver-mes-pieces\/([^/]+)$/i);
  if (partsMatch) {
    const product = partsFinderModels(products).find(item => item.slug === partsMatch[1]);
    if (!product) return { ...base, title: copy.notFound, notFound: true, noindex: true };
    const basePath = `/trouver-mes-pieces/${encodeURIComponent(product.slug)}`;
    const title = locale === "fr" ? `Pièces détachées ${product.name} | Interpanco` : locale === "ar" ? `قطع غيار ${product.name} | Interpanco` : `${product.name} spare parts | Interpanco`;
    const description = locale === "fr" ? `Demandez à Interpanco de vérifier la compatibilité et la disponibilité des pièces détachées pour ${product.name}.` : locale === "ar" ? `اطلب من إنتر بانكو التحقق من توافق قطع الغيار وتوفرها لطراز ${product.name}.` : `Ask Interpanco to check replacement-part compatibility and availability for ${product.name}.`;
    return { ...base, title, description, canonicalPath: localizedPath(basePath, locale), ogImage: absoluteSeoImage(product.image), ogImageAlt: product.name };
  }
  if (path.toLowerCase() === "/admin") return { ...base, title: "Private product management | Interpanco", noindex: true };
  const match = path.match(/^\/products\/([^/]+)$/i);
  if (match) {
    const product = products.find(item => item.slug === match[1]);
    if (!product) return { ...base, title: copy.notFound, notFound: true, noindex: true };
    const canonicalPath = localizedPath(`/products/${encodeURIComponent(product.slug)}`, locale);
    const url = SITE_ORIGIN + canonicalPath;
    const images = Array.from(new Set([product.image, ...product.gallery].map(absoluteSeoImage).filter((value): value is string => Boolean(value))));
    const wheelchair = isWheelchairProduct(product);
    const titleCategory = wheelchair
      ? locale === "fr" ? "Fauteuil roulant électrique" : locale === "ar" ? "كرسي متحرك كهربائي" : "Electric wheelchair"
      : locale === "fr" ? "Trottinette électrique" : locale === "ar" ? "سكوتر كهربائي" : "Electric scooter";
    const description = textSummary(`${product.name} — ${product.price}. ${product.description}`);
    const structuredData: Record<string, unknown>[] = [];
    // Starter models/photos/prices are explicitly illustrative, not merchant offers.
    const isRealProduct = managed && !isIllustrativeProduct(product);
    if (isRealProduct) {
      const data: Record<string, unknown> = { "@context": "https://schema.org", "@type": "Product", "@id": `${url}#product`, name: product.name, description: textSummary(product.description, 1000), image: images, category: product.category, url };
      // Never interpret unconfirmed/zero/USD prices as a MAD offer. No invented stock, reviews, guarantees or returns.
      const amount = numericCatalogPrice(product.price);
      if (isOrderablePrice(product.price) && /(?:MAD|DH|د\.م\.)/i.test(product.price) && !product.price.includes("$") && amount !== null && amount > 0) {
        data.offers = { "@type": "Offer", url, priceCurrency: "MAD", price: amount.toFixed(2), seller: { "@id": `${SITE_ORIGIN}/#organization`, "@type": "Organization", name: SITE_NAME } };
      }
      structuredData.push(data, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: seoCopy[locale].heading, item: SITE_ORIGIN + localizedPath("/", locale) },
        { "@type": "ListItem", position: 2, name: product.name, item: url },
      ] });
    }
    return { ...base, title: `${product.name} – ${titleCategory} | Interpanco`, description, canonicalPath, ogImage: images[0], ogImageAlt: product.name, noindex: !isRealProduct, structuredData };
  }
  return { ...base, title: copy.notFound, notFound: true, noindex: true };
}
