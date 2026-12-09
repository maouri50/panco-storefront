/**
 * Interpanco electric scooter product page:
 * split gallery / purchase ledger, model details,
 * and an explicit Cash on Delivery path without copying third-party content.
 */
import { useEffect, useState } from "react";
import { Link, useRoute, useSearch } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  Globe2,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wrench,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useManagedCatalog } from "@/hooks/useManagedCatalog";
import { useLocale } from "@/contexts/LocaleContext";
import CatalogPrice from "@/components/CatalogPrice";
import { localizeProduct, productCopy } from "@/lib/localization";
import { hasCompleteCodOrderFields } from "@/lib/codOrderForm";
import { usePromoCheckout } from "@/hooks/usePromoCheckout";
import { PricingLedger, PromoCodeField } from "@/components/PromoCodeField";
import type { OrderPricing } from "@shared/promoMoney";
import { scooterProducts } from "@shared/scooterCatalog";
import { formatOrderTotal, isOrderablePrice } from "@shared/orderMoney";
import { PancoLogo } from "@/components/PancoLogo";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { isWheelchairProduct } from "@shared/wheelchairCatalog";
import "@/productDetailResponsive.css";

const detailItems = [
  {
    title: "Specification & equipment",
    text: "The photos and starter prices are illustrative. Ask Interpanco to confirm the exact model, included equipment, battery and motor details, range, load limits, and current availability before ordering.",
  },
  {
    title: "Battery, riding & storage care",
    text: "Follow the manufacturer’s manual for charging, use, cleaning, and storage. Use only the charger specified as compatible by the manufacturer. Wear a helmet, follow local riding rules, keep the scooter away from immersion and standing water, and store it as instructed in the manual.",
  },
  {
    title: "Before your first ride",
    text: "Read the model’s manual, check the scooter and its controls, and confirm the route is permitted under local rules. For questions about a model or its equipment, contact the Interpanco team before ordering.",
  },
  {
    title: "Delivery & Cash on Delivery",
    text: "Cash on Delivery is available at checkout. We will confirm your name, delivery address, phone number, model availability, and order details before dispatch. Payment is collected once your order arrives.",
  },
];

const arabicDetailItems = [
  {
    title: "المواصفات والتجهيزات",
    text: "الصور والأسعار الأولية توضيحية. تواصل مع فريق إنتر بانكو لتأكيد الطراز والتجهيزات المرفقة وتفاصيل البطارية والمحرك والمدى وحدود الحمولة والتوفر الحالي قبل الطلب.",
  },
  {
    title: "العناية بالبطارية والقيادة والتخزين",
    text: "اتبع دليل الشركة المصنّعة للشحن والاستخدام والتنظيف والتخزين. استخدم الشاحن الذي تؤكد الشركة توافقه مع الطراز فقط. ارتدِ خوذة، واتبع القواعد المحلية للقيادة، وتجنب غمر السكوتر بالماء أو تعريضه للمياه الراكدة، وخزّنه وفقاً للدليل.",
  },
  {
    title: "قبل أول رحلة",
    text: "اقرأ دليل الطراز، وافحص السكوتر وأدوات التحكم، وتأكد من أن مسارك مسموح به وفق القواعد المحلية. لأي سؤال عن الطراز أو تجهيزاته، تواصل مع فريق إنتر بانكو قبل الطلب.",
  },
  {
    title: "التوصيل والدفع عند الاستلام",
    text: "الدفع عند الاستلام متاح عند الطلب. نؤكد الاسم والعنوان ورقم الهاتف وتوفر الطراز وتفاصيل الطلب قبل الشحن، ويُدفع المبلغ عند وصول الطلب.",
  },
];

const frenchDetailItems = [
  {
    title: "Spécifications et équipements",
    text: "Les photos et prix de départ sont illustratifs. Avant de commander, demandez à Interpanco de confirmer le modèle exact, les équipements inclus, les détails de batterie et de moteur, l’autonomie, la charge maximale et la disponibilité.",
  },
  {
    title: "Batterie, conduite et rangement",
    text: "Suivez le manuel du fabricant pour la charge, l’utilisation, le nettoyage et le rangement. Utilisez uniquement le chargeur déclaré compatible par le fabricant. Portez un casque, respectez les règles locales, évitez toute immersion ou eau stagnante et rangez la trottinette conformément au manuel.",
  },
  {
    title: "Avant le premier trajet",
    text: "Lisez le manuel du modèle, vérifiez la trottinette et ses commandes, et assurez-vous que votre itinéraire est autorisé par les règles locales. Pour toute question sur un modèle ou ses équipements, contactez l’équipe Interpanco avant de commander.",
  },
  {
    title: "Livraison et paiement",
    text: "Le paiement à la livraison est disponible à la commande. Nous confirmons votre nom, votre adresse, votre téléphone, la disponibilité du modèle et les détails de commande avant l’expédition ; le paiement est collecté à l’arrivée.",
  },
];

