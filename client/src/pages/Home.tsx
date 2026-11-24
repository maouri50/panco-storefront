/**
 * Panco style note — Coastal Ledger:
 * a reference-inspired retail rhythm built from shell paper, inset blue, ember accents,
 * centered house mark, oversized campaign imagery, and crisp mono retail annotations.
 */
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Menu,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { type Product } from "@/lib/catalog";
import { useManagedCatalog } from "@/hooks/useManagedCatalog";
import { useLocale } from "@/contexts/LocaleContext";
import { homeCopy, localizeProduct } from "@/lib/localization";
import { trpc } from "@/lib/trpc";
import { getHeaderTransitionThreshold } from "@/lib/headerTransition";
import { PancoLogo } from "@/components/PancoLogo";
import { nextAnnouncementIndex } from "@/lib/announcementRotation";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { scooterImages } from "@shared/scooterCatalog";

/** EDITABLE CONTENT: campaign images and localized copy for the hero carousel. */
const heroSlides = [
  {
    image: scooterImages.hero,
    align: "hero-content--left",
  },
  {
    image: scooterImages.urban,
    align: "hero-content--right",
  },
  {
    image: scooterImages.cityPro,
    align: "hero-content--left",
  },
];

const heroCopy = {
  en: [
    { eyebrow: "Panco electric mobility", title: "Find your way\nthrough the day." },
    { eyebrow: "Meet the Panco Urban", title: "A scooter for\nyour city rhythm." },
    { eyebrow: "Meet the Panco City Pro", title: "Choose your ride\nwith confidence." },
  ],
  fr: [
    { eyebrow: "La mobilité électrique Panco", title: "Tracez votre route\nau fil du jour." },
    { eyebrow: "Découvrez Panco Urban", title: "Un scooter au rythme\nde votre ville." },
    { eyebrow: "Découvrez Panco City Pro", title: "Choisissez votre scooter\nen toute confiance." },
  ],
  ar: [
    { eyebrow: "التنقّل الكهربائي من بانكو", title: "طريقك إلى\nيومك." },
    { eyebrow: "تعرّف إلى بانكو أوربان", title: "سكوتر يواكب\nإيقاع مدينتك." },
    { eyebrow: "تعرّف إلى بانكو سيتي برو", title: "اختر سكوترك\nبثقة." },
  ],
} as const;

const collections = [
  { number: "01", slug: "panco-urban", title: "Panco Urban", description: "A scooter for everyday city trips.", image: scooterImages.urban },
  { number: "02", slug: "panco-city-pro", title: "Panco City Pro", description: "Explore the details with our team.", image: scooterImages.cityPro },
  { number: "03", slug: "panco-fold-x", title: "Panco Fold X", description: "See whether it suits your routine.", image: scooterImages.foldX },
  { number: "04", slug: "panco-cargo", title: "Panco Cargo", description: "Find out if it fits your daily needs.", image: scooterImages.cargo },
];

const arabicCollections = [
  { number: "01", slug: "panco-urban", title: "بانكو أوربان", description: "سكوتر لمشاوير المدينة اليومية.", image: scooterImages.urban },
  { number: "02", slug: "panco-city-pro", title: "بانكو سيتي برو", description: "اسأل فريقنا عن التفاصيل.", image: scooterImages.cityPro },
  { number: "03", slug: "panco-fold-x", title: "بانكو فولد إكس", description: "اكتشف مدى ملاءمته لروتينك.", image: scooterImages.foldX },
  { number: "04", slug: "panco-cargo", title: "بانكو كارغو", description: "تعرّف إلى خيارات احتياجاتك اليومية.", image: scooterImages.cargo },
];

const frenchCollections = [
  { number: "01", slug: "panco-urban", title: "Panco Urban", description: "Un scooter pour les trajets en ville.", image: scooterImages.urban },
  { number: "02", slug: "panco-city-pro", title: "Panco City Pro", description: "Échangez avec notre équipe sur les détails.", image: scooterImages.cityPro },
  { number: "03", slug: "panco-fold-x", title: "Panco Fold X", description: "Voyez s’il convient à votre quotidien.", image: scooterImages.foldX },
  { number: "04", slug: "panco-cargo", title: "Panco Cargo", description: "Parlons de vos besoins au quotidien.", image: scooterImages.cargo },
];

const faqItems = [
  { question: "How do I choose a scooter?", answer: "Think about your typical route, where you will store it, and whether portability or carrying needs matter to you. Ask the Panco team to confirm the model details for your situation." },
  { question: "Where can I check the specifications?", answer: "Specifications and model details are being confirmed by the team. Please contact Panco for the latest verified information before choosing." },
  { question: "Are the photos and prices final?", answer: "The model photos are illustrative and the displayed prices are starter content, pending confirmation of the real catalog details by the Panco team." },
  { question: "How does Cash on Delivery work?", answer: "Select Cash on Delivery at checkout, then pay the agreed order total when your order is delivered. The team will confirm delivery details before dispatch; delivery costs are confirmed by the team." },
  { question: "How much does delivery cost?", answer: "Delivery availability and costs are confirmed by the Panco team for your location. Please ask the team before placing an order." },
];

