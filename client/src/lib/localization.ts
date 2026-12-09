import type { Locale } from "@/contexts/LocaleContext";
import type { Product } from "@/lib/catalog";
import { scooterProducts } from "@shared/scooterCatalog";
import { isWheelchairProduct, WHEELCHAIR_CATEGORY_AR, WHEELCHAIR_CATEGORY_FR } from "@shared/wheelchairCatalog";

type ProductCopy = Pick<Product, "name" | "category" | "description" | "highlights"> & {
  colors: Record<string, string>;
  tag?: string;
};

const scooterSlugs = {
  urban: "panco-urban",
  cityPro: "panco-city-pro",
  foldX: "panco-fold-x",
  cargo: "panco-cargo",
} as const;

const arabicProducts: Record<string, ProductCopy> = {
  [scooterSlugs.urban]: {
    name: "Interpanco Urban", category: "سكوتر كهربائي حضري", tag: "نموذج للمعاينة",
    description: "فكرة سكوتر كهربائي حضري للمشاوير اليومية. الصورة والسعر الأولي توضيحيان وليسا مواصفات مؤكدة لمنتج فعلي. يرجى تأكيد الطراز والتجهيزات والتوفر مع فريق إنتر بانكو قبل الطلب.",
    highlights: ["مناسب للمشاوير اليومية في المدينة", "تصميم عملي للتنقل الحضري", "تفاصيل قيادة واضحة وسهلة الاستخدام", "يرجى مراجعة مواصفات النسخة المعروضة قبل الشراء"],
    colors: { Black: "أسود", Graphite: "رمادي غرافيتي", Sand: "رملي", Blue: "أزرق", Silver: "فضي", Olive: "زيتي" },
  },
  [scooterSlugs.cityPro]: {
    name: "Interpanco City Pro", category: "سكوتر كهربائي للتنقل اليومي", tag: "نموذج للمعاينة",
    description: "فكرة سكوتر كهربائي للرحلات اليومية. الصورة والسعر الأولي توضيحيان ولا يؤكدان منتجاً أو تجهيزات فعلية. يرجى تأكيد المواصفات والتوفر مع فريق إنتر بانكو قبل الطلب.",
    highlights: ["مصمم للرحلات اليومية داخل المدينة", "تصميم عملي للتنقل المعتاد", "تعرّف على التجهيزات حسب النسخة المعروضة", "يرجى مراجعة مواصفات النسخة المعروضة قبل الشراء"],
    colors: { Black: "أسود", Graphite: "رمادي غرافيتي", Sand: "رملي", Blue: "أزرق", Silver: "فضي", Olive: "زيتي" },
  },
  [scooterSlugs.foldX]: {
    name: "Interpanco Fold X", category: "سكوتر كهربائي قابل للطي", tag: "نموذج للمعاينة",
    description: "فكرة سكوتر كهربائي قابل للطي للمشاوير التي تتطلب تخزيناً عملياً. الصورة والسعر الأولي توضيحيان ولا يؤكدان منتجاً أو مواصفات فعلية. يرجى تأكيد التفاصيل والتوفر مع فريق إنتر بانكو قبل الطلب.",
    highlights: ["تصميم قابل للطي", "يساعد على تخزين السكوتر عند عدم الاستخدام", "ملائم لإضافته إلى روتين التنقل اليومي", "يرجى مراجعة مواصفات النسخة المعروضة قبل الشراء"],
    colors: { Black: "أسود", Graphite: "رمادي غرافيتي", Sand: "رملي", Blue: "أزرق", Silver: "فضي", Olive: "زيتي" },
  },
  [scooterSlugs.cargo]: {
    name: "Interpanco Cargo", category: "سكوتر كهربائي متعدد الاستخدامات", tag: "نموذج للمعاينة",
    description: "فكرة سكوتر كهربائي للاستخدامات المتنوعة. الصورة والسعر الأولي توضيحيان ولا يؤكدان منتجاً أو قدرة حمولة فعلية. يرجى تأكيد التجهيزات والحدود والتوفر مع فريق إنتر بانكو قبل الطلب.",
    highlights: ["تصميم عملي للاستخدام اليومي", "توجه متعدد الاستخدامات داخل المدينة", "تحقق من التجهيزات المضمنة في النسخة المعروضة", "يرجى مراجعة مواصفات النسخة المعروضة قبل الشراء"],
    colors: { Black: "أسود", Graphite: "رمادي غرافيتي", Sand: "رملي", Blue: "أزرق", Silver: "فضي", Olive: "زيتي" },
  },
};

