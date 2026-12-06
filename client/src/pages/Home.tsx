/** Interpanco category storefront: compact shopping layout, original catalog, existing COD notifications. */
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Check,
  Globe2,
  Heart,
  LayoutGrid,
  Menu,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Trash2,
  Truck,
} from "lucide-react";
import { type Product } from "@/lib/catalog";
import { useManagedCatalog } from "@/hooks/useManagedCatalog";
import { useLocale } from "@/contexts/LocaleContext";
import { localizeProduct, productCopy } from "@/lib/localization";
import { trpc } from "@/lib/trpc";
import { PancoLogo } from "@/components/PancoLogo";
import CatalogPrice from "@/components/CatalogPrice";
import { nextAnnouncementIndex } from "@/lib/announcementRotation";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { hasCompleteCodOrderFields } from "@/lib/codOrderForm";
import { usePromoCheckout } from "@/hooks/usePromoCheckout";
import { PricingLedger, PromoCodeField } from "@/components/PromoCodeField";
import type { OrderPricing } from "@shared/promoMoney";
import {
  addCartLine,
  filterAndSortCatalog,
  isDiscountedProduct,
  numericCatalogPrice,
  readCartLines,
  setCartLineQuantity,
  type CartLine,
  type CatalogSort,
} from "@/lib/storefrontCatalog";
import { formatOrderTotal, isOrderablePrice } from "@shared/orderMoney";
import { seoCopy } from "@shared/seo";
import { BISON_MODEL_REFERENCES } from "@shared/partsFinderModels";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import "@/categoryStorefront.css";