const arabicFaqItems = [
  { question: "كيف أختار السكوتر المناسب؟", answer: "فكّر في مسارك المعتاد ومكان تخزين السكوتر وما إذا كان سهولة الحمل أو احتياجات النقل مهمة لك. اسأل فريق بانكو عن تفاصيل الطراز المناسبة لحالتك." },
  { question: "أين أجد المواصفات؟", answer: "يعمل الفريق على تأكيد المواصفات وتفاصيل الطرازات. تواصل مع بانكو للحصول على أحدث المعلومات المؤكدة قبل الاختيار." },
  { question: "هل الصور والأسعار نهائية؟", answer: "صور الطرازات توضيحية والأسعار المعروضة محتوى أولي، بانتظار تأكيد تفاصيل الكتالوج الفعلية من فريق بانكو." },
  { question: "كيف يعمل الدفع عند الاستلام؟", answer: "اختر الدفع عند الاستلام عند الطلب، ثم ادفع المبلغ المتفق عليه عند وصول طلبك. يؤكد الفريق تفاصيل التوصيل قبل الشحن، كما يؤكد الفريق تكاليف التوصيل." },
  { question: "كم تبلغ تكلفة التوصيل؟", answer: "يؤكد فريق بانكو مدى توفر التوصيل وتكلفته حسب موقعك. يرجى الاستفسار من الفريق قبل تقديم الطلب." },
];

const frenchFaqItems = [
  { question: "Comment choisir un scooter ?", answer: "Pensez à vos trajets habituels, à l’endroit où vous le rangerez et à l’importance de la portabilité ou du transport d’affaires. Demandez à l’équipe Panco quel modèle correspond à votre situation." },
  { question: "Où consulter les caractéristiques ?", answer: "Les caractéristiques et les détails des modèles sont en cours de confirmation par l’équipe. Contactez Panco pour obtenir les informations vérifiées les plus récentes avant de choisir." },
  { question: "Les photos et les prix sont-ils définitifs ?", answer: "Les photos des modèles sont illustratives et les prix affichés sont provisoires, en attente de confirmation du catalogue réel par l’équipe Panco." },
  { question: "Comment fonctionne le paiement à la livraison ?", answer: "Choisissez cette option à la commande et payez le montant convenu à la réception. L’équipe confirme les détails de livraison avant l’expédition ; les frais sont confirmés par l’équipe." },
  { question: "Quels sont les frais de livraison ?", answer: "La disponibilité et les frais de livraison selon votre adresse sont confirmés par l’équipe Panco. Veuillez la contacter avant de commander." },
];