const wheelchairDetailCopy = {
  en: [
    { title: "Specifications & equipment", text: "The specifications shown on this page come from the supplied J&J Mobility product card. Contact Interpanco to confirm the exact version and what is included before ordering." },
    { title: "Battery & charging", text: "Check the battery type and capacity listed for this version. Follow the manufacturer’s instructions and use only a charger confirmed as compatible with the wheelchair." },
    { title: "Use & care", text: "Review the manufacturer’s instructions before use. Ask Interpanco to confirm the model’s operating guidance and service information for your needs." },
    { title: "Delivery & Cash on Delivery", text: "Cash on Delivery is available at checkout. Interpanco will confirm model availability, delivery to your city and delivery costs before dispatch." },
  ],
  fr: [
    { title: "Spécifications et équipements", text: "Les caractéristiques affichées proviennent de la carte J&J Mobility fournie. Contactez Interpanco pour confirmer la version exacte et les éléments inclus avant de commander." },
    { title: "Batterie et recharge", text: "Vérifiez le type et la capacité de batterie indiqués pour cette version. Suivez les instructions du fabricant et utilisez uniquement un chargeur déclaré compatible avec le fauteuil." },
    { title: "Utilisation et entretien", text: "Consultez les instructions du fabricant avant l’utilisation. Demandez à Interpanco les conseils d’utilisation et les informations d’entretien adaptés à vos besoins." },
    { title: "Livraison et paiement", text: "Le paiement à la livraison est disponible à la commande. Interpanco confirme la disponibilité du modèle, la livraison dans votre ville et les frais avant expédition." },
  ],
  ar: [
    { title: "المواصفات والتجهيزات", text: "المواصفات المعروضة في هذه الصفحة مأخوذة من بطاقة منتج J&J Mobility المرفقة. تواصل مع إنتر بانكو لتأكيد النسخة والتجهيزات قبل الطلب." },
    { title: "البطارية والشحن", text: "تحقق من نوع البطارية وسعتها المذكورين لهذه النسخة. اتبع تعليمات الشركة المصنّعة واستخدم شاحناً مؤكداً ومتوافقاً مع الكرسي فقط." },
    { title: "الاستخدام والعناية", text: "راجع تعليمات الشركة المصنّعة قبل الاستخدام. اسأل إنتر بانكو عن إرشادات التشغيل ومعلومات الصيانة المناسبة لاحتياجاتك." },
    { title: "التوصيل والدفع عند الاستلام", text: "الدفع عند الاستلام متاح عند الطلب. يؤكد إنتر بانكو توفر الطراز والتوصيل إلى مدينتك وتكلفته قبل الشحن." },
  ],
} as const;

type CompletedOrder = {
  orderReference: string;
  productName: string;
  productPrice: string;
  productImageUrl: string;
  color: string;
  quantity: number;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pricing: OrderPricing;
};

