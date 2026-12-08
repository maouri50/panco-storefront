import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search, Sparkles, Zap } from "lucide-react";
import { Link } from "wouter";
import { PancoLogo } from "@/components/PancoLogo";
import { useLocale } from "@/contexts/LocaleContext";
import { useManagedCatalog } from "@/hooks/useManagedCatalog";
import { partsFinderModels } from "@shared/partsFinderModels";
import "@/scooterSelector.css";

type Locale = "en" | "fr" | "ar";
const copy = {
  en: {
    back: "Back to the shop",
    eyebrow: "INTERPANCO · MODEL SELECTOR",
    title: "Which scooter do you ride?",
    intro:
      "Choose the exact model from the Interpanco shop to continue to its parts guide.",
    search: "Search by brand or model",
    searchPlaceholder: "Try Bison, KuKirin, Teverun…",
    brands: "Browse brands",
    models: "Models in our shop",
    all: "All brands",
    found: "models shown",
    empty: "No scooter matches that search.",
    emptyHint: "Try another brand or model name.",
    unavailable: "The scooter catalog is temporarily unavailable.",
    unavailableHint: "Please return to the shop and try again shortly.",
    loading: "Loading the Interpanco scooter catalog…",
    parts: "Find parts for this model",
    product: "View scooter details",
    exact: "Use the exact name and version shown on your scooter.",
    noImage: "Product photo unavailable",
    select: "Choose a scooter",
    footer:
      "Only scooters currently listed in the Interpanco shop appear here.",
  },
  fr: {
    back: "Retour à la boutique",
    eyebrow: "INTERPANCO · CHOIX DU MODÈLE",
    title: "Quel modèle conduisez-vous ?",
    intro:
      "Choisissez le modèle exact dans la boutique Interpanco pour ouvrir son guide de pièces.",
    search: "Rechercher par marque ou modèle",
    searchPlaceholder: "Essayez Bison, KuKirin, Teverun…",
    brands: "Parcourir les marques",
    models: "Modèles de notre boutique",
    all: "Toutes les marques",
    found: "modèles affichés",
    empty: "Aucune trottinette ne correspond à cette recherche.",
    emptyHint: "Essayez une autre marque ou un autre modèle.",
    unavailable:
      "Le catalogue de trottinettes est temporairement indisponible.",
    unavailableHint: "Retournez à la boutique et réessayez dans un instant.",
    loading: "Chargement du catalogue Interpanco…",
    parts: "Trouver les pièces de ce modèle",
    product: "Voir la trottinette",
    exact:
      "Utilisez le nom et la version exacts inscrits sur votre trottinette.",
    noImage: "Photo du produit indisponible",
    select: "Choisir une trottinette",
    footer:
      "Seuls les modèles actuellement publiés dans la boutique Interpanco sont affichés.",
  },
  ar: {
    back: "العودة إلى المتجر",
    eyebrow: "إنتر بانكو · اختيار الطراز",
    title: "ما طراز السكوتر الذي لديك؟",
    intro:
      "اختر الطراز الدقيق من متجر إنتر بانكو للانتقال إلى دليل قطع الغيار الخاص به.",
    search: "ابحث بالماركة أو الطراز",
    searchPlaceholder: "جرّب Bison أو KuKirin أو Teverun…",
    brands: "تصفّح الماركات",
    models: "طرازات في متجرنا",
    all: "كل الماركات",
    found: "طرازات معروضة",
    empty: "لا يوجد سكوتر يطابق بحثك.",
    emptyHint: "جرّب ماركة أو طرازاً آخر.",
    unavailable: "كتالوج السكوترات غير متاح مؤقتاً.",
    unavailableHint: "عد إلى المتجر وحاول مرة أخرى بعد قليل.",
    loading: "جارٍ تحميل كتالوج إنتر بانكو…",
    parts: "اعثر على قطع هذا الطراز",
    product: "عرض تفاصيل السكوتر",
    exact: "استخدم الاسم والإصدار الدقيقين الظاهرين على سكوترك.",
    noImage: "صورة المنتج غير متاحة",
    select: "اختر سكوترًا",
    footer: "تظهر هنا فقط السكوترات المنشورة حالياً في متجر إنتر بانكو.",
  },
} as const;

function brandOf(category: string, name: string) {
  return category && !/electric scooter|trottinette/i.test(category)
    ? category.trim().toUpperCase()
    : name.trim().split(/\s+/)[0]!.toUpperCase();
}