const frenchProducts: Record<string, ProductCopy> = {
  [scooterSlugs.urban]: {
    name: "Interpanco Urban", category: "Trottinette électrique urbaine", tag: "Modèle de prévisualisation",
    description: "Un concept de trottinette électrique urbaine pour les trajets quotidiens. La photo et le prix de départ sont illustratifs et ne confirment pas un produit réel. Veuillez confirmer le modèle, les équipements et la disponibilité avec l’équipe Interpanco avant de commander.",
    highlights: ["Adaptée aux déplacements quotidiens en ville", "Conception pratique pour la mobilité urbaine", "Commandes pensées pour une utilisation claire", "Consultez les caractéristiques de la version proposée avant l’achat"],
    colors: { Black: "Noir", Graphite: "Gris graphite", Sand: "Sable", Blue: "Bleu", Silver: "Argent", Olive: "Olive" },
  },
  [scooterSlugs.cityPro]: {
    name: "Interpanco City Pro", category: "Trottinette électrique pour les trajets quotidiens", tag: "Modèle de prévisualisation",
    description: "Un concept de trottinette électrique pour les déplacements quotidiens. La photo et le prix de départ sont illustratifs et ne confirment ni un produit réel ni ses équipements. Veuillez confirmer les détails et la disponibilité avec l’équipe Interpanco avant de commander.",
    highlights: ["Conçue pour les trajets quotidiens en ville", "Format pratique pour les déplacements réguliers", "Équipements à vérifier selon la version proposée", "Consultez les caractéristiques de la version proposée avant l’achat"],
    colors: { Black: "Noir", Graphite: "Gris graphite", Sand: "Sable", Blue: "Bleu", Silver: "Argent", Olive: "Olive" },
  },
  [scooterSlugs.foldX]: {
    name: "Interpanco Fold X", category: "Trottinette électrique pliable", tag: "Modèle de prévisualisation",
    description: "Un concept de trottinette électrique pliable pour les trajets qui nécessitent un rangement pratique. La photo et le prix de départ sont illustratifs et ne confirment pas un produit réel. Veuillez confirmer les détails et la disponibilité avec l’équipe Interpanco avant de commander.",
    highlights: ["Conception pliable", "Facilite le rangement lorsqu’elle n’est pas utilisée", "S’intègre aux déplacements quotidiens", "Consultez les caractéristiques de la version proposée avant l’achat"],
    colors: { Black: "Noir", Graphite: "Gris graphite", Sand: "Sable", Blue: "Bleu", Silver: "Argent", Olive: "Olive" },
  },
  [scooterSlugs.cargo]: {
    name: "Interpanco Cargo", category: "Trottinette électrique utilitaire", tag: "Modèle de prévisualisation",
    description: "Un concept de trottinette électrique utilitaire. La photo et le prix de départ sont illustratifs et ne confirment ni un produit réel ni une capacité de charge. Veuillez confirmer les équipements, limites et disponibilités avec l’équipe Interpanco avant de commander.",
    highlights: ["Conception pratique pour un usage quotidien", "Pensée pour différents besoins de déplacement en ville", "Vérifiez les équipements inclus dans la version proposée", "Consultez les caractéristiques de la version proposée avant l’achat"],
    colors: { Black: "Noir", Graphite: "Gris graphite", Sand: "Sable", Blue: "Bleu", Silver: "Argent", Olive: "Olive" },
  },
};