export default function ProductDetail() {
  const [, params] = useRoute("/products/:slug");
  const search = useSearch();
  const { products } = useManagedCatalog();
  const { locale, direction, setLocale } = useLocale();
  const isArabic = locale === "ar";
  const isFrench = locale === "fr";
  const requestedProduct = products.find(item => item.slug === params?.slug);
  const rawProduct = requestedProduct ?? products[0] ?? scooterProducts[0];
  const isWheelchair = isWheelchairProduct(rawProduct);
  const collectionPath = isWheelchair ? "/wheelchairs" : "/";
  const shopPath = isWheelchair ? "/wheelchairs" : "/#shop";
  const baseCopy = productCopy[locale];
  const copy = isWheelchair ? {
    ...baseCopy,
    back: isArabic ? "العودة إلى الكراسي المتحركة" : isFrench ? "Retour aux fauteuils roulants" : "Back to wheelchairs",
    object: isArabic ? "كرسي متحرك كهربائي من J&J Mobility" : isFrench ? "Fauteuil roulant électrique J&J Mobility" : "J&J Mobility electric wheelchair",
    noNotesBody: isArabic ? "لا توجد تقييمات منشورة لهذا الكرسي حتى الآن. ستظهر آراء العملاء الحقيقية عند توفرها." : isFrench ? "Ce fauteuil ne compte pas encore d’avis publiés. Les retours authentiques apparaîtront ici lorsqu’ils seront disponibles." : "This wheelchair has no published reviews yet. Genuine customer feedback will appear here when available.",
    related: isArabic ? "قد يناسبك أحد هذه الطرازات." : isFrench ? "Ces modèles pourraient vous convenir." : "Explore other wheelchair models.",
    viewEdit: isArabic ? "عرض كل الكراسي المتحركة" : isFrench ? "Voir tous les fauteuils roulants" : "View all wheelchairs",
    ask: isArabic ? "اسأل عن هذا الكرسي" : isFrench ? "Poser une question sur ce fauteuil" : "Ask about this wheelchair",
  } : baseCopy;
  const product = localizeProduct(rawProduct, locale);
  const priceIsConfirmed = isOrderablePrice(rawProduct.price);
  const localizedProducts = products.map(item => localizeProduct(item, locale));
  const [selectedImage, setSelectedImage] = useState(product.gallery[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [bagOpen, setBagOpen] = useState(false);
  const [directOrderOpen, setDirectOrderOpen] = useState(true);
  const [requestSent, setRequestSent] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(
    () => {
      const hasPreviewFlag =
        priceIsConfirmed &&
        import.meta.env.DEV &&
        new URLSearchParams(search).get("orderPreview") === "1";
      if (!hasPreviewFlag) return null;
      return {
        orderReference: "PA-PREVIEW",
        productName: product.name,
        productPrice: product.price,
        productImageUrl: product.image,
        color: product.colors[0]?.name ?? "Graphite",
        quantity: 1,
        customerName: "Interpanco preview",
        phone: "+212 600 000 000",
        address: "Interpanco preview address",
        city: "Marrakech",
        pricing: {
          promoCode: null,
          discountPerUnit: 0,
          discountTotal: "0 DH",
          subtotal: formatOrderTotal(rawProduct.price, 1),
          total: formatOrderTotal(rawProduct.price, 1),
          unitPrice: rawProduct.price,
        },
      };
    }
  );
  const [openDetail, setOpenDetail] = useState<number | null>(0);
  const promo = usePromoCheckout({
    productSlug: rawProduct.slug,
    price: rawProduct.price,
    quantity,
  });
  const submitCashOnDelivery = trpc.orders.submitCashOnDelivery.useMutation({
    onSuccess: (result, variables) => {
      setRequestSent(true);
      setCompletedOrder({
        ...variables,
        orderReference: result.orderReference,
        pricing: result.pricing,
      });
    },
  });

  useEffect(() => {
    setSelectedImage(product.gallery[0]);
    setSelectedColor(product.colors[0]);
  }, [
    locale,
    rawProduct.slug,
    product.gallery[0],
    product.colors[0]?.image,
    product.colors[0]?.name,
  ]);

  useEffect(() => {
    setQuantity(1);
    promo.reset();
    setCompletedOrder(null);
    setRequestSent(false);
    submitCashOnDelivery.reset();
  }, [rawProduct.slug]);

  const selectColor = (color: (typeof product.colors)[number]) => {
    setSelectedColor(color);
    setSelectedImage(color.image);
  };

  const closeCompletedOrder = () => {
    setCompletedOrder(null);
    setRequestSent(false);
    setDirectOrderOpen(false);
  };

  const successCopy = isArabic
    ? {
        reference: "مرجع الطلب",
        thanks: "شكرًا،",
        received: isWheelchair
          ? "وصل طلب الكرسي المتحرك إلى إنتر بانكو. سيتواصل فريقنا معك لتأكيد توفر الطراز وتفاصيل التوصيل."
          : "وصل طلب السكوتر إلى إنتر بانكو. سيتواصل فريقنا معك لتأكيد توفر الطراز وتفاصيل التوصيل.",
        status: "حالة الطلب",
        new: "تم استلام الطلب",
        confirm: "تأكيد إنتر بانكو",
        courier: "تسليم إلى المندوب",
        summary: "ملخص الطلب",
        variant: "اللون",
        quantity: "الكمية",
        unit: "سعر المنتج",
        subtotal: "المجموع الفرعي",
        discount: "الخصم",
        total: "المجموع",
        shipping: "وجهة التوصيل",
        contact: "قناة التواصل",
        return: "العودة إلى المنتج",
      }
    : isFrench
      ? {
          reference: "Référence de commande",
          thanks: "Merci,",
          received: isWheelchair
            ? "Votre demande pour le fauteuil roulant est arrivée chez Interpanco. Notre équipe vous contactera pour confirmer le modèle et la livraison."
            : "Votre demande pour la trottinette est arrivée chez Interpanco. Notre équipe vous contactera pour confirmer le modèle et la livraison.",
          status: "Statut de la demande",
          new: "Demande reçue",
          confirm: "Confirmation Interpanco",
          courier: "Remise au transporteur",
          summary: "Récapitulatif",
          variant: "Variante",
          quantity: "Quantité",
          unit: "Prix du produit",
          subtotal: "Sous-total",
          discount: "Réduction",
          total: "Total",
          shipping: "Destination",
          contact: "Contact",
          return: "Retour au produit",
        }
      : {
          reference: "Order reference",
          thanks: "Thank you,",
          received: isWheelchair
            ? "Your wheelchair request has reached Interpanco. Our team will contact you to confirm model availability and delivery details."
            : "Your scooter request has reached Interpanco. Our team will contact you to confirm model availability and delivery details.",
          status: "Order status",
          new: "Request received",
          confirm: "Interpanco confirmation",
          courier: "Courier hand-off",
          summary: "Order summary",
          variant: "Variant",
          quantity: "Quantity",
          unit: "Product price",
          subtotal: "Subtotal",
          discount: "Discount",
          total: "Total to pay",
          shipping: "Shipping destination",
          contact: "Contact channel",
          return: "Return to product",
        };

  if (!requestedProduct) {
    return (
      <div className="product-page" dir={direction}>
        <div className="product-page__bar">
          <Link href="/" className="product-page__back">
            <ArrowLeft size={14} /> {copy.back}
          </Link>
          <span>{copy.ledger}</span>
        </div>
        <main className="panco-order-success">
          <section className="panco-order-success__main">
            <h1>
              {isArabic
                ? "الطراز غير متاح"
                : isFrench
                  ? "Modèle introuvable"
                  : "Model not found"}
            </h1>
            <p className="panco-order-success__intro">
              {isArabic
                ? "لم نتمكن من العثور على هذا الطراز. عُد إلى قائمة السكوترات للاطلاع على المنتجات المتاحة."
                : isFrench
                  ? "Nous n’avons pas trouvé ce modèle. Revenez à la gamme pour consulter les produits disponibles."
                  : "We couldn’t find this model. Return to the scooter range to view available products."}
            </p>
            <Link href="/#shop">
              {copy.viewEdit} <ArrowRight size={15} />
            </Link>
          </section>
        </main>
      </div>
    );
  }

  if (completedOrder) {
    return (
      <div className="product-page product-page--complete" dir={direction}>
        <div className="product-page__bar">
          <Link href={collectionPath} className="product-page__back">
            <ArrowLeft size={14} /> {copy.back}
          </Link>
          <span>{priceIsConfirmed ? copy.available : copy.priceConfirm}</span>
          <span>{copy.ledger}</span>
        </div>
        <header className="product-page__nav">
          <Link href={collectionPath} className="product-page__brand">
            <PancoLogo variant="dark" />
          </Link>
          <div>
            <Link href={shopPath}>
              {isArabic ? "المتجر" : isFrench ? "Boutique" : "Shop"}
            </Link>
            <Link href="/#story">
              {isArabic
                ? "عن إنتر بانكو"
                : isFrench
                  ? "À propos d’Interpanco"
                  : "About Interpanco"}
            </Link>
            <Link href="/contact">
              {isArabic ? "تواصل" : isFrench ? "Contact" : "Contact"}
            </Link>
            <button type="button" onClick={() => setBagOpen(true)}>
              <ShoppingBag size={19} />
            </button>
          </div>
        </header>
        <main className="panco-order-success">
          <section className="panco-order-success__main">
            <div className="panco-order-success__reference">
              <span>
                <Check size={18} />
              </span>
              <p>
                {successCopy.reference} #{completedOrder.orderReference}
              </p>
            </div>
            <h1>
              {successCopy.thanks} <em>{completedOrder.customerName}.</em>
            </h1>
            <p className="panco-order-success__intro">{successCopy.received}</p>
            <div className="panco-order-status">
              <p>{successCopy.status}</p>
              <div>
                <span className="is-current">
                  <b>1</b>
                  {successCopy.new}
                </span>
                <span>
                  <b>2</b>
                  {successCopy.confirm}
                </span>
                <span>
                  <b>3</b>
                  {successCopy.courier}
                </span>
              </div>
            </div>
            <div className="panco-order-success__details">
              <article>
                <p>{successCopy.shipping}</p>
                <b>
                  {completedOrder.address}
                  <br />
                  {completedOrder.city}
                </b>
              </article>
              <article>
                <p>{successCopy.contact}</p>
                <b>
                  {completedOrder.customerName}
                  <br />
                  {completedOrder.phone}
                </b>
              </article>
            </div>
            <button type="button" onClick={closeCompletedOrder}>
              {successCopy.return} <ArrowRight size={15} />
            </button>
          </section>
          <aside className="panco-order-summary">
            <h2>{successCopy.summary}</h2>
            <div className="panco-order-summary__item">
              <img
                src={completedOrder.productImageUrl}
                alt={completedOrder.productName}
              />
              <div>
                <b>{completedOrder.productName}</b>
                <span>
                  {completedOrder.color} · ×{completedOrder.quantity}
                </span>
              </div>
            </div>
            <PricingLedger
              locale={locale}
              price={completedOrder.productPrice}
              quantity={completedOrder.quantity}
              pricing={completedOrder.pricing}
            />
          </aside>
        </main>
      </div>
    );
  }

  return (
    <div className="product-page" dir={direction}>
      <div className="product-page__bar">
        <Link href={collectionPath} className="product-page__back">
          <ArrowLeft size={14} /> {copy.back}
        </Link>
        <span>{priceIsConfirmed ? copy.available : copy.priceConfirm}</span>
        <span>{copy.ledger}</span>
      </div>
      <header className="product-page__nav">
        <Link href={collectionPath} className="product-page__brand">
          <PancoLogo variant="dark" />
        </Link>
        <div>
          <Link href={shopPath}>
            {isArabic ? "المتجر" : isFrench ? "Boutique" : "Shop"}
          </Link>
          <Link href="/#story">
            {isArabic
              ? "عن إنتر بانكو"
              : isFrench
                ? "À propos d’Interpanco"
                : "About Interpanco"}
          </Link>
          <Link href="/contact">
            {isArabic ? "تواصل" : isFrench ? "Contact" : "Contact"}
          </Link>
          {priceIsConfirmed ? (
            <button type="button" onClick={() => setBagOpen(true)}>
              <ShoppingBag size={19} /> {bagOpen ? "" : quantity}
            </button>
          ) : (
            <Link href={`/contact?product=${encodeURIComponent(product.slug)}`}>
              {copy.priceConfirm}
            </Link>
          )}
        </div>
      </header>

      <section className="mobile-product-ledger">
        <div className="mobile-product-ledger__row">
          <p>
            {product.category} / {isArabic ? "إنتر بانكو" : "Interpanco"}
          </p>
          <span>
            {isArabic ? "المنتج رقم" : isFrench ? "Produit n°" : "Product no."}{" "}
            {String(
              Math.max(
                0,
                products.findIndex(item => item.slug === product.slug)
              ) + 1
            ).padStart(2, "0")}
          </span>
        </div>
        <div>
          <h1>{product.name}</h1>
          <div>
            <CatalogPrice price={product.price} was={product.was} currentAs="b" />
            <small>
              {priceIsConfirmed ? copy.available : copy.priceConfirm}
            </small>
          </div>
        </div>
      </section>

      <main className="product-detail">
        <section className="product-detail__gallery">
          <div className="gallery-thumbs" aria-label="Product image selection">
            {product.gallery.map((image, index) => (
              <button
                type="button"
                key={`${image}-${index}`}
                className={selectedImage === image ? "is-active" : ""}
                onClick={() => setSelectedImage(image)}
              >
                <img src={image} alt={`${product.name} view ${index + 1}`} />
              </button>
            ))}
          </div>
          <div className="gallery-stage">
            <img src={selectedImage} alt={product.name} />
            <span>
              {String(product.gallery.indexOf(selectedImage) + 1).padStart(
                2,
                "0"
              )}{" "}
              / {String(product.gallery.length).padStart(2, "0")}
            </span>
          </div>
        </section>

        <aside className="product-detail__purchase">
          <nav className="breadcrumb">
            <Link href="/">
              {isArabic ? "المتجر" : isFrench ? "Boutique" : "Store"}
            </Link>
            <span>/</span>
            <Link href="/#collections">{product.category}</Link>
            <span>/</span>
            <b>{product.name}</b>
          </nav>
          <div className="product-detail__title">
            <p className="detail-kicker">{copy.object}</p>
            <h1>{product.name}</h1>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("product-details")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {copy.details} <ChevronDown size={15} />
            </button>
          </div>
          <div className="product-detail__price">
            <CatalogPrice price={product.price} was={product.was} />
            <span>{priceIsConfirmed ? copy.taxes : copy.priceConfirmNote}</span>
          </div>
          {priceIsConfirmed && (
            <div className="product-detail__availability">
              <span />
              <p>{copy.dispatch}</p>
              <small>{copy.run}</small>
            </div>
          )}

          {priceIsConfirmed && (
            <fieldset className="variant-field">
              <legend>
                {copy.color} / <b>{selectedColor.name}</b>
              </legend>
              <div>
                {product.colors.map(color => (
                  <button
                    type="button"
                    key={color.name}
                    aria-label={`${copy.color} ${color.name}`}
                    className={
                      selectedColor.name === color.name ? "is-selected" : ""
                    }
                    onClick={() => selectColor(color)}
                  >
                    <img src={color.image} alt="" />
                    <em>{color.name}</em>
                    <Check size={12} />
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          {priceIsConfirmed && (
            <div className="purchase-controls">
              <div className="detail-quantity">
                <button
                  type="button"
                  onClick={() => setQuantity(value => Math.max(1, value - 1))}
                >
                  <Minus size={14} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(value => value + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>
              <button
                type="button"
                className="detail-add"
                onClick={() => setBagOpen(true)}
              >
                {copy.add} <Plus size={15} />
              </button>
            </div>
          )}
          {priceIsConfirmed && !directOrderOpen && (
            <button
              type="button"
              className="detail-fast-order"
              onClick={() => {
                setDirectOrderOpen(true);
                setRequestSent(false);
              }}
            >
              <Truck size={17} /> {copy.order} <ArrowRight size={15} />
            </button>
          )}
          {priceIsConfirmed && directOrderOpen && (
            <section className="inline-order-card">
              <form
                onSubmit={event => {
                  event.preventDefault();
                  if (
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
                  submitCashOnDelivery.mutate({
                    productSlug: product.slug,
                    productName: rawProduct.name,
                    productPrice: rawProduct.price,
                    productImageUrl: new URL(
                      selectedColor.image,
                      window.location.origin
                    ).toString(),
                    color: selectedColor.name,
                    quantity,
                    ...(promo.promoCodeForSubmit
                      ? {
                          promoCode: promo.promoCodeForSubmit,
                          expectedPromoTotal: promo.quote!.total,
                        }
                      : {}),
                    ...fields,
                  });
                }}
              >
                <p className="inline-order-card__heading">
                  <ClipboardCheck size={15} />
                  <span>{copy.easyOrder}</span>
                </p>
                <div className="direct-order-fields">
                  <label>
                    {copy.fullName}
                    <input
                      required
                      name="customerName"
                      placeholder={
                        isArabic
                          ? "الاسم لاستلام الطلب"
                          : isFrench
                            ? "Nom du destinataire"
                            : "Enter your full name"
                      }
                    />
                  </label>
                  <label>
                    {copy.phone}
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder={
                        isArabic
                          ? "رقم الهاتف"
                          : isFrench
                            ? "Numéro de téléphone"
                            : "Phone number"
                      }
                    />
                  </label>
                  <label className="full-row">
                    {copy.address}
                    <input
                      required
                      name="address"
                      placeholder={
                        isArabic
                          ? "عنوان التسليم"
                          : isFrench
                            ? "Adresse de livraison"
                            : "Shipping address"
                      }
                    />
                  </label>
                  <label className="full-row">
                    {copy.city}
                    <input
                      required
                      name="city"
                      placeholder={
                        isArabic ? "المدينة" : isFrench ? "Ville" : "City"
                      }
                    />
                  </label>
                </div>
                <PromoCodeField
                  promo={promo}
                  locale={locale}
                  price={rawProduct.price}
                  quantity={quantity}
                />
                {submitCashOnDelivery.error && (
                  <p className="direct-order-error" role="alert">
                    {submitCashOnDelivery.error.message}
                  </p>
                )}
                <button
                  className="direct-order-submit"
                  type="submit"
                  disabled={
                    submitCashOnDelivery.isPending ||
                    !promo.canSubmit ||
                    promo.isCheckingQuote
                  }
                >
                  {submitCashOnDelivery.isPending
                    ? isArabic
                      ? "يجري إرسال الطلب…"
                      : isFrench
                        ? "Envoi de la demande…"
                        : "Sending request…"
                    : copy.confirm}{" "}
                  <Check size={15} />
                </button>
              </form>
            </section>
          )}
          {priceIsConfirmed ? (
            <div className="cod-card">
              <div>
                <PackageCheck size={20} />
                <span>
                  <b>{copy.cashTitle}</b>
                  <small>{copy.deliveryNote}</small>
                </span>
              </div>
              <p>{copy.cashBody}</p>
            </div>
          ) : (
            <>
              <Link
                className="detail-fast-order"
                href={`/contact?product=${encodeURIComponent(product.slug)}`}
              >
                {copy.priceContact} <ArrowRight size={15} />
              </Link>
              <div className="cod-card">
                <div>
                  <PackageCheck size={20} />
                  <span>
                    <b>{copy.priceConfirm}</b>
                    <small>{copy.priceConfirmNote}</small>
                  </span>
                </div>
                <p>{copy.priceConfirmNote}</p>
              </div>
            </>
          )}
          <p className="product-description">{product.description}</p>
          <ul className="product-highlights">
            {product.highlights.map(item => (
              <li key={item}>
                <Check size={14} /> {item}
              </li>
            ))}
          </ul>

          {!isWheelchair && !/accessor|accessoire|ملحق/i.test(product.category) && !/preview\s+model|illustrative/i.test(product.tag ?? "") && <Link className="parts-product-cta" href={`/trouver-mes-pieces/${encodeURIComponent(product.slug)}`}>
            <Wrench size={17} />
            <span>
              <b>{isArabic ? "ابحث عن قطع الغيار" : isFrench ? "Trouver mes pièces" : "Find spare parts"}</b>
              <small>{isArabic ? "اسأل عن التوافق والتوفر" : isFrench ? "Vérifiez la compatibilité et la disponibilité" : "Check compatibility and availability"}</small>
            </span>
            <ArrowRight size={16} />
          </Link>}

          <div id="product-details" className="detail-accordions">
            {(isWheelchair
              ? wheelchairDetailCopy[locale]
              : isArabic
                ? arabicDetailItems
                : isFrench
                  ? frenchDetailItems
                  : detailItems
            ).map((item, index) => (
              <div
                className={
                  openDetail === index
                    ? "detail-accordion detail-accordion--open"
                    : "detail-accordion"
                }
                key={item.title}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDetail(openDetail === index ? null : index)
                  }
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item.title}
                  <ChevronDown size={16} />
                </button>
                {openDetail === index && <p>{item.text}</p>}
              </div>
            ))}
          </div>
        </aside>
      </main>

      <section className="product-reviews">
        <div>
          <p className="detail-kicker">{copy.customerNotes}</p>
          <h2>
            {copy.noNotes.split("\n").map((line, index) =>
              index === 1 ? (
                <em key={line}>{line}</em>
              ) : (
                <span key={line}>
                  {line}
                  <br />
                </span>
              )
            )}
          </h2>
          <p>{copy.noNotesBody}</p>
        </div>
        <Link href="/contact" className="review-contact">
          {copy.ask} <ArrowRight size={15} />
        </Link>
      </section>

      <section className="related-section">
        <div className="related-section__head">
          <div>
            <p className="detail-kicker">
              {isArabic
                ? "سكوترات أخرى"
                : isFrench
                  ? "Autres trottinettes"
                  : "More scooters"}
            </p>
            <h2>
              {copy.related.split("\n").map((line, index) =>
                index === 1 ? (
                  <em key={line}>{line}</em>
                ) : (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                )
              )}
            </h2>
          </div>
          <Link href={shopPath}>
            {copy.viewEdit} <ArrowRight size={15} />
          </Link>
        </div>
        <div className="related-grid">
          {localizedProducts
            .filter(item => item.slug !== product.slug && isWheelchairProduct(item) === isWheelchair)
            .slice(0, 3)
            .map(item => (
              <Link
                href={`/products/${item.slug}`}
                className="related-card"
                key={item.slug}
              >
                <div>
                  <img src={item.image} alt={item.name} />
                  <span>
                    {isWheelchair
                      ? (isArabic ? "عرض الكرسي" : isFrench ? "Voir le fauteuil roulant" : "View wheelchair")
                      : isArabic ? "عرض السكوتر" : isFrench ? "Voir la trottinette" : "View scooter"}{" "}
                    <ArrowRight size={15} />
                  </span>
                </div>
                <p>{item.category}</p>
                <h3>{item.name}</h3>
                <span className="related-card__price">
                  <CatalogPrice
                    price={item.price}
                    was={item.was}
                    currentAs="b"
                  />
                </span>
              </Link>
            ))}
        </div>
      </section>
      <footer className="product-footer product-footer--full">
        <div className="product-footer__statement">
          <Link href={collectionPath}>
            <span
              className="brand-monogram brand-monogram--footer"
              aria-hidden="true"
            >
              I
            </span>{" "}
            Interpanco
          </Link>
          <p>
            {isWheelchair
              ? isArabic
                ? "كراسي متحركة كهربائية من J&J Mobility. راجع المواصفات المعروضة وتواصل معنا لتأكيد التوفر."
                : isFrench
                  ? "Fauteuils roulants électriques J&J Mobility. Consultez les caractéristiques affichées et contactez-nous pour confirmer la disponibilité."
                  : "J&J Mobility electric wheelchairs. Review the listed specifications and contact us to confirm availability."
              : isArabic
                ? "سكوترات كهربائية لمشاويرك اليومية. اختر الطراز المناسب لاحتياجاتك بعد مراجعة تفاصيله."
                : isFrench
                  ? "Des trottinettes électriques pour vos trajets quotidiens. Choisissez votre modèle après avoir vérifié ses détails."
                  : "Electric scooters for everyday journeys. Choose a model after reviewing its details."}
          </p>
          <button
            type="button"
            onClick={() =>
              setLocale(locale === "ar" ? "en" : locale === "fr" ? "en" : "ar")
            }
          >
            <Globe2 size={14} />{" "}
            {isArabic ? "English" : isFrench ? "English" : "العربية"}
          </button>
        </div>
        <div className="product-footer__links">
          <div>
            <p>{isArabic ? "استكشاف" : isFrench ? "Explorer" : "Explore"}</p>
            <Link href={shopPath}>
              {isWheelchair
                ? (isArabic ? "تسوّق الكراسي المتحركة" : isFrench ? "Voir les fauteuils roulants" : "Shop wheelchairs")
                : isArabic ? "تسوّق السكوترات" : isFrench ? "Voir les trottinettes" : "Shop scooters"}
            </Link>
            <Link href="/#story">
              {isArabic
                ? "عن إنتر بانكو"
                : isFrench
                  ? "À propos d’Interpanco"
                  : "About Interpanco"}
            </Link>
            <Link href="/#journal">
              {isArabic
                ? "ملاحظات القيادة"
                : isFrench
                  ? "Notes de conduite"
                  : "Ride notes"}
            </Link>
            <Link href="/contact">
              {isArabic
                ? "تواصل معنا"
                : isFrench
                  ? "Contacter Interpanco"
                  : "Contact Interpanco"}
            </Link>
          </div>
          <div>
            <p>
              {isArabic ? "معلومات" : isFrench ? "Informations" : "Information"}
            </p>
            <a href="#product-details">
              {isArabic
                ? "المواصفات والتجهيزات"
                : isFrench
                  ? "Spécifications et équipements"
                  : "Specifications & equipment"}
            </a>
            <a href="#product-details">
              {isArabic
                ? "العناية بالبطارية والقيادة"
                : isFrench
                  ? "Batterie et conduite"
                  : "Battery & riding care"}
            </a>
            <a href="#product-details">{copy.cashTitle}</a>
            <Link href="/admin">
              {isArabic
                ? "إدارة المنتجات"
                : isFrench
                  ? "Gestion des produits"
                  : "Product management"}
            </Link>
          </div>
        </div>
        <div className="product-footer__newsletter">
          <p>
            {isArabic
              ? "ابقَ على تواصل"
              : isFrench
                ? "Rester en contact"
                : "Stay connected"}
          </p>
          <h2>
            {isArabic
              ? "أخبار متفرقة\nمن إنتر بانكو."
              : isFrench
                ? "Quelques nouvelles\nd’Interpanco."
                : "Occasional notes\nfrom Interpanco."}
          </h2>
          <NewsletterSignup locale={locale} compact />
        </div>
        <div className="product-footer__base">
          <span>© 2026 Interpanco</span>
          <span>
            {isArabic
              ? "تنقل يومي. اختر بعناية."
              : isFrench
                ? "La mobilité au quotidien. Choisissez avec soin."
                : "Everyday mobility. Choose with care."}
          </span>
        </div>
      </footer>

      {bagOpen && (
        <div className="detail-bag-modal" role="dialog" aria-modal="true">
          <div>
            <button
              type="button"
              className="detail-bag-modal__close"
              onClick={() => setBagOpen(false)}
            >
              {locale === "ar" ? "إغلاق" : "Close"}
            </button>
            <span>
              <Check size={21} />
            </span>
            <p className="detail-kicker">{copy.added}</p>
            <h2>{product.name}</h2>
            <small>
              {selectedColor.name} / {copy.quantity} {quantity}
            </small>
            <div className="detail-bag-modal__summary">
              <img src={selectedColor.image} alt="" />
              <div>
                <b>{product.name}</b>
                <p>{selectedColor.name}</p>
                <strong>{product.price}</strong>
              </div>
            </div>
            <button
              type="button"
              className="detail-bag-modal__checkout"
              onClick={() => {
                setBagOpen(false);
                setDirectOrderOpen(true);
                setRequestSent(false);
              }}
            >
              {copy.continueCod} <ArrowRight size={15} />
            </button>
            <button
              type="button"
              className="detail-bag-modal__continue"
              onClick={() => setBagOpen(false)}
            >
              {copy.keepBrowsing}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