const catalogCopy = {
  en: {
    title: "Electric scooters",
    home: "Home",
    shop: "Shop scooters",
    parts: "Find spare parts",
    contact: "Contact",
    language: "Language",
    filters: "Filters",
    search: "Search scooters",
    searchPlaceholder: "Search by model or keyword…",
    category: "Category",
    all: "All categories",
    price: "Price · DH",
    min: "Minimum",
    max: "Maximum",
    sale: "On sale only",
    saved: "Saved scooters only",
    reset: "Clear filters",
    sort: "Sort scooters",
    newest: "Newest first",
    low: "Price: low to high",
    high: "Price: high to low",
    name: "Name: A–Z",
    results: "scooters",
    add: "Add to cart",
    askPrice: "Ask for price",
    save: "Save scooter",
    unsave: "Remove saved scooter",
    noResults: "No scooters match your filters.",
    tryAgain: "Try a different model, category or price range.",
    cart: "Your cart",
    empty: "Your cart is empty.",
    browse: "Keep shopping",
    order: "Order this scooter",
    total: "Product total",
    quantity: "Quantity",
    remove: "Remove",
    cartNote:
      "Order each scooter model separately. Delivery costs and availability are confirmed by the Interpanco team.",
    cod: "Cash on Delivery",
    codNote:
      "Pay when your order arrives. We’ll call to confirm the model and delivery before dispatch.",
    delivery: "Delivery confirmation",
    deliveryNote: "Ask our team about delivery to your city and its cost.",
    help: "Need help choosing?",
    helpNote: "Contact Interpanco to confirm the specifications of a model.",
    starter:
      "These model photos and prices are illustrative starter content. Confirm the real model, equipment, availability and price with Interpanco before ordering.",
    news: "Stay connected",
    newsTitle: "News from Interpanco",
    about: "Electric mobility, your way.",
    aboutBody:
      "Explore our scooter selection and talk to Interpanco about the right model for your everyday journeys.",
    admin: "Product management",
    safety:
      "Ride safely: follow the manufacturer’s manual, wear a helmet and obey local traffic rules.",
    thankYou: "Thank you. Request received.",
    received:
      "Interpanco will contact you to confirm model availability and delivery details.",
    reference: "Order reference",
    close: "Back to scooters",
    details: "View product & colors",
    navigation: "Navigation",
    sending: "Sending request…",
    saleBadge: "Sale",
    cartOpen: "Open cart",
    columns: "Product grid columns",
    filterHelp: "Search and filter the available catalog.",
    defaultColor: "Selected color",
    unit: "Unit price",
  },
  fr: {
    title: "Trottinettes électriques",
    home: "Accueil",
    shop: "Voir les trottinettes",
    parts: "Trouver mes pièces",
    contact: "Contact",
    language: "Langue",
    filters: "Filtres",
    search: "Rechercher une trottinette",
    searchPlaceholder: "Rechercher un modèle ou un mot-clé…",
    category: "Catégorie",
    all: "Toutes les catégories",
    price: "Prix · DH",
    min: "Minimum",
    max: "Maximum",
    sale: "En promotion uniquement",
    saved: "Modèles enregistrés uniquement",
    reset: "Effacer les filtres",
    sort: "Trier les trottinettes",
    newest: "Plus récentes",
    low: "Prix croissant",
    high: "Prix décroissant",
    name: "Nom : A–Z",
    results: "trottinettes",
    add: "Ajouter au panier",
    askPrice: "Demander le prix",
    save: "Enregistrer ce modèle",
    unsave: "Retirer des favoris",
    noResults: "Aucun modèle ne correspond à vos filtres.",
    tryAgain: "Essayez un autre modèle, une catégorie ou un prix.",
    cart: "Votre panier",
    empty: "Votre panier est vide.",
    browse: "Continuer les achats",
    order: "Commander ce modèle",
    total: "Total des produits",
    quantity: "Quantité",
    remove: "Retirer",
    cartNote:
      "Commandez chaque modèle séparément. L’équipe Interpanco confirme la disponibilité et les frais de livraison.",
    cod: "Paiement à la livraison",
    codNote:
      "Payez à la réception. Nous vous appelons pour confirmer le modèle et la livraison avant l’expédition.",
    delivery: "Confirmation de livraison",
    deliveryNote:
      "Contactez-nous pour la livraison dans votre ville et son coût.",
    help: "Besoin d’un conseil ?",
    helpNote: "Contactez Interpanco pour confirmer les caractéristiques du modèle.",
    starter:
      "Ces photos et prix sont illustratifs. Confirmez le modèle réel, ses équipements, sa disponibilité et son prix avec Interpanco avant de commander.",
    news: "Restez informé",
    newsTitle: "Les nouvelles d’Interpanco",
    about: "La mobilité, à votre façon.",
    aboutBody:
      "Découvrez nos trottinettes et échangez avec Interpanco sur le modèle adapté à vos trajets quotidiens.",
    admin: "Gestion des produits",
    safety:
      "Roulez prudemment : suivez le manuel du fabricant, portez un casque et respectez les règles locales.",
    thankYou: "Merci. Demande reçue.",
    received:
      "Interpanco vous contactera pour confirmer la disponibilité et la livraison.",
    reference: "Référence de commande",
    close: "Retour aux trottinettes",
    details: "Voir le produit et les couleurs",
    navigation: "Navigation",
    sending: "Envoi de la demande…",
    saleBadge: "Promo",
    cartOpen: "Ouvrir le panier",
    columns: "Colonnes de produits",
    filterHelp: "Recherchez et filtrez les modèles du catalogue.",
    defaultColor: "Couleur sélectionnée",
    unit: "Prix unitaire",
  },
  ar: {
    title: "سكوترات كهربائية",
    home: "الرئيسية",
    shop: "تسوّق السكوترات",
    parts: "العثور على القطع",
    contact: "تواصل معنا",
    language: "اللغة",
    filters: "الفلاتر",
    search: "ابحث عن سكوتر",
    searchPlaceholder: "ابحث عن طراز أو كلمة…",
    category: "الفئة",
    all: "كل الفئات",
    price: "السعر · درهم",
    min: "الحد الأدنى",
    max: "الحد الأقصى",
    sale: "التخفيضات فقط",
    saved: "السكوترات المحفوظة فقط",
    reset: "مسح الفلاتر",
    sort: "ترتيب السكوترات",
    newest: "الأحدث أولاً",
    low: "السعر: من الأقل للأعلى",
    high: "السعر: من الأعلى للأقل",
    name: "الاسم: أ–ي",
    results: "سكوترات",
    add: "أضف إلى السلة",
    askPrice: "اسأل عن السعر",
    save: "احفظ السكوتر",
    unsave: "إزالة من المحفوظات",
    noResults: "لا توجد سكوترات تطابق الفلاتر.",
    tryAgain: "جرّب طرازاً أو فئة أو نطاق سعر آخر.",
    cart: "سلة التسوق",
    empty: "سلتك فارغة.",
    browse: "تابع التسوق",
    order: "اطلب هذا السكوتر",
    total: "مجموع المنتجات",
    quantity: "الكمية",
    remove: "إزالة",
    cartNote:
      "اطلب كل طراز على حدة. يؤكد فريق إنتر بانكو توفر الطراز وتكلفة التوصيل.",
    cod: "الدفع عند الاستلام",
    codNote: "ادفع عند وصول طلبك. نتصل بك لتأكيد الطراز والتوصيل قبل الشحن.",
    delivery: "تأكيد التوصيل",
    deliveryNote: "اسأل فريقنا عن التوصيل إلى مدينتك وتكلفته.",
    help: "تحتاج مساعدة للاختيار؟",
    helpNote: "تواصل مع إنتر بانكو لتأكيد مواصفات الطراز.",
    starter:
      "صور الطرازات والأسعار توضيحية وأولية. يرجى تأكيد الطراز الفعلي والتجهيزات والتوفر والسعر مع إنتر بانكو قبل الطلب.",
    news: "ابقَ على تواصل",
    newsTitle: "أخبار إنتر بانكو",
    about: "تنقّل كهربائي على طريقتك.",
    aboutBody:
      "استكشف السكوترات واسأل فريق إنتر بانكو عن الطراز المناسب لمشاويرك اليومية.",
    admin: "إدارة المنتجات",
    safety:
      "قد بأمان: اتبع دليل الشركة المصنّعة وارتدِ خوذة والتزم بقواعد المرور المحلية.",
    thankYou: "شكراً. تم استلام الطلب.",
    received: "سيتواصل معك فريق إنتر بانكو لتأكيد توفر الطراز وتفاصيل التوصيل.",
    reference: "مرجع الطلب",
    close: "العودة إلى السكوترات",
    details: "عرض المنتج والألوان",
    navigation: "التنقّل",
    sending: "يجري إرسال الطلب…",
    saleBadge: "تخفيض",
    cartOpen: "افتح السلة",
    columns: "أعمدة المنتجات",
    filterHelp: "ابحث عن الطرازات المتاحة واختر الفلاتر.",
    defaultColor: "اللون المختار",
    unit: "سعر الوحدة",
  },
} as const;