export function localizeProduct(product: Product, locale: Locale): Product {
  if (isWheelchairProduct(product) && locale !== "en") {
    const arabic = locale === "ar";
    const replace = (value: string) => {
      const pairs = arabic ? [
        [/^Dual motors: /, "محركان: "], [/^Lithium battery: /, "بطارية ليثيوم: "], [/^Lead-acid battery: /, "بطارية رصاص-حمض: "],
        [/^Battery capacity: /, "سعة البطارية: "], [/^Carbon-steel frame$/, "هيكل من الفولاذ الكربوني"], [/^Aluminium frame$/, "هيكل من الألومنيوم"],
        [/^Aluminium hubs$/, "محاور من الألومنيوم"], [/^Brushed-motor controller$/, "وحدة تحكم لمحركات بفرش"], [/^Electromagnetic brake$/, "مكابح كهرومغناطيسية"],
        [/^Net weight: /, "الوزن الصافي: "], [/^BMW grey finish · black cushion$/, "رمادي BMW · وسادة سوداء"], [/^Black finish · black cushion$/, "أسود · وسادة سوداء"], [/^Blue finish · black cushion$/, "أزرق · وسادة سوداء"],
      ] as const : [
        [/^Dual motors: /, "Double motorisation : "], [/^Lithium battery: /, "Batterie lithium : "], [/^Lead-acid battery: /, "Batterie au plomb : "],
        [/^Battery capacity: /, "Capacité de la batterie : "], [/^Carbon-steel frame$/, "Cadre en acier au carbone"], [/^Aluminium frame$/, "Cadre en aluminium"],
        [/^Aluminium hubs$/, "Moyeux en aluminium"], [/^Brushed-motor controller$/, "Contrôleur pour moteurs à balais"], [/^Electromagnetic brake$/, "Frein électromagnétique"],
        [/^Net weight: /, "Poids net : "], [/^BMW grey finish · black cushion$/, "Gris BMW · coussin noir"], [/^Black finish · black cushion$/, "Noir · coussin noir"], [/^Blue finish · black cushion$/, "Bleu · coussin noir"],
      ] as const;
      let translated = value;
      for (const [pattern, text] of pairs) translated = translated.replace(pattern, text);
      return translated;
    };
    const highlights = product.highlights.map(replace);
    return {
      ...product,
      category: arabic ? WHEELCHAIR_CATEGORY_AR : WHEELCHAIR_CATEGORY_FR,
      description: arabic
        ? `كرسي متحرك كهربائي من J&J Mobility، الطراز ${product.name.replace("J&J Mobility ", "")}. المواصفات المذكورة: ${highlights.join("، ")}.`
        : `Fauteuil roulant électrique J&J Mobility, modèle ${product.name.replace("J&J Mobility ", "")}. Caractéristiques indiquées : ${highlights.join(" ; ")}.`,
      highlights,
      colors: product.colors.map(color => ({ ...color, name: replace(color.name) })),
    };
  }
  const collection = locale === "ar" ? arabicProducts : locale === "fr" ? frenchProducts : undefined;
  if (!collection?.[product.slug]) return product;
  const copy = collection[product.slug];
  const starter = scooterProducts.find(item => item.slug === product.slug);
  const sameHighlights = (first: string[], second: string[]) => first.length === second.length && first.every((value, index) => value === second[index]);
  return {
    ...product,
    name: starter && product.name === starter.name ? copy.name : product.name,
    category: starter && product.category === starter.category ? copy.category : product.category,
    tag: starter && product.tag === starter.tag ? copy.tag : product.tag,
    description: starter && product.description === starter.description ? copy.description : product.description,
    highlights: starter && sameHighlights(product.highlights, starter.highlights) ? copy.highlights : product.highlights,
    colors: product.colors.map(color => ({ ...color, name: copy.colors[color.name] ?? color.name })),
  };
}

