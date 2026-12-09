import { useState } from "react";
import { ArrowLeft, ArrowRight, Globe2 } from "lucide-react";
import { Link } from "wouter";
import { useManagedCatalog } from "@/hooks/useManagedCatalog";
import { useLocale } from "@/contexts/LocaleContext";
import { localizeProduct } from "@/lib/localization";
import { PancoLogo } from "@/components/PancoLogo";
import CatalogPrice from "@/components/CatalogPrice";
import { isWheelchairProduct } from "@shared/wheelchairCatalog";
import "@/wheelchairStorefront.css";

const copy = {
  en: {
    home: "Home", scooters: "Electric scooters", title: "Electric wheelchairs",
    intro: "Explore J&J Mobility powered wheelchairs. Each listing shows its product photo, confirmed card specifications and retail price.",
    label: "J&J Mobility collection", details: "View product details", back: "Back to Interpanco",
    empty: "Wheelchairs will appear here when their listings are published.",
    info: "Specifications shown are taken from the supplied model cards. Ask Interpanco to confirm availability and delivery details before ordering.",
  },
  fr: {
    home: "Accueil", scooters: "Trottinettes électriques", title: "Fauteuils roulants électriques",
    intro: "Découvrez les fauteuils roulants électriques J&J Mobility. Chaque fiche présente une photo, les caractéristiques indiquées sur sa carte et le prix public.",
    label: "Collection J&J Mobility", details: "Voir les détails", back: "Retour à Interpanco",
    empty: "Les fauteuils apparaîtront ici lorsque leurs fiches seront publiées.",
    info: "Les caractéristiques proviennent des cartes produit fournies. Contactez Interpanco pour confirmer la disponibilité et la livraison avant de commander.",
  },
  ar: {
    home: "الرئيسية", scooters: "السكوترات الكهربائية", title: "الكراسي المتحركة الكهربائية",
    intro: "اكتشف الكراسي المتحركة الكهربائية من J&J Mobility. تعرض كل بطاقة صورة المنتج والمواصفات الواردة في بطاقته وسعر البيع.",
    label: "تشكيلة J&J Mobility", details: "عرض تفاصيل المنتج", back: "العودة إلى إنتر بانكو",
    empty: "ستظهر الكراسي هنا بعد نشر منتجاتها.",
    info: "المواصفات المعروضة مأخوذة من بطاقات الطرازات المرفقة. تواصل مع إنتر بانكو لتأكيد التوفر والتوصيل قبل الطلب.",
  },
} as const;

export default function Wheelchairs() {
  const { products, isLoading } = useManagedCatalog();
  const { locale, direction, setLocale } = useLocale();
  const [activeLocale, setActiveLocale] = useState(locale);
  const text = copy[activeLocale];
  const items = products.filter(isWheelchairProduct).map(product => localizeProduct(product, activeLocale));

  const changeLocale = (value: "en" | "fr" | "ar") => {
    setActiveLocale(value);
    setLocale(value);
  };

  return (
    <div className="wheelchairs-page" dir={direction}>
      <header className="wheelchairs-header">
        <Link className="wheelchairs-brand" href="/" aria-label="Interpanco home"><PancoLogo variant="dark" /></Link>
        <nav aria-label="Main navigation">
          <Link href="/">{text.home}</Link>
          <Link href="/#shop">{text.scooters}</Link>
          <Link href="/wheelchairs" aria-current="page">{text.title}</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <label className="wheelchairs-language">
          <Globe2 size={15} />
          <span className="sr-only">Language</span>
          <select aria-label="Language" value={activeLocale} onChange={event => changeLocale(event.target.value as "en" | "fr" | "ar")}>
            <option value="en">EN</option><option value="fr">FR</option><option value="ar">العربية</option>
          </select>
        </label>
      </header>
      <main>
        <section className="wheelchairs-heading">
          <p className="wheelchairs-eyebrow">{text.label}</p>
          <h1>{text.title}</h1>
          <p>{text.intro}</p>
        </section>
        <section className="wheelchairs-grid" aria-label={text.title}>
          {items.map((item, index) => (
            <article className="wheelchair-card" key={item.slug}>
              <Link className="wheelchair-card__image" href={`/products/${item.slug}`} aria-label={`${text.details}: ${item.name}`}>
                <img src={item.image} alt={item.name} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
                <span>{text.details}<ArrowRight size={15} /></span>
              </Link>
              <div className="wheelchair-card__body">
                <p className="wheelchair-card__category">{item.category}</p>
                <h2><Link href={`/products/${item.slug}`}>{item.name}</Link></h2>
                <p className="wheelchair-card__description">{item.description}</p>
                <ul>
                  {item.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                </ul>
                <div className="wheelchair-card__price"><CatalogPrice price={item.price} currentAs="b" /></div>
                <Link className="wheelchair-card__link" href={`/products/${item.slug}`}>{text.details}<ArrowRight size={15} /></Link>
              </div>
            </article>
          ))}
          {!isLoading && items.length === 0 && <p className="wheelchairs-empty">{text.empty}</p>}
        </section>
        <p className="wheelchairs-note">{text.info}</p>
      </main>
      <footer className="wheelchairs-footer">
        <Link href="/"><ArrowLeft size={15} />{text.back}</Link>
        <span>© 2026 Interpanco</span>
        <Link href="/#shop">{text.scooters}<ArrowRight size={15} /></Link>
      </footer>
    </div>
  );
}