const homepagePartsCopy = {
  en: {
    eyebrow: "PARTS · COMPATIBILITY · INTERPANCO",
    title: "The right part.",
    titleAccent: "For your scooter.",
    intro: "Choose your Bison model, explore the scooter by zone, and ask our team to confirm the right part.",
    find: "Find my parts",
    browse: "Shop scooters",
    models: "Bison models",
    zones: "search zones",
    chooseModel: "Choose a Bison model",
    photo: "Product photo",
  },
  fr: {
    eyebrow: "PIÈCES · COMPATIBILITÉ · INTERPANCO",
    title: "La bonne pièce.",
    titleAccent: "Pour votre trottinette.",
    intro: "Choisissez votre Bison, explorez les zones de la trottinette et demandez à notre équipe de confirmer la pièce.",
    find: "Trouver mes pièces",
    browse: "Voir les trottinettes",
    models: "modèles Bison",
    zones: "zones de recherche",
    chooseModel: "Choisir un modèle Bison",
    photo: "Photo du produit",
  },
  ar: {
    eyebrow: "قطع الغيار · التوافق · إنتر بانكو",
    title: "القطعة المناسبة.",
    titleAccent: "لسكوترك.",
    intro: "اختر طراز Bison، واستكشف مناطق السكوتر، ثم اطلب من فريقنا تأكيد القطعة المناسبة.",
    find: "اعثر على قطعتي",
    browse: "تسوّق السكوترات",
    models: "طرازات Bison",
    zones: "مناطق البحث",
    chooseModel: "اختر طراز Bison",
    photo: "صورة المنتج",
  },
} as const;