export const homeCopy = {
  en: {
    locale: "English",
    localeDetail: "Morocco & beyond",
    promo: ["Electric scooters for everyday rides", "Cash on Delivery available", "Explore the Interpanco scooter range"],
    nav: { shop: "Shop", studio: "About Interpanco", journal: "Ride notes" },
    hero: [
      { eyebrow: "Electric rides for the city", title: "Make room for the ride.", note: "Explore practical electric scooters for everyday city journeys.", cta: "Shop scooters" },
      { eyebrow: "For everyday journeys", title: "A simpler way to get around.", note: "Find a Interpanco scooter suited to your everyday routes and routine.", cta: "Explore scooters" },
      { eyebrow: "Choose your Interpanco", title: "Built around your day.", note: "Compare the available models and review each product’s listed equipment.", cta: "Meet the range" },
    ],
    newArrivals: "New arrivals",
    everyday: "Last Products",
    collections: "See all scooters",
    stayConnected: "Stay connected",
    notes: "Occasional notes from Interpanco.",
    language: "Language",
  },
  ar: {
    locale: "العربية",
    localeDetail: "المغرب وما حوله",
    promo: ["سكوترات كهربائية للمشاوير اليومية", "الدفع عند الاستلام متاح", "اكتشف تشكيلة سكوترات إنتر بانكو"],
    nav: { shop: "المتجر", studio: "عن إنتر بانكو", journal: "ملاحظات القيادة" },
    hero: [
      { eyebrow: "تنقل كهربائي في المدينة", title: "سكوترات لمشاوير المدينة.", note: "اكتشف سكوترات كهربائية عملية للمشاوير اليومية داخل المدينة.", cta: "تسوّق السكوترات" },
      { eyebrow: "للمشاوير اليومية", title: "طريقة أبسط للتنقل.", note: "اختر سكوتر إنتر بانكو يناسب مساراتك وروتينك اليومي.", cta: "اكتشف السكوترات" },
      { eyebrow: "اختر إنتر بانكو المناسب", title: "مصمم ليتماشى مع يومك.", note: "قارن الطرازات المتاحة وراجع التجهيزات المذكورة لكل منتج.", cta: "تعرّف على التشكيلة" },
    ],
    newArrivals: "وصل حديثاً",
    everyday: "منتجاتنا",
    collections: "اكتشف كل السكوترات",
    stayConnected: "ابقَ على تواصل",
    notes: "رسائل متفرقة من إنتر بانكو.",
    language: "اللغة",
  },
  fr: {
    locale: "Français",
    localeDetail: "Maroc et ailleurs",
    promo: ["Trottinettes électriques pour les trajets quotidiens", "Paiement à la livraison disponible", "Découvrez la gamme Interpanco"],
    nav: { shop: "Boutique", studio: "À propos d’Interpanco", journal: "Notes de conduite" },
    hero: [
      { eyebrow: "La mobilité électrique en ville", title: "Faites place au trajet.", note: "Découvrez des trottinettes électriques pratiques pour vos déplacements en ville.", cta: "Voir les trottinettes" },
      { eyebrow: "Pour les trajets quotidiens", title: "Une façon plus simple de se déplacer.", note: "Trouvez une trottinette Interpanco adaptée à vos trajets et à votre quotidien.", cta: "Explorer la gamme" },
      { eyebrow: "Choisissez votre Interpanco", title: "Pensée pour votre journée.", note: "Comparez les modèles disponibles et consultez les équipements indiqués pour chacun.", cta: "Découvrir la gamme" },
    ],
    newArrivals: "Nouveautés",
    everyday: "Nos produits",
    collections: "Voir toutes les trottinettes",
    stayConnected: "Rester en contact",
    notes: "Quelques nouvelles d’Interpanco.",
    language: "Langue",
  },
} as const;