export default function ScooterSelector() {
  const { locale, direction } = useLocale();
  const text = copy[locale];
  const { products, isUsingManagedCatalog, isLoading } = useManagedCatalog();
  const models = useMemo(
    () => (isUsingManagedCatalog ? partsFinderModels(products) : []),
    [isUsingManagedCatalog, products]
  );
  const brands = useMemo(
    () =>
      Array.from(
        new Set(models.map(model => brandOf(model.category, model.name)))
      ).sort((a, b) => a.localeCompare(b)),
    [models]
  );
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [search, setSearch] = useState("");
  const query = search.trim().toLocaleLowerCase();
  const visibleModels = models.filter(model => {
    const brand = brandOf(model.category, model.name);
    const matchesBrand = !selectedBrand || selectedBrand === brand;
    const matchesQuery =
      !query ||
      `${brand} ${model.name} ${model.category}`
        .toLocaleLowerCase()
        .includes(query);
    return matchesBrand && matchesQuery;
  });
  const isUnavailable = !isLoading && !isUsingManagedCatalog;

  return (
    <div className="scooter-selector" dir={direction}>
      <div className="selector-topline">
        <Link href="/">
          <ArrowLeft size={15} />
          {text.back}
        </Link>
        <span>INTERPANCO / {text.select}</span>
        <Link href="/trouver-mes-pieces">
          {text.parts}
          <ArrowRight size={14} />
        </Link>
      </div>
      <header className="selector-nav">
        <Link href="/" aria-label="Interpanco home">
          <PancoLogo variant="dark" />
        </Link>
        <nav>
          <Link href="/ma-trottinette">{text.select}</Link>
          <Link href="/trouver-mes-pieces">{text.parts}</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </header>
      <main>
        <section className="selector-hero">
          <div className="selector-hero__copy">
            <p className="selector-kicker">
              <span />
              {text.eyebrow}
            </p>
            <h1>{text.title}</h1>
            <p className="selector-hero__intro">{text.intro}</p>
            <label className="selector-search">
              <Search size={19} />
              <span className="sr-only">{text.search}</span>
              <input
                type="search"
                value={search}
                onChange={event => {
                  setSearch(event.target.value);
                  setSelectedBrand("");
                }}
                placeholder={text.searchPlaceholder}
                autoComplete="off"
              />
            </label>
            <p className="selector-exact">
              <Sparkles size={14} />
              {text.exact}
            </p>
          </div>
          <div className="selector-hero__visual" aria-hidden="true">
            <div className="selector-orbit" />
            <div className="selector-hero__tile selector-hero__tile--one">
              <Zap size={34} />
              <span>INTERPANCO</span>
            </div>
            <div className="selector-hero__tile selector-hero__tile--two">
              <b>{String(models.length).padStart(2, "0")}</b>
              <span>{text.models}</span>
            </div>
            <div className="selector-hero__brandmark">
              RIDE / SELECT / REPAIR
            </div>
          </div>
        </section>

        {isLoading ? (
          <section className="selector-empty" role="status">
            <h2>{text.loading}</h2>
          </section>
        ) : isUnavailable ? (
          <section className="selector-empty">
            <h2>{text.unavailable}</h2>
            <p>{text.unavailableHint}</p>
            <Link href="/">
              {text.back}
              <ArrowRight size={15} />
            </Link>
          </section>
        ) : (
          <>
            <section
              className="selector-brands"
              aria-labelledby="selector-brands-title"
            >
              <div className="selector-section-head">
                <div>
                  <p className="selector-kicker">01 / {text.brands}</p>
                  <h2 id="selector-brands-title">{text.brands}</h2>
                </div>
                <span>{String(brands.length).padStart(2, "0")}</span>
              </div>
              <div className="selector-brand-grid">
                <button
                  type="button"
                  className={!selectedBrand ? "is-active" : ""}
                  aria-pressed={!selectedBrand}
                  onClick={() => setSelectedBrand("")}
                >
                  {text.all}
                  <small>
                    {models.length} {text.models.toLocaleLowerCase()}
                  </small>
                </button>
                {brands.map((brand, index) => (
                  <button
                    type="button"
                    className={selectedBrand === brand ? "is-active" : ""}
                    aria-pressed={selectedBrand === brand}
                    key={brand}
                    onClick={() => {
                      setSelectedBrand(brand);
                      setSearch("");
                    }}
                  >
                    <span className="selector-brand-grid__index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <b>{brand}</b>
                    <small>
                      {
                        models.filter(
                          model => brandOf(model.category, model.name) === brand
                        ).length
                      }{" "}
                      {text.models.toLocaleLowerCase()}
                    </small>
                    <ArrowRight size={15} />
                  </button>
                ))}
              </div>
            </section>

            <section
              className="selector-models"
              aria-labelledby="selector-models-title"
            >
              <div className="selector-section-head">
                <div>
                  <p className="selector-kicker">02 / {text.select}</p>
                  <h2 id="selector-models-title">
                    {selectedBrand || text.models}
                  </h2>
                </div>
                <span>{String(visibleModels.length).padStart(2, "0")}</span>
              </div>
              <p className="selector-result-count" aria-live="polite">
                {visibleModels.length} {text.found}
              </p>
              {visibleModels.length ? (
                <div className="selector-model-grid">
                  {visibleModels.map((model, index) => (
                    <article className="selector-model-card" key={model.slug}>
                      <Link
                        href={`/trouver-mes-pieces/${encodeURIComponent(model.slug)}?lang=${locale}`}
                        className="selector-model-card__image"
                      >
                        <img
                          src={model.image}
                          alt={model.name}
                          loading={index > 3 ? "lazy" : "eager"}
                          decoding="async"
                        />
                        <span>{brandOf(model.category, model.name)}</span>
                      </Link>
                      <div className="selector-model-card__body">
                        <p>{brandOf(model.category, model.name)}</p>
                        <h3>{model.name}</h3>
                        <Link
                          className="selector-model-card__parts"
                          href={`/trouver-mes-pieces/${encodeURIComponent(model.slug)}?lang=${locale}`}
                        >
                          {text.parts}
                          <ArrowRight size={15} />
                        </Link>
                        <Link
                          className="selector-model-card__product"
                          href={`/products/${encodeURIComponent(model.slug)}?lang=${locale}`}
                        >
                          {text.product}
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="selector-empty">
                  <h2>{text.empty}</h2>
                  <p>{text.emptyHint}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setSelectedBrand("");
                    }}
                  >
                    {text.all}
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </main>
      <footer className="selector-footer">
        <Link href="/">
          <PancoLogo variant="light" />
        </Link>
        <p>{text.footer}</p>
        <Link href="/trouver-mes-pieces">
          {text.parts}
          <ArrowRight size={15} />
        </Link>
      </footer>
    </div>
  );
}