function storedValue(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

type CheckoutItem = { product: Product; quantity: number };
type CompletedRequest = {
  reference: string;
  productName: string;
  productPrice: string;
  productImageUrl: string;
  color: string;
  quantity: number;
  pricing: OrderPricing;
};

export default function Home() {
  const { products } = useManagedCatalog();
  const { locale, direction, setLocale } = useLocale();
  const copy = catalogCopy[locale];
  const orderCopy = productCopy[locale];
  const localizedProducts = products.map(product =>
    localizeProduct(product, locale)
  );
  const homepageParts = homepagePartsCopy[locale];
  const catalogBisonModels = products
    .filter(product => /bison/i.test(`${product.name} ${product.slug}`) && /(?:800|1000)\s*w?/i.test(`${product.name} ${product.slug}`) && !/accessor|accessoire|ملحق/i.test(product.category))
    .map(({ slug, name, image, gallery }) => ({ slug, name, image, gallery }));
  const bisonModels = catalogBisonModels.length ? catalogBisonModels : BISON_MODEL_REFERENCES;
  const [homepageBisonSlug, setHomepageBisonSlug] = useState("");
  const [homepagePhotoIndex, setHomepagePhotoIndex] = useState(0);
  const homepageBison = bisonModels.find(model => model.slug === homepageBisonSlug)
    ?? bisonModels.find(model => /800/i.test(`${model.slug} ${model.name}`))
    ?? bisonModels[0];
  const homepagePhotos = homepageBison
    ? Array.from(new Set([homepageBison.image, ...("gallery" in homepageBison ? homepageBison.gallery : [])].filter(Boolean))).slice(0, 3)
    : [];
  const homepagePhoto = homepagePhotos[homepagePhotoIndex] ?? homepageBison?.image ?? "";
  const homepageFinderHref = homepageBison
    ? `/trouver-mes-pieces/${encodeURIComponent(homepageBison.slug)}?lang=${locale}`
    : "/trouver-mes-pieces";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [saleOnly, setSaleOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sort, setSort] = useState<CatalogSort>("price-asc");
  const [columns, setColumns] = useState(3);
  const [showSidebar, setShowSidebar] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartLines, setCartLines] = useState<CartLine[]>([]);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [checkoutItem, setCheckoutItem] = useState<CheckoutItem | null>(null);
  const [completed, setCompleted] = useState<CompletedRequest | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const desktopSearch = useRef<HTMLInputElement>(null);
  const mobileSearch = useRef<HTMLInputElement>(null);
  const announcementQuery = trpc.announcements.publicConfig.useQuery(
    undefined,
    { retry: false }
  );
  const announcement = announcementQuery.data;
  const submitCashOnDelivery = trpc.orders.submitCashOnDelivery.useMutation();
  const promo = usePromoCheckout({
    productSlug: checkoutItem?.product.slug ?? "",
    price: checkoutItem?.product.price ?? "",
    quantity: checkoutItem?.quantity ?? 1,
  });

  useEffect(() => {
    setCartLines(readCartLines(storedValue("panco-scooter-cart")));
    const saved = storedValue("panco-saved-scooters");
    setSavedSlugs(Array.isArray(saved) ? Array.from(new Set(saved.filter((slug): slug is string => typeof slug === "string"))).slice(0, 500) : []);
    setStorageReady(true);
  }, []);
  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem("panco-scooter-cart", JSON.stringify(cartLines));
    } catch {
      /* Shopping still works without storage. */
    }
  }, [cartLines, storageReady]);
  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem("panco-saved-scooters", JSON.stringify(savedSlugs));
    } catch {
      /* Saved list remains usable in this session. */
    }
  }, [savedSlugs, storageReady]);
  useEffect(() => {
    setAnnouncementIndex(0);
    if (!announcement || announcement.messages.length <= 1) return;
    const timer = window.setInterval(
      () =>
        setAnnouncementIndex(current =>
          nextAnnouncementIndex(current, announcement.messages.length)
        ),
      announcement.rotationSeconds * 1000
    );
    return () => window.clearInterval(timer);
  }, [announcement]);

  // Filter using canonical category values; render the same ordered records localized.
  const searchedProducts = products.map((product, index) => ({
    ...product,
    name: localizedProducts[index].name,
    description: `${product.name} ${product.description} ${localizedProducts[index].description} ${localizedProducts[index].category}`,
    category: product.category,
  }));
  const filtered = filterAndSortCatalog(
    searchedProducts,
    { query, category, minPrice, maxPrice, saleOnly, savedOnly, savedSlugs },
    sort
  );
  const visibleProducts = filtered
    .map(product => localizedProducts.find(item => item.slug === product.slug)!)
    .filter(Boolean);
  const categories = Array.from(
    new Set(products.map(product => product.category))
  );
  const cart = cartLines.flatMap(line => {
    const product = localizedProducts.find(item => item.slug === line.slug);
    return product ? [{ product, quantity: line.quantity }] : [];
  });
  const cartCount = cart.reduce((count, line) => count + line.quantity, 0);
  const cartHasMadPrices =
    cart.length > 0 &&
    cart.every(
      line =>
        /MAD/i.test(line.product.price) &&
        numericCatalogPrice(line.product.price) !== null
    );
  const cartTotal = cartHasMadPrices
    ? `${cart.reduce((total, line) => total + numericCatalogPrice(line.product.price)! * line.quantity, 0).toLocaleString("en-US", { maximumFractionDigits: 2 })} MAD`
    : null;
  const filterCount = [
    query,
    category !== "all",
    minPrice,
    maxPrice,
    saleOnly,
    savedOnly,
  ].filter(Boolean).length;
  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSaleOnly(false);
    setSavedOnly(false);
  };
  const toggleSaved = (slug: string) =>
    setSavedSlugs(current =>
      current.includes(slug)
        ? current.filter(item => item !== slug)
        : [...current, slug]
    );
  const openSearch = () => {
    if (window.matchMedia("(max-width: 900px)").matches) {
      setFilterOpen(true);
      window.setTimeout(() => mobileSearch.current?.focus(), 80);
    } else {
      setShowSidebar(true);
      window.setTimeout(() => desktopSearch.current?.focus(), 0);
    }
  };
  const openCheckout = (product: Product, quantity: number) => {
    if (!isOrderablePrice(product.price)) return;
    const canonical = products.find(item => item.slug === product.slug);
    if (!canonical) return;
    setCheckoutItem({ product: canonical, quantity });
    promo.reset();
    setCompleted(null);
    submitCashOnDelivery.reset();
    setCartOpen(false);
    setCheckoutOpen(true);
  };
  const submitCheckout = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !checkoutItem ||
      submitCashOnDelivery.isPending ||
      !promo.canSubmit ||
      promo.isCheckingQuote
    ) return;
    const form = new FormData(event.currentTarget);
    const fields = {
      customerName: String(form.get("customerName") ?? ""),
      phone: String(form.get("phone") ?? ""),
      address: String(form.get("address") ?? ""),
      city: String(form.get("city") ?? ""),
    };
    if (!hasCompleteCodOrderFields(fields)) return;
    const { product, quantity } = checkoutItem;
    const color = product.colors[0];
    const payload = {
      productSlug: product.slug,
      productName: product.name,
      productPrice: product.price,
      productImageUrl: new URL(
        color?.image || product.image,
        window.location.origin
      ).toString(),
      color: color?.name || "Standard",
      quantity,
      ...(promo.promoCodeForSubmit
        ? {
            promoCode: promo.promoCodeForSubmit,
            expectedPromoTotal: promo.quote!.total,
          }
        : {}),
      ...fields,
    };
    submitCashOnDelivery.mutate(payload, {
      onSuccess: result => {
        setCompleted({ ...payload, reference: result.orderReference, pricing: result.pricing });
        setCartLines(current =>
          current.filter(line => line.slug !== product.slug)
        );
      },
    });
  };

  const filterControls = (mobile = false) => (
    <>
      <div className="catalog-filter-group">
        <h3>{copy.search}</h3>
        <div className="catalog-search-field">
          <Search size={17} />
          <input
            ref={mobile ? mobileSearch : desktopSearch}
            aria-label={copy.search}
            placeholder={copy.searchPlaceholder}
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </div>
      </div>
      <div className="catalog-filter-group">
        <h3>{copy.category}</h3>
        <select
          aria-label={copy.category}
          value={category}
          onChange={event => setCategory(event.target.value)}
        >
          <option value="all">{copy.all}</option>
          {categories.map(value => (
            <option key={value} value={value}>
              {localizedProducts.find(
                (_, index) => products[index].category === value
              )?.category ?? value}
            </option>
          ))}
        </select>
      </div>
      <div className="catalog-filter-group">
        <h3>{copy.price}</h3>
        <div className="catalog-price-fields">
          <label>
            {copy.min}
            <input
              type="number"
              min="0"
              inputMode="decimal"
              aria-label={copy.min}
              placeholder="0"
              value={minPrice}
              onChange={event => setMinPrice(event.target.value)}
            />
          </label>
          <label>
            {copy.max}
            <input
              type="number"
              min="0"
              inputMode="decimal"
              aria-label={copy.max}
              placeholder="—"
              value={maxPrice}
              onChange={event => setMaxPrice(event.target.value)}
            />
          </label>
        </div>
      </div>
      <div className="catalog-filter-group">
        <label className="catalog-check">
          <input
            type="checkbox"
            checked={saleOnly}
            onChange={event => setSaleOnly(event.target.checked)}
          />
          {copy.sale}
        </label>
        <label className="catalog-check">
          <input
            type="checkbox"
            checked={savedOnly}
            onChange={event => setSavedOnly(event.target.checked)}
          />
          {copy.saved} ({savedSlugs.length})
        </label>
      </div>
      <button className="catalog-reset" type="button" onClick={resetFilters}>
        {copy.reset}
      </button>
      {mobile && (
        <button
          className="catalog-green-button"
          type="button"
          onClick={() => setFilterOpen(false)}
        >
          {visibleProducts.length} {copy.results} <ArrowRight size={16} />
        </button>
      )}
    </>
  );

  return (
    <div className="storefront storefront--catalog" dir={direction}>
      <header className="catalog-header">
        {announcement?.enabled !== false && (
          <div
            className="catalog-announcement"
            data-font={announcement?.fontStyle ?? "mono"}
            style={
              {
                "--announcement-bg": announcement?.backgroundColor ?? "#18362a",
                "--announcement-text": announcement?.textColor ?? "#ffffff",
              } as CSSProperties
            }
          >
            <span key={announcementIndex}>
              {announcement?.messages?.[announcementIndex] ??
                orderCopy.available}
            </span>
          </div>
        )}
        <div className="catalog-nav">
          <button
            type="button"
            className="catalog-menu-trigger"
            aria-label={copy.navigation}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={23} />
          </button>
          <Link className="catalog-brand" href="/" aria-label="Interpanco home">
            <PancoLogo variant="dark" />
          </Link>
          <nav className="catalog-nav-links" aria-label={copy.navigation}>
            <a href="#shop">{copy.shop}</a>
            <Link href="/trouver-mes-pieces">{copy.parts}</Link>
            <Link href="/contact">{copy.contact}</Link>
          </nav>
          <div className="catalog-nav-actions">
            <button type="button" aria-label={copy.search} onClick={openSearch}>
              <Search size={20} />
            </button>
            <label className="catalog-locale-select">
              <Globe2 size={15} />
              <span className="sr-only">{copy.language}</span>
              <select
                aria-label={copy.language}
                value={locale}
                onChange={event =>
                  setLocale(event.target.value as "en" | "fr" | "ar")
                }
              >
                <option value="en">EN</option>
                <option value="fr">FR</option>
                <option value="ar">العربية</option>
              </select>
            </label>
            <button
              type="button"
              className="catalog-cart-trigger"
              aria-label={copy.cartOpen}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart size={21} />
              <span>{cartCount}</span>
            </button>
          </div>
        </div>
      </header>
      <main id="top">
        {homepageBison && (
          <section className="catalog-parts-hero" aria-labelledby="catalog-parts-hero-title">
            <div className="catalog-parts-hero__copy">
              <p className="catalog-parts-hero__eyebrow"><span />{homepageParts.eyebrow}</p>
              <h2 id="catalog-parts-hero-title">{homepageParts.title}<em>{homepageParts.titleAccent}</em></h2>
              <p className="catalog-parts-hero__intro">{homepageParts.intro}</p>
              <div className="catalog-parts-hero__actions">
                <Link className="catalog-parts-hero__primary" href={homepageFinderHref}>{homepageParts.find}<ArrowRight size={17} /></Link>
                <a className="catalog-parts-hero__secondary" href="#shop">{homepageParts.browse}</a>
              </div>
              <div className="catalog-parts-hero__proof">
                <span><b>{String(bisonModels.length).padStart(2, "0")}</b><small>{homepageParts.models}</small></span>
                <i />
                <span><b>06</b><small>{homepageParts.zones}</small></span>
              </div>
            </div>
            <div className="catalog-parts-hero__visual">
              <div className="catalog-parts-hero__disc" aria-hidden="true" />
              <div className="catalog-parts-hero__photo-stage">
                <img src={homepagePhoto} alt={homepageBison.name} fetchPriority="high" />
              </div>
              <Link className="catalog-parts-orbit" href={homepageFinderHref} aria-label={`${homepageParts.find} — ${homepageBison.name}`}>
                <span className="catalog-parts-orbit__ring" aria-hidden="true" />
                <span className="catalog-parts-orbit__center"><small>{homepageParts.find}</small><ArrowRight size={19} /></span>
              </Link>
              <div className="catalog-parts-hero__models" role="group" aria-label={homepageParts.chooseModel}>
                {bisonModels.map(model => (
                  <button key={model.slug} type="button" aria-pressed={homepageBison.slug === model.slug} onClick={() => { setHomepageBisonSlug(model.slug); setHomepagePhotoIndex(0); }}>
                    <img src={model.image} alt="" loading="lazy" />
                    <span>{model.name}</span>
                    <ArrowRight size={14} />
                  </button>
                ))}
              </div>
              {homepagePhotos.length > 1 && (
                <div className="catalog-parts-hero__gallery" role="group" aria-label={`${homepageBison.name} · ${homepageParts.photo}`}>
                  {homepagePhotos.map((photo, index) => (
                    <button key={photo} type="button" aria-label={`${homepageParts.photo} ${index + 1}`} aria-pressed={homepagePhotoIndex === index} onClick={() => setHomepagePhotoIndex(index)}>
                      <img src={photo} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
        <section className="catalog-heading">
          <nav aria-label="Breadcrumb">
            <Link href="/">{copy.home}</Link>
            <span>/</span>
            <span>{copy.title}</span>
          </nav>
          <h1>{copy.title}</h1>
        </section>
        <section
          className="catalog-layout"
          id="shop"
          data-sidebar={showSidebar}
        >
          {showSidebar && (
            <aside className="catalog-filters">
              <div className="catalog-filter-head">
                <h2>{copy.filters}</h2>
                <SlidersHorizontal size={18} />
              </div>
              {filterControls()}
            </aside>
          )}
          <div className="catalog-listing" id="collections">
            <div className="catalog-toolbar">
              <button
                className="catalog-filter-toggle"
                type="button"
                onClick={() =>
                  window.matchMedia("(max-width: 900px)").matches
                    ? setFilterOpen(true)
                    : setShowSidebar(value => !value)
                }
              >
                <SlidersHorizontal size={18} />
                {copy.filters}
                {filterCount > 0 && <span>{filterCount}</span>}
              </button>
              <p className="catalog-result-count" aria-live="polite">
                {visibleProducts.length} {copy.results}
              </p>
              <div className="catalog-view-controls" aria-label={copy.columns}>
                {[2, 3, 4].map(value => (
                  <button
                    type="button"
                    key={value}
                    aria-label={`${value} ${copy.columns}`}
                    aria-pressed={columns === value}
                    onClick={() => setColumns(value)}
                  >
                    <LayoutGrid size={16} />
                    <small>{value}</small>
                  </button>
                ))}
              </div>
              <select
                className="catalog-sort"
                aria-label={copy.sort}
                value={sort}
                onChange={event => setSort(event.target.value as CatalogSort)}
              >
                <option value="newest">{copy.newest}</option>
                <option value="price-asc">{copy.low}</option>
                <option value="price-desc">{copy.high}</option>
                <option value="name">{copy.name}</option>
              </select>
            </div>
            <div className="catalog-grid" data-columns={columns}>
              {visibleProducts.map((product, index) => (
                <article className="scooter-card" key={product.slug}>
                  <div className="scooter-card__media">
                    <Link href={`/products/${product.slug}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </Link>
                    {(isDiscountedProduct(product) || product.tag) && (
                      <span className="scooter-card__badge">
                        {isDiscountedProduct(product)
                          ? copy.saleBadge
                          : product.tag}
                      </span>
                    )}
                    <button
                      className="scooter-card__save"
                      type="button"
                      aria-label={`${savedSlugs.includes(product.slug) ? copy.unsave : copy.save}: ${product.name}`}
                      aria-pressed={savedSlugs.includes(product.slug)}
                      onClick={() => toggleSaved(product.slug)}
                    >
                      <Heart
                        size={19}
                        fill={
                          savedSlugs.includes(product.slug)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>
                  </div>
                  <div className="scooter-card__body">
                    <p>{product.category}</p>
                    <h2>
                      <Link href={`/products/${product.slug}`}>
                        {product.name}
                      </Link>
                    </h2>
                    <div className="scooter-card__swatches" aria-hidden="true">
                      {product.swatches.map((color, index) => (
                        <span
                          key={`${color}-${index}`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <div className="scooter-card__prices">
                      <CatalogPrice price={product.price} was={product.was} />
                    </div>
                    {isOrderablePrice(product.price) ? (
                      <button
                        className="scooter-card__add"
                        type="button"
                        onClick={() => {
                          setCartLines(current =>
                            addCartLine(current, product.slug)
                          );
                          setCartOpen(true);
                        }}
                      >
                        {copy.add}
                      </button>
                    ) : (
                      <Link
                        className="scooter-card__add"
                        href={`/contact?product=${encodeURIComponent(product.slug)}`}
                      >
                        {copy.askPrice}
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
            {visibleProducts.length === 0 && (
              <div className="catalog-empty">
                <Search size={28} />
                <h2>{copy.noResults}</h2>
                <p>{copy.tryAgain}</p>
                <button
                  className="catalog-reset"
                  type="button"
                  onClick={resetFilters}
                >
                  {copy.reset}
                </button>
              </div>
            )}
            <p className="catalog-note">{copy.starter}</p>
          </div>
        </section>
        <section className="catalog-services" id="journal">
          <article>
            <PackageCheck size={27} />
            <div>
              <h2>{copy.cod}</h2>
              <p>{copy.codNote}</p>
            </div>
          </article>
          <article>
            <Truck size={27} />
            <div>
              <h2>{copy.delivery}</h2>
              <p>{copy.deliveryNote}</p>
            </div>
          </article>
          <Link href="/contact">
            <SlidersHorizontal size={27} />
            <div>
              <h2>{copy.help}</h2>
              <p>{copy.helpNote}</p>
            </div>
          </Link>
        </section>
        <section className="mx-auto max-w-5xl px-6 py-12 text-left" dir={direction} aria-labelledby="electric-mobility-guide">
          <h2 id="electric-mobility-guide" className="text-xl font-semibold mb-4">{seoCopy[locale].heading}</h2>
          <p className="text-sm leading-7 text-neutral-600 mb-6">{seoCopy[locale].intro}</p>
          <div className="grid gap-6 md:grid-cols-3">
            <article><h3 className="font-semibold mb-2">{seoCopy[locale].orderHeading}</h3><p className="text-sm leading-6 text-neutral-600">{seoCopy[locale].orderBody}</p></article>
            <article><h3 className="font-semibold mb-2">{seoCopy[locale].bikeHeading}</h3><p className="text-sm leading-6 text-neutral-600">{seoCopy[locale].bikeBody}</p><Link href="/contact" className="catalog-reset inline-block mt-3">{copy.contact}</Link></article>
            <article><h3 className="font-semibold mb-2">{seoCopy[locale].safetyHeading}</h3><p className="text-sm leading-6 text-neutral-600">{seoCopy[locale].safetyBody}</p></article>
          </div>
        </section>
      </main>
      <footer className="catalog-footer" id="story">
        <div>
          <Link href="/" className="catalog-brand">
            <PancoLogo variant="dark" />
          </Link>
          <h2>{copy.about}</h2>
          <p>{copy.aboutBody}</p>
          <p>{copy.safety}</p>
        </div>
        <div className="catalog-footer-links">
          <h2>{copy.navigation}</h2>
          <a href="#shop">{copy.shop}</a>
          <Link href="/contact">{copy.contact}</Link>
          <Link href="/admin">{copy.admin}</Link>
          <button
            className="catalog-reset"
            type="button"
            onClick={() => setCartOpen(true)}
          >
            {copy.cart}
          </button>
        </div>
        <div className="product-footer__newsletter">
          <p>{copy.news}</p>
          <h2>{copy.newsTitle}</h2>
          <NewsletterSignup locale={locale} compact />
        </div>
        <div className="catalog-footer__base">
          <span>© {new Date().getFullYear()} Interpanco</span>
          <span>{copy.cod}</span>
          <span>MAD · {locale === "ar" ? "المغرب" : "Morocco"}</span>
        </div>
      </footer>

      <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
        <SheetContent
          className="catalog-sheet"
          side={direction === "rtl" ? "right" : "left"}
          dir={direction}
        >
          <SheetHeader>
            <SheetTitle>{copy.filters}</SheetTitle>
            <SheetDescription>{copy.filterHelp}</SheetDescription>
          </SheetHeader>
          <div className="catalog-mobile-filters">{filterControls(true)}</div>
        </SheetContent>
      </Sheet>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          className="catalog-sheet"
          side={direction === "rtl" ? "right" : "left"}
          dir={direction}
        >
          <SheetHeader>
            <SheetTitle>
              <PancoLogo variant="dark" />
            </SheetTitle>
            <SheetDescription>{copy.title}</SheetDescription>
          </SheetHeader>
          <nav className="catalog-mobile-links">
            <a href="#shop" onClick={() => setMenuOpen(false)}>
              {copy.shop}
              <ArrowRight size={18} />
            </a>
            <Link href="/trouver-mes-pieces" onClick={() => setMenuOpen(false)}>
              {copy.parts}
              <ArrowRight size={18} />
            </Link>
            <Link href="/contact">
              {copy.contact}
              <ArrowRight size={18} />
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openSearch();
              }}
            >
              {copy.search}
              <Search size={18} />
            </button>
          </nav>
        </SheetContent>
      </Sheet>
      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent
          className="catalog-sheet"
          side={direction === "rtl" ? "left" : "right"}
          dir={direction}
        >
          <SheetHeader>
            <SheetTitle>
              {copy.cart} ({cartCount})
            </SheetTitle>
            <SheetDescription>{copy.cartNote}</SheetDescription>
          </SheetHeader>
          {cart.length ? (
            <>
              <div className="catalog-cart-items">
                {cart.map(({ product, quantity }) => (
                  <article className="catalog-cart-item" key={product.slug}>
                    <Link href={`/products/${product.slug}`}>
                      <img src={product.image} alt={product.name} />
                    </Link>
                    <div className="catalog-cart-item__content">
                      <h3>
                        <Link href={`/products/${product.slug}`}>
                          {product.name}
                        </Link>
                      </h3>
                      <p>{product.price}</p>
                      <div className="catalog-quantity">
                        <button
                          type="button"
                          aria-label={`${copy.remove}: ${product.name}`}
                          onClick={() =>
                            setCartLines(current =>
                              setCartLineQuantity(
                                current,
                                product.slug,
                                quantity - 1
                              )
                            )
                          }
                        >
                          <Minus size={15} />
                        </button>
                        <span aria-label={copy.quantity}>{quantity}</span>
                        <button
                          type="button"
                          disabled={quantity >= 9}
                          aria-label={`${copy.quantity} +: ${product.name}`}
                          onClick={() =>
                            setCartLines(current =>
                              setCartLineQuantity(
                                current,
                                product.slug,
                                quantity + 1
                              )
                            )
                          }
                        >
                          <Plus size={15} />
                        </button>
                        <button
                          type="button"
                          aria-label={`${copy.remove} ${product.name}`}
                          onClick={() =>
                            setCartLines(current =>
                              setCartLineQuantity(current, product.slug, 0)
                            )
                          }
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <strong>
                        {isOrderablePrice(product.price)
                          ? formatOrderTotal(product.price, quantity)
                          : copy.askPrice}
                      </strong>
                      {isOrderablePrice(product.price) ? (
                        <button
                          className="catalog-green-button"
                          type="button"
                          onClick={() => openCheckout(product, quantity)}
                        >
                          {copy.order}
                          <ArrowRight size={15} />
                        </button>
                      ) : (
                        <Link
                          className="catalog-green-button"
                          href={`/contact?product=${encodeURIComponent(product.slug)}`}
                        >
                          {copy.askPrice}
                          <ArrowRight size={15} />
                        </Link>
                      )}
                    </div>
                  </article>
                ))}
              </div>
              <div className="catalog-cart-summary">
                {cartTotal && (
                  <p>
                    <span>{copy.total}</span>
                    <strong>{cartTotal}</strong>
                  </p>
                )}
                <p className="catalog-muted">{copy.deliveryNote}</p>
                <button
                  className="catalog-reset"
                  type="button"
                  onClick={() => setCartOpen(false)}
                >
                  {copy.browse}
                </button>
              </div>
            </>
          ) : (
            <div className="catalog-empty">
              <ShoppingCart size={34} />
              <h2>{copy.empty}</h2>
              <button
                type="button"
                className="catalog-green-button"
                onClick={() => setCartOpen(false)}
              >
                {copy.browse}
              </button>
            </div>
          )}
        </SheetContent>
      </Sheet>
      <Dialog
        open={checkoutOpen}
        onOpenChange={open => {
          if (!submitCashOnDelivery.isPending) setCheckoutOpen(open);
        }}
      >
        <DialogContent
          className="catalog-dialog"
          dir={direction}
          onInteractOutside={event => {
            if (submitCashOnDelivery.isPending) event.preventDefault();
          }}
        >
          <DialogHeader>
            <DialogTitle>{completed ? copy.thankYou : copy.cod}</DialogTitle>
            <DialogDescription>
              {completed ? copy.received : copy.codNote}
            </DialogDescription>
          </DialogHeader>
          {completed ? (
            <div className="catalog-order-success">
              <Check size={30} />
              <p>
                {copy.reference}: <strong>{completed.reference}</strong>
              </p>
              <div className="catalog-order-summary">
                <img
                  src={completed.productImageUrl}
                  alt={completed.productName}
                />
                <div>
                  <strong>{completed.productName}</strong>
                  <p>
                    {completed.color} · ×{completed.quantity}
                  </p>
                </div>
              </div>
              <PricingLedger
                locale={locale}
                price={completed.productPrice}
                quantity={completed.quantity}
                pricing={completed.pricing}
              />
              <button
                type="button"
                className="catalog-green-button"
                onClick={() => setCheckoutOpen(false)}
              >
                {copy.close}
              </button>
            </div>
          ) : (
            checkoutItem && (
              <>
                <div className="catalog-order-summary">
                  <img
                    src={
                      checkoutItem.product.colors[0]?.image ||
                      checkoutItem.product.image
                    }
                    alt={checkoutItem.product.name}
                  />
                  <div>
                    <strong>{checkoutItem.product.name}</strong>
                    <p>
                      {copy.defaultColor}:{" "}
                      {localizeProduct(checkoutItem.product, locale).colors[0]
                        ?.name ?? "Standard"}{" "}
                      · ×{checkoutItem.quantity}
                    </p>
                    <Link href={`/products/${checkoutItem.product.slug}`}>
                      {copy.details}
                    </Link>
                  </div>
                </div>
                <PromoCodeField
                  promo={promo}
                  locale={locale}
                  price={checkoutItem.product.price}
                  quantity={checkoutItem.quantity}
                />
                <form
                  className="catalog-checkout-form"
                  onSubmit={submitCheckout}
                >
                  <label>
                    {orderCopy.fullName}
                    <input
                      required
                      minLength={2}
                      maxLength={120}
                      name="customerName"
                      autoComplete="name"
                    />
                  </label>
                  <label>
                    {orderCopy.phone}
                    <input
                      required
                      minLength={6}
                      maxLength={40}
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                    />
                  </label>
                  <label>
                    {orderCopy.address}
                    <input
                      required
                      minLength={6}
                      maxLength={240}
                      name="address"
                      autoComplete="street-address"
                    />
                  </label>
                  <label>
                    {orderCopy.city}
                    <input
                      required
                      minLength={2}
                      maxLength={100}
                      name="city"
                      autoComplete="address-level2"
                    />
                  </label>
                  {submitCashOnDelivery.error && (
                    <p className="direct-order-error" role="alert">
                      {submitCashOnDelivery.error.message}
                    </p>
                  )}
                  <button
                    className="catalog-green-button"
                    type="submit"
                    disabled={
                      submitCashOnDelivery.isPending ||
                      !promo.canSubmit ||
                      promo.isCheckingQuote
                    }
                  >
                    {submitCashOnDelivery.isPending
                      ? copy.sending
                      : orderCopy.confirm}
                    <Check size={17} />
                  </button>
                </form>
              </>
            )
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