export const productCopy = {
  en: {
    back: "Back to scooters", available: "Cash on Delivery available", priceConfirm: "Price to confirm", priceConfirmNote: "Contact Interpanco to confirm this model’s price and availability. Cash on Delivery is not available until the price is confirmed.", priceContact: "Ask Interpanco about price and availability", ledger: "Interpanco / Product details", object: "Interpanco electric scooter", details: "Details", taxes: "Taxes and delivery calculated at confirmation.", dispatch: "Ask us to confirm current availability", run: "Model details vary by version", color: "Color", add: "Add to bag", order: "Order with Cash on Delivery", closeOrder: "Close order details", easyOrder: "Easy order / Cash on Delivery", deliverySimple: "Delivery, made simple.", deliveryNote: "Payment is collected only when your delivery arrives.", fullName: "Full name", phone: "Phone number", address: "Delivery address", city: "City", note: "Order note", confirm: "Confirm Cash on Delivery request", cashTitle: "Cash on Delivery", cashBody: "We confirm delivery details before dispatch, then the courier collects the order total at your door.", customerNotes: "Reviews", noNotes: "No reviews yet.", noNotesBody: "This scooter has no published reviews yet. When genuine customer feedback is available, it will appear here.", related: "You may also like these.", viewEdit: "View all scooters", ask: "Ask about this scooter", quantity: "Quantity", added: "Added to your bag", continueCod: "Continue with Cash on Delivery", keepBrowsing: "Keep browsing",
  },
  ar: {
    back: "العودة إلى السكوترات", available: "الدفع عند الاستلام متاح", priceConfirm: "السعر قيد التأكيد", priceConfirmNote: "تواصل مع إنتر بانكو لتأكيد سعر هذا الطراز وتوفره. الدفع عند الاستلام غير متاح قبل تأكيد السعر.", priceContact: "اسأل إنتر بانكو عن السعر والتوفر", ledger: "إنتر بانكو / تفاصيل المنتج", object: "سكوتر كهربائي من إنتر بانكو", details: "التفاصيل", taxes: "تُحسب الضرائب والتوصيل عند التأكيد.", dispatch: "تواصل معنا لتأكيد التوفر الحالي", run: "قد تختلف التفاصيل حسب الطراز والنسخة", color: "اللون", add: "أضف إلى الحقيبة", order: "اطلب بالدفع عند الاستلام", closeOrder: "إغلاق تفاصيل الطلب", easyOrder: "طلب سهل / الدفع عند الاستلام", deliverySimple: "توصيل بكل بساطة.", deliveryNote: "يتم الدفع فقط عند وصول طلبك.", fullName: "الاسم الكامل", phone: "رقم الهاتف", address: "عنوان التوصيل", city: "المدينة", note: "ملاحظة الطلب", confirm: "تأكيد طلب الدفع عند الاستلام", cashTitle: "الدفع عند الاستلام", cashBody: "نؤكد تفاصيل التوصيل قبل الشحن، ثم يستلم المندوب قيمة الطلب عند بابك.", customerNotes: "التقييمات", noNotes: "لا توجد تقييمات بعد.", noNotesBody: "لا توجد تقييمات منشورة لهذا السكوتر حتى الآن. ستظهر آراء العملاء الحقيقية هنا عند توفرها.", related: "قد تعجبك هذه أيضاً.", viewEdit: "شاهد كل السكوترات", ask: "اسأل عن هذا السكوتر", quantity: "الكمية", added: "أُضيف إلى حقيبتك", continueCod: "تابع إلى الدفع عند الاستلام", keepBrowsing: "تابع التصفح",
  },
  fr: {
    back: "Retour aux trottinettes", available: "Paiement à la livraison disponible", priceConfirm: "Prix à confirmer", priceConfirmNote: "Contactez Interpanco pour confirmer le prix et la disponibilité de ce modèle. Le paiement à la livraison ne sera proposé qu’après confirmation du prix.", priceContact: "Demander le prix et la disponibilité à Interpanco", ledger: "Interpanco / Détails du produit", object: "Trottinette électrique Interpanco", details: "Détails", taxes: "Taxes et livraison calculées à la confirmation.", dispatch: "Contactez-nous pour confirmer la disponibilité", run: "Les détails varient selon la version", color: "Couleur", add: "Ajouter au panier", order: "Commander avec paiement à la livraison", closeOrder: "Fermer les détails", easyOrder: "Commande simple / Paiement à la livraison", deliverySimple: "Livraison, tout simplement.", deliveryNote: "Le paiement est collecté seulement à la livraison.", fullName: "Nom complet", phone: "Téléphone", address: "Adresse de livraison", city: "Ville", note: "Note de commande", confirm: "Confirmer la commande à la livraison", cashTitle: "Paiement à la livraison", cashBody: "Nous confirmons les détails avant l’expédition, puis le livreur collecte le montant à votre porte.", customerNotes: "Avis", noNotes: "Pas encore d’avis.", noNotesBody: "Cette trottinette n’a pas encore d’avis publiés. Les retours authentiques apparaîtront ici lorsqu’ils seront disponibles.", related: "Vous aimerez peut-être aussi.", viewEdit: "Voir toutes les trottinettes", ask: "Poser une question sur cette trottinette", quantity: "Quantité", added: "Ajouté à votre panier", continueCod: "Continuer avec paiement à la livraison", keepBrowsing: "Continuer à parcourir",
  },
} as const;