export default function Home() {
  const { products } = useManagedCatalog();
  const { locale, direction, setLocale } = useLocale();
  const copy = homeCopy[locale];
  const localizedProducts = products.map((product) => localizeProduct(product, locale));
  const productRailKey = localizedProducts.map((product) => product.slug).join("|");
  const isArabic = locale === "ar";
  const isFrench = locale === "fr";
  const heroCtaLabel = isArabic ? "اكتشف السكوترات" : isFrench ? "Découvrir les scooters" : "Explore scooters";
  const cashOnDeliveryLabel = isArabic
    ? "الدفع عند الاستلام متاح"
    : isFrench
      ? "Paiement à la livraison disponible"
      : "Cash on Delivery available";
  const localizedCollections = isArabic ? arabicCollections : isFrench ? frenchCollections : collections;
  const localizedFaqItems = isArabic ? arabicFaqItems : isFrench ? frenchFaqItems : faqItems;
  const [activeSlide, setActiveSlide] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [cartItem, setCartItem] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrolled, setScrolled] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const productRailRef = useRef<HTMLDivElement>(null);
  const announcementQuery = trpc.announcements.publicConfig.useQuery(undefined, { retry: false });
  const announcement = announcementQuery.data;
  const submitCashOnDelivery = trpc.orders.submitCashOnDelivery.useMutation({
    onSuccess: () => setOrderSubmitted(true),
  });

  useEffect(() => {
    const slideTimer = window.setInterval(() => setActiveSlide((current) => (current + 1) % heroSlides.length), 6200);
    const onScroll = () => {
      const heroHeight = document.getElementById("hero")?.offsetHeight ?? window.innerHeight;
      const isDirectShopLink = window.location.hash === "#shop";
      setScrolled(isDirectShopLink || window.scrollY >= getHeaderTransitionThreshold(heroHeight, window.innerHeight));
    };
    onScroll();
    const initialPositionFrame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearInterval(slideTimer);
      window.cancelAnimationFrame(initialPositionFrame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!announcement || announcement.messages.length <= 1) {
      setAnnouncementIndex(0);
      return;
    }
    setAnnouncementIndex(0);
    const interval = window.setInterval(() => {
      setAnnouncementIndex(current => nextAnnouncementIndex(current, announcement.messages.length));
    }, announcement.rotationSeconds * 1000);
    return () => window.clearInterval(interval);
  }, [announcement]);

  useEffect(() => {
    productRailRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }, [productRailKey]);

  const addToCart = (product: Product) => {
    setCartItem(product);
    setCartCount((count) => count + 1);
    setCartOpen(true);
  };

  const removeOne = () => {
    setCartCount((count) => Math.max(0, count - 1));
    if (cartCount <= 1) setCartItem(null);
  };

  const openCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
    setOrderSubmitted(false);
  };

  const submitCheckout = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!cartItem) return;
    const form = new FormData(event.currentTarget);
    submitCashOnDelivery.mutate({
      productName: cartItem.name,
      productPrice: cartItem.price,
      productImageUrl: new URL(cartItem.image, window.location.origin).toString(),
      color: cartItem.colors[0]?.name ?? "Standard",
      quantity: Math.min(Math.max(cartCount, 1), 9),
      customerName: String(form.get("customerName") ?? ""),
      phone: String(form.get("phone") ?? ""),
      address: String(form.get("address") ?? ""),
      city: String(form.get("city") ?? ""),
      note: String(form.get("note") ?? "") || undefined,
    });
  };

  const slide = { ...heroSlides[activeSlide], ...heroCopy[locale][activeSlide] };

  return (
    <div className="storefront" dir={direction}>
      <div
        className={`utility-bar ${announcement?.enabled === false ? "utility-bar--disabled" : ""}`}
        data-font={announcement?.fontStyle ?? "mono"}
        style={{ "--announcement-bg": announcement?.backgroundColor ?? "#18362a", "--announcement-text": announcement?.textColor ?? "#f6f5f2" } as CSSProperties}
      >
        <button type="button" className="utility-locale" onClick={() => setLocaleOpen((value) => !value)}>
          <Globe2 size={13} /> {copy.locale} <ChevronDown size={12} />
        </button>
        {localeOpen && (
          <div className="locale-menu" role="menu">
            <button type="button" className={locale === "en" ? "is-active" : ""} onClick={() => { setLocale("en"); setLocaleOpen(false); }}>English <small>International</small></button>
            <button type="button" className={locale === "fr" ? "is-active" : ""} onClick={() => { setLocale("fr"); setLocaleOpen(false); }}>Français <small>Europe & Afrique</small></button>
            <button type="button" className={locale === "ar" ? "is-active" : ""} onClick={() => { setLocale("ar"); setLocaleOpen(false); }}>العربية <small>المغرب والشرق الأوسط</small></button>
          </div>
        )}
        <span className="utility-message" key={announcementIndex}>{announcement?.messages?.[announcementIndex] ?? cashOnDeliveryLabel}</span>
        <span className="utility-side">Panco / Since 2024</span>
      </div>

      <header className={`top-nav ${scrolled ? "top-nav--solid" : ""}`}>
        <div className="top-nav__side top-nav__side--left">
          <button type="button" aria-label="Open navigation" className="icon-button top-nav__menu" onClick={() => setMenuOpen(true)}><Menu size={21} /></button>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#shop">{copy.nav.shop}</a>
            <a href="#story">{isArabic ? "عن بانكو" : isFrench ? "À propos" : "About Panco"}</a>
            <a href="#journal">{copy.nav.journal}</a>
            <Link href="/contact">{isArabic ? "تواصل" : isFrench ? "Contact" : "Contact"}</Link>
          </nav>
        </div>
        <a className="house-mark" href="#top" aria-label="Panco home">
          <PancoLogo variant="light" />
        </a>
        <div className="top-nav__side top-nav__side--right">
          <button type="button" className="icon-button" aria-label="Search" onClick={() => setSearchOpen(true)}><Search size={20} /></button>
          <button type="button" className="icon-button bag-trigger" aria-label="Open shopping bag" onClick={() => setCartOpen(true)}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span>{cartCount}</span>}
          </button>
        </div>
      </header>

      <main id="top">
        <section id="hero" className="hero-carousel" aria-label="Featured Panco campaign">
          <img src={slide.image} alt={isArabic ? "سكوتر كهربائي من بانكو" : isFrench ? "Scooter électrique Panco" : "Panco electric scooter"} className="hero-carousel__image" key={slide.image} />
          <div className="hero-carousel__wash" />
          <div className={`hero-content ${slide.align}`}>
            <p className="kicker kicker--light">{slide.eyebrow}</p>
            <h1>{slide.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
            <a href="#shop" className="hero-cta">{heroCtaLabel} <ArrowRight size={16} /></a>
          </div>
          <div className="hero-carousel__footer">
            <div className="hero-pagination" aria-label="Select campaign slide">
            {heroSlides.map((_, index) => <button type="button" aria-label={`View slide ${index + 1}`} className={index === activeSlide ? "is-active" : ""} onClick={() => setActiveSlide(index)} key={index} />)}
            </div>
          </div>
        </section>

        <section id="shop" className="product-section page-section">
          <div className="section-heading">
            <div>
              <p className="kicker">{copy.newArrivals}</p>
              {locale === "en" ? <h2 className="shop-heading--single-line">Panco electric scooters</h2> : <h2>{isArabic ? <>سكوترات<br /><em>بانكو الكهربائية</em></> : <>Les scooters<br /><em>électriques Panco</em></>}</h2>}
            </div>
            <a href="#collections" className="underlined-link">{copy.collections} <ArrowRight size={15} /></a>
          </div>
          <div className="product-rail" ref={productRailRef}>
            {localizedProducts.map((product, index) => (
              <article className="catalog-card" key={product.name}>
                <div className="catalog-card__image">
                  <Link href={`/products/${product.slug}`} className="catalog-card__link"><img src={product.image} alt={product.name} /></Link>
                  <span className="catalog-number">{String(index + 1).padStart(2, "0")}</span>
                  {(product.was || product.tag) && <span className="catalog-tag">{product.was ? "SALE" : product.tag}</span>}
                </div>
                <div className="catalog-card__meta">
                  <div>
                    <p>{product.category}</p>
                    <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
                  </div>
                  <div className="catalog-price"><div>{product.swatches.map((color) => <span key={color} style={{ backgroundColor: color }} />)}</div><b>{product.price}</b>{product.was && <del>{product.was}</del>}</div>
                </div>
              </article>
            ))}
            {localizedProducts.length === 0 && <p className="catalog-empty">{isArabic ? "تُضاف الطرازات قريباً. تواصل مع فريق بانكو لمعرفة التفاصيل." : isFrench ? "Les modèles seront bientôt présentés. Contactez l’équipe Panco pour en savoir plus." : "Models will appear here soon. Contact the Panco team for details."}</p>}
          </div>
          <p className="catalog-note">{isArabic ? "صور الطرازات والأسعار توضيحية ومؤقتة حتى يؤكد الفريق تفاصيل الكتالوج الفعلية." : isFrench ? "Photos et prix indicatifs, en attente de confirmation du catalogue réel par l’équipe." : "Model photos and prices are illustrative starter content pending confirmation of the real catalog details by the team."}</p>
          <div className="rail-hint"><span>{isArabic ? "اسحب أو مرّر للتصفح" : isFrench ? "Faites glisser ou défiler pour parcourir" : "Drag or scroll to browse"}</span><div><ChevronLeft size={15} /><ChevronRight size={15} /></div></div>
        </section>

        <section id="collections" className="collections-section page-section">
          <div className="collections-intro">
            <p className="kicker">{isArabic ? "اختر سكوترك" : isFrench ? "Choisissez votre scooter" : "Find your Panco scooter"}</p>
            <h2>{isArabic ? <>تنقّلٌ<br /><em>على طريقتك.</em></> : isFrench ? <>La ville, à votre<br /><em>façon d’avancer.</em></> : <>A city ride,<br /><em>your way.</em></>}</h2>
            <p>{isArabic ? "تعرّف إلى طرازات بانكو واسأل فريقنا عن التفاصيل المؤكدة." : isFrench ? "Découvrez les modèles Panco et demandez à notre équipe les informations confirmées." : "Explore Panco models and ask our team for confirmed details."}</p>
          </div>
          <div className="collection-grid">
            {localizedCollections.map((collection, index) => (
              <a className={`collection-tile collection-tile--${index + 1}`} href={`/products/${collection.slug}`} key={collection.slug}>
                <img src={collection.image} alt="" />
                <div className="collection-tile__wash" />
                <div className="collection-tile__caption"><span>{collection.number}</span><div><h3>{collection.title}</h3><p>{collection.description}</p></div><ArrowRight size={17} /></div>
              </a>
            ))}
          </div>
        </section>

        <section id="story" className="craft-section">
          <div className="craft-section__image"><img src={scooterImages.hero} alt={isArabic ? "سكوتر كهربائي من بانكو في المدينة" : isFrench ? "Scooter électrique Panco en ville" : "Panco electric scooter in the city"} /><span>{isArabic ? "بانكو / تنقّل يومي" : isFrench ? "Panco / Mobilité au quotidien" : "Panco / Everyday mobility"}</span></div>
          <div className="craft-section__copy">
            <p className="kicker">{isArabic ? "تنقّل يناسب يومك" : isFrench ? "La mobilité au rythme de votre journée" : "Mobility for your kind of day"}</p>
            <h2>{isArabic ? <>طريقك<br /><em>يبدأ باختيارك.</em></> : isFrench ? <>Choisir son trajet,<br /><em>à sa façon.</em></> : <>A route of your own,<br /><em>chosen well.</em></>}</h2>
            <p className="lead">{isArabic ? "تبدأ الرحلة من مشاويرك المعتادة: إلى أين تذهب، وما الذي تحتاج إلى حمله، وأين ستضع السكوتر عند الوصول؟" : isFrench ? "Tout commence par vos trajets habituels : où allez-vous, que devez-vous emporter et où rangerez-vous le scooter à l’arrivée ?" : "Start with the trips you actually make: where you go, what you need to carry, and where the scooter will be kept when you arrive."}</p>
            <p>{isArabic ? "استكشف طرازات بانكو الكهربائية وقارن التفاصيل التي يؤكدها الفريق. إذا لم تكن متأكداً من الملاءمة لروتينك، اسألنا قبل الاختيار." : isFrench ? "Découvrez les scooters électriques Panco et comparez les détails confirmés par l’équipe. Si vous hésitez sur leur adéquation à votre quotidien, demandez-nous conseil avant de choisir." : "Explore Panco electric scooter models and compare the details confirmed by our team. If you are unsure what fits your routine, ask us before choosing."}</p>
            <a href="#collections" className="outline-link">{isArabic ? "استكشف الطرازات" : isFrench ? "Découvrir les modèles" : "Explore the models"} <ArrowRight size={15} /></a>
            <div className="craft-figures"><div><b>01</b><span>{isArabic ? <>مسارك<br />اليومي</> : isFrench ? <>Vos trajets<br />habituels</> : <>Your regular<br />routes</>}</span></div><div><b>02</b><span>{isArabic ? <>مكان<br />التخزين</> : isFrench ? <>Lieu de<br />rangement</> : <>Where you’ll<br />store it</>}</span></div><div><b>03</b><span>{isArabic ? <>تفاصيل<br />مؤكدة</> : isFrench ? <>Détails<br />confirmés</> : <>Confirmed<br />details</>}</span></div></div>
          </div>
        </section>

        <section className="small-things-section page-section">
          <div className="small-things-copy"><p className="kicker">{isArabic ? "اختر ما يناسب مشاويرك" : isFrench ? "Un modèle adapté à vos trajets" : "A model for your route"}</p><h2>{isArabic ? <>مشاوير المدينة،<br /><em>على طريقتك.</em></> : isFrench ? <>Vos trajets en ville,<br /><em>à votre façon.</em></> : <>City trips,<br /><em>your way.</em></>}</h2><a href="#collections" className="underlined-link">{isArabic ? "استكشف طرازات بانكو" : isFrench ? "Découvrir les modèles Panco" : "Explore Panco models"} <ArrowRight size={15} /></a></div>
          {localizedProducts[0] ? <div className="small-things-product"><Link href={`/products/${localizedProducts[0].slug}`}><img src={localizedProducts[0].image} alt={localizedProducts[0].name} /></Link><div><span>{isArabic ? "طراز بانكو" : isFrench ? "Modèle Panco" : "Panco model"}</span><h3><Link href={`/products/${localizedProducts[0].slug}`}>{localizedProducts[0].name}</Link></h3><p>{localizedProducts[0].description}</p></div></div> : <div className="small-things-product"><img src={scooterImages.urban} alt={isArabic ? "صورة توضيحية لسكوتر بانكو أوربان" : isFrench ? "Illustration du scooter Panco Urban" : "Illustrative image of the Panco Urban scooter"} /><div><span>{isArabic ? "صورة توضيحية" : isFrench ? "Image illustrative" : "Illustrative image"}</span><h3>{isArabic ? "بانكو أوربان" : "Panco Urban"}</h3><p>{isArabic ? "صور الطرازات والأسعار مؤقتة حتى يؤكد الفريق تفاصيل الكتالوج." : isFrench ? "Photos et prix provisoires, en attente de confirmation du catalogue par l’équipe." : "Model photos and prices are illustrative pending catalog confirmation by the team."}</p></div></div>}
        </section>

        <section id="journal" className="journal-section">
          <div className="journal-article"><p className="kicker kicker--light">{isArabic ? "من مجلة بانكو" : isFrench ? "Du journal Panco" : "From the Panco journal"}</p><h2>{isArabic ? <>قبل الانطلاق،<br /><em>سلامتك أولاً.</em></> : isFrench ? <>Avant de partir,<br /><em>roulez prudemment.</em></> : <>Before you ride,<br /><em>ride safely.</em></>}</h2><p>{isArabic ? "قبل كل رحلة، اتبع دليل الشركة المصنّعة، وافحص السكوتر ومعدّات الوقاية، والتزم بقواعد المرور المحلية. إذا لاحظت مشكلة، لا تواصل القيادة واستشر الفريق." : isFrench ? "Avant chaque trajet, suivez le guide du fabricant, vérifiez le scooter et vos équipements de protection, et respectez le code de la route local. En cas de problème, arrêtez-vous et demandez conseil à l’équipe." : "Before each ride, follow the manufacturer’s guide, check the scooter and your protective equipment, and obey local traffic rules. If you notice a problem, stop riding and ask the team for advice."}</p><a href="#top" className="journal-link">{isArabic ? "اسأل فريق بانكو" : isFrench ? "Contacter l’équipe Panco" : "Ask the Panco team"} <ArrowRight size={15} /></a></div>
          <div className="journal-image"><img src={scooterImages.cityPro} alt={isArabic ? "سكوتر بانكو الكهربائي" : isFrench ? "Scooter électrique Panco" : "Panco electric scooter"} /><span>{isArabic ? "دليل بانكو / سلامة وعناية" : isFrench ? "Guide Panco / Sécurité et entretien" : "Panco guide / Safe riding & care"}</span></div>
        </section>

        <section className="newsletter-section page-section">
          <div><p className="kicker">{isArabic ? "ابقَ على تواصل" : isFrench ? "Restez informé" : "Stay in the loop"}</p><h2>{isArabic ? <>أخبار بانكو،<br /><em>من وقت لآخر.</em></> : isFrench ? <>Les nouvelles Panco,<br /><em>de temps en temps.</em></> : <>Panco updates,<br /><em>now and then.</em></>}</h2></div>
          <NewsletterSignup locale={locale} />
        </section>

        <section className="faq-section page-section">
          <div className="faq-intro"><p className="kicker">{isArabic ? "معلومات بانكو" : isFrench ? "Informations Panco" : "Panco information"}</p><h2>{isArabic ? <>أسئلة<br /><em>مدروسة.</em></> : isFrench ? <>Des questions<br /><em>réfléchies.</em></> : <>Questions,<br /><em>considered.</em></>}</h2><p>{isArabic ? <>هل تحتاج إلى شيء أكثر تحديداً؟ <Link href="/contact">تواصل مع فريق بانكو.</Link></> : isFrench ? <>Besoin de précisions ? <Link href="/contact">Contactez l’équipe Panco.</Link></> : <>Need more specific details? <Link href="/contact">Contact the Panco team.</Link></>}</p></div>
          <div className="faq-list">
            {localizedFaqItems.map((item, index) => (
              <div className={`faq-item ${openFaq === index ? "faq-item--open" : ""}`} key={item.question}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{String(index + 1).padStart(2, "0")}</span>{item.question}<ChevronDown size={18} /></button>
                {openFaq === index && <p>{item.answer}</p>}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__intro"><a className="footer-brand" href="#top"><PancoLogo variant="light" /></a><p>{isArabic ? "سكوترات كهربائية لمشاوير المدينة. استكشف الطرازات واسأل فريق بانكو عن التفاصيل المؤكدة." : isFrench ? "Des scooters électriques pour vos trajets en ville. Découvrez les modèles et demandez à l’équipe Panco les informations confirmées." : "Electric scooters for city trips. Explore the models and ask the Panco team for confirmed details."}</p></div>
        <div className="footer__links"><div><p>{isArabic ? "استكشف" : isFrench ? "Explorer" : "Explore"}</p><a href="#shop">{copy.nav.shop}</a><a href="#story">{isArabic ? "اختيار السكوتر" : isFrench ? "Choisir son scooter" : "Choosing a scooter"}</a><a href="#journal">{copy.nav.journal}</a><a href="#top">{isArabic ? "السلامة والعناية" : isFrench ? "Sécurité et entretien" : "Safety & care"}</a></div><div><p>{isArabic ? "معلومات الطلب" : isFrench ? "Informations pratiques" : "Order information"}</p><a href="#top">{isArabic ? "تكاليف التوصيل (يؤكدها الفريق)" : isFrench ? "Frais de livraison (à confirmer par l’équipe)" : "Delivery costs (confirmed by the team)"}</a><a href="#top">{isArabic ? "الدفع عند الاستلام" : isFrench ? "Paiement à la livraison" : "Cash on Delivery"}</a><a href="#top">{isArabic ? "الإرجاع" : isFrench ? "Retours" : "Returns"}</a><Link href="/contact">{isArabic ? "تواصل معنا" : isFrench ? "Contact" : "Contact"}</Link></div><div><p>{isArabic ? "تابعنا" : isFrench ? "Suivre" : "Follow"}</p><a href="#top">Instagram</a><a href="#top">Pinterest</a><a href="#top">{isArabic ? "النشرة البريدية" : isFrench ? "Newsletter" : "Newsletter"}</a></div></div>
        <div className="footer__base"><span>© 2026 Panco</span><span>{isArabic ? "تنقّل في المدينة على طريقتك." : isFrench ? "La mobilité en ville, à votre façon." : "City mobility, your way."}</span><span>{isArabic ? "الخصوصية / الشروط" : isFrench ? "Confidentialité / Conditions" : "Privacy / Terms"}</span></div>
      </footer>

      {menuOpen && <div className="mobile-menu" role="dialog" aria-modal="true"><div className="mobile-menu__head"><a className="house-mark house-mark--dark" href="#top"><PancoLogo variant="dark" /></a><button className="icon-button" type="button" onClick={() => setMenuOpen(false)} aria-label={isArabic ? "إغلاق القائمة" : "Close navigation"}><X size={20} /></button></div><nav><a href="#shop" onClick={() => setMenuOpen(false)}><span>01</span> {copy.nav.shop} <ArrowRight size={18} /></a><a href="#collections" onClick={() => setMenuOpen(false)}><span>02</span> {isArabic ? "التشكيلات" : isFrench ? "Modèles" : "Models"} <ArrowRight size={18} /></a><a href="#story" onClick={() => setMenuOpen(false)}><span>03</span> {isArabic ? "عن بانكو" : isFrench ? "À propos" : "About Panco"} <ArrowRight size={18} /></a><a href="#journal" onClick={() => setMenuOpen(false)}><span>04</span> {copy.nav.journal} <ArrowRight size={18} /></a><Link href="/contact" onClick={() => setMenuOpen(false)}><span>05</span> {isArabic ? "تواصل" : isFrench ? "Contact" : "Contact"} <ArrowRight size={18} /></Link></nav><button className="mobile-menu__search" type="button" onClick={() => { setMenuOpen(false); setSearchOpen(true); }}><Search size={17} /> {isArabic ? "ابحث في بانكو" : isFrench ? "Rechercher Panco" : "Search Panco"}</button></div>}

      {searchOpen && <div className="search-overlay" role="dialog" aria-modal="true"><button type="button" className="search-overlay__close" onClick={() => setSearchOpen(false)} aria-label={isArabic ? "إغلاق البحث" : isFrench ? "Fermer la recherche" : "Close search"}><X size={22} /></button><div><p className="kicker">{isArabic ? "ابحث في بانكو" : isFrench ? "Rechercher Panco" : "Search Panco"}</p><input autoFocus placeholder={isArabic ? "جرّب «سكوتر» أو «المدينة»" : isFrench ? "Essayez « scooter » ou « ville »" : "Try ‘scooter’ or ‘city’"} /><div className="search-suggestions"><span>{isArabic ? "مقترحات" : isFrench ? "Suggestions" : "Suggested"}</span><button onClick={() => setSearchOpen(false)}>{isArabic ? "بانكو أوربان" : "Panco Urban"}</button><button onClick={() => setSearchOpen(false)}>{isArabic ? "بانكو سيتي برو" : "Panco City Pro"}</button><button onClick={() => setSearchOpen(false)}>{isArabic ? "بانكو فولد إكس" : "Panco Fold X"}</button></div></div></div>}

      <div className={`drawer-backdrop ${cartOpen ? "drawer-backdrop--open" : ""}`} onClick={() => setCartOpen(false)} />
      <aside className={`bag-drawer ${cartOpen ? "bag-drawer--open" : ""}`} aria-label={isArabic ? "حقيبة التسوق" : isFrench ? "Sac" : "Shopping bag"}>
        <div className="bag-drawer__header"><span>{isArabic ? "حقيبتك" : isFrench ? "Votre sac" : "Your bag"} {cartCount ? `(${cartCount})` : ""}</span><button type="button" onClick={() => setCartOpen(false)} aria-label={isArabic ? "إغلاق الحقيبة" : isFrench ? "Fermer le sac" : "Close bag"}><X size={20} /></button></div>
        {cartCount && cartItem ? <div className="bag-drawer__filled"><div className="bag-item"><img src={cartItem.image} alt={cartItem.name} /><div><p>{cartItem.name}</p><small>{cartItem.category}</small><b>{cartItem.price}</b><div className="quantity"><button type="button" onClick={removeOne}><Minus size={13} /></button><span>{cartCount}</span><button type="button" onClick={() => setCartCount((count) => count + 1)}><Plus size={13} /></button></div></div></div><div className="bag-benefits"><p><Truck size={16} /> {isArabic ? "تُؤكد تكاليف التوصيل مع فريق بانكو." : isFrench ? "Les frais de livraison sont confirmés par l’équipe Panco." : "Delivery costs are confirmed by the Panco team."}</p><p><PackageCheck size={16} /> {isArabic ? "الدفع عند الاستلام متاح" : isFrench ? "Paiement à la livraison disponible" : "Cash on Delivery available"}</p></div><button type="button" className="checkout-button" onClick={openCheckout}>{isArabic ? "إتمام الطلب" : isFrench ? "Commander" : "Checkout"} <ArrowRight size={16} /></button><span className="bag-note">{isArabic ? "اختر الدفع عند الاستلام في الخطوة التالية." : isFrench ? "Choisissez le paiement à la livraison à l’étape suivante." : "Choose Cash on Delivery at the next step."}</span></div> : <div className="bag-drawer__empty"><ShoppingBag size={28} strokeWidth={1.35} /><h3>{isArabic ? "حقيبتك فارغة." : isFrench ? "Votre sac est vide." : "Your bag is empty."}</h3><p>{isArabic ? "اختر سكوتر بانكو يناسب مشاويرك." : isFrench ? "Choisissez un scooter Panco adapté à vos trajets." : "Find a Panco scooter that suits your route."}</p><button type="button" onClick={() => { setCartOpen(false); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>{isArabic ? "استكشف الطرازات" : isFrench ? "Découvrir les modèles" : "Explore the models"} <ArrowRight size={15} /></button></div>}
      </aside>

      {checkoutOpen && <div className="checkout-overlay" role="dialog" aria-modal="true" aria-label={isArabic ? "إتمام طلب الدفع عند الاستلام" : "Cash on Delivery checkout"}><div className="checkout-card"><button className="checkout-close" type="button" onClick={() => setCheckoutOpen(false)} aria-label={isArabic ? "إغلاق الطلب" : "Close checkout"}><X size={20} /></button>{orderSubmitted ? <div className="order-success"><span><Check size={26} /></span><p className="kicker">{isArabic ? "تم إرسال الطلب" : isFrench ? "Demande envoyée" : "Order request sent"}</p><h2>{isArabic ? <>سنؤكد<br /><em>تفاصيل التوصيل.</em></> : isFrench ? <>Nous confirmerons<br /><em>les détails de livraison.</em></> : <>We’ll confirm your<br /><em>delivery details.</em></>}</h2><p>{isArabic ? "أُرسل طلب الدفع عند الاستلام إلى فريق بانكو. سنتصل بك قبل الشحن." : isFrench ? "Votre demande de paiement à la livraison a été envoyée à Panco. Nous vous appellerons avant l’expédition." : "Your Panco Cash on Delivery request has been sent to the order desk. We will call before dispatch."}</p><button type="button" onClick={() => setCheckoutOpen(false)}>{isArabic ? "العودة إلى بانكو" : isFrench ? "Retour chez Panco" : "Back to Panco"} <ArrowRight size={15} /></button></div> : <form onSubmit={submitCheckout}><p className="kicker">{isArabic ? "إتمام الطلب / الخطوة 01" : isFrench ? "Commande / étape 01" : "Checkout / step 01"}</p><h2>{isArabic ? "تفاصيل التوصيل" : isFrench ? "Détails de livraison" : "Delivery details"}</h2><p className="checkout-card__intro">{isArabic ? "يُدفع المبلغ عند وصول الطلب." : isFrench ? "Le montant est collecté à la livraison." : "Your total is collected when the order is delivered."}</p><div className="checkout-fields"><label>{isArabic ? "الاسم الكامل" : isFrench ? "Nom complet" : "Full name"}<input required name="customerName" placeholder={isArabic ? "الاسم المستلم" : isFrench ? "Nom du destinataire" : "Name on the delivery"} /></label><label>{isArabic ? "رقم الهاتف" : isFrench ? "Numéro de téléphone" : "Phone number"}<input required name="phone" type="tel" placeholder={isArabic ? "لتأكيد التوصيل" : isFrench ? "Pour confirmer la livraison" : "For delivery confirmation"} /></label><label className="span-two">{isArabic ? "عنوان التوصيل" : isFrench ? "Adresse de livraison" : "Delivery address"}<input required name="address" placeholder={isArabic ? "الشارع والبناية والمنطقة" : isFrench ? "Rue, bâtiment, quartier" : "Street, building, area"} /></label><label>{isArabic ? "المدينة" : isFrench ? "Ville" : "City"}<input required name="city" placeholder={isArabic ? "مدينتك" : isFrench ? "Votre ville" : "Your city"} /></label><label>{isArabic ? "ملاحظة الطلب" : isFrench ? "Note de commande" : "Order note"}<input name="note" placeholder={isArabic ? "اختياري" : isFrench ? "Facultatif" : "Optional"} /></label></div><fieldset><legend>{isArabic ? "طريقة الدفع" : isFrench ? "Mode de paiement" : "Payment method"}</legend><label className="payment-option payment-option--selected"><input type="radio" name="payment" defaultChecked /><span><Truck size={19} /></span><div><b>{isArabic ? "الدفع عند الاستلام" : isFrench ? "Paiement à la livraison" : "Cash on Delivery"}</b><small>{isArabic ? "ادفع للمندوب عند وصول طلبك." : isFrench ? "Payez le coursier à l’arrivée de votre commande." : "Pay the courier once your order arrives."}</small></div><Check size={16} /></label><label className="payment-option payment-option--muted"><input type="radio" name="payment" disabled /><span><ShieldCheck size={19} /></span><div><b>{isArabic ? "الدفع عبر الإنترنت" : isFrench ? "Paiement en ligne" : "Pay online"}</b><small>{isArabic ? "أضف مزود دفع لاحقاً." : isFrench ? "Ajoutez un prestataire de paiement plus tard." : "Connect a payment provider later."}</small></div></label></fieldset>{submitCashOnDelivery.error && <p className="direct-order-error" role="alert">{submitCashOnDelivery.error.message}</p>}<button className="place-order" type="submit" disabled={submitCashOnDelivery.isPending}>{submitCashOnDelivery.isPending ? (isArabic ? "يجري إرسال الطلب…" : isFrench ? "Envoi de la demande…" : "Sending request…") : (isArabic ? "تقديم طلب الدفع عند الاستلام" : isFrench ? "Envoyer la demande" : "Place Cash on Delivery request")} <ArrowRight size={16} /></button><p className="checkout-footnote">{isArabic ? "يُرسل طلبك بأمان إلى فريق بانكو للتأكيد." : isFrench ? "Votre demande est envoyée de manière sécurisée à Panco pour confirmation." : "Your request is sent securely to the Panco order desk for confirmation."}</p></form>}</div></div>}
    </div>
  );
}
