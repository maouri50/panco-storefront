import {
  ArrowLeft,
  ArrowRight,
  Check,
  Mail,
  MessageSquareText,
  Send,
} from "lucide-react";
import { Link, useSearch } from "wouter";
import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { useLocale } from "@/contexts/LocaleContext";
import { PancoLogo } from "@/components/PancoLogo";
import { useManagedCatalog } from "@/hooks/useManagedCatalog";
import { partsFinderModels } from "@shared/partsFinderModels";

const contactCopy = {
  en: {
    eyebrow: "Interpanco customer care",
    title: "Let’s make the\nright ride simple.",
    intro:
      "For a scooter question, model details, or an order inquiry, write to the Interpanco team directly.",
    formTitle: "Send a note",
    name: "Full name",
    email: "Email address",
    phone: "Phone number",
    phonePlaceholder: "+212 …",
    topic: "Topic",
    message: "Your message",
    submit: "Send to Interpanco",
    sent: "Message received.",
    sentNote:
      "Your note has reached the Interpanco team. We’ll help confirm the model and details you asked about.",
    back: "Back to scooters",
    priceInquiry: "Price and availability",
    priceMessage: (name: string) =>
      `Please confirm the current price and availability of ${name}.`,
    partInquiry: "Spare parts and compatibility",
    partMessage: (part: string, name?: string) =>
      `Please confirm whether the ${part} fits my ${name ?? "scooter"} and whether it is currently available.`,
    topics: [
      "Order question",
      "Price and availability",
      "Model specifications",
      "Battery and riding care",
      "General inquiry",
      "Spare parts and compatibility",
    ],
  },
  fr: {
    eyebrow: "Service client Interpanco",
    title: "Choisissons\nle bon trajet.",
    intro:
      "Pour une question sur une trottinette, les détails d’un modèle ou une commande, écrivez directement à l’équipe Interpanco.",
    formTitle: "Envoyer un message",
    name: "Nom complet",
    email: "Adresse e-mail",
    phone: "Numéro de téléphone",
    phonePlaceholder: "+212 …",
    topic: "Sujet",
    message: "Votre message",
    submit: "Envoyer à Interpanco",
    sent: "Message reçu.",
    sentNote:
      "Votre message est arrivé chez Interpanco. Nous vous aiderons à confirmer le modèle et les détails demandés.",
    back: "Retour aux trottinettes",
    priceInquiry: "Prix et disponibilité",
    priceMessage: (name: string) =>
      `Veuillez confirmer le prix actuel et la disponibilité de ${name}.`,
    partInquiry: "Pièces détachées et compatibilité",
    partMessage: (part: string, name?: string) =>
      `Veuillez confirmer si la pièce ${part} est compatible avec ma trottinette ${name ?? ""} et si elle est actuellement disponible.`,
    topics: [
      "Question de commande",
      "Prix et disponibilité",
      "Spécifications du modèle",
      "Batterie et conduite",
      "Demande générale",
      "Pièces détachées et compatibilité",
    ],
  },
  ar: {
    eyebrow: "خدمة عملاء إنتر بانكو",
    title: "لنجعل اختيار\nالمشوار أسهل.",
    intro:
      "لسؤال عن سكوتر أو تفاصيل طراز أو طلب، اكتب مباشرة إلى فريق إنتر بانكو.",
    formTitle: "أرسل رسالة",
    name: "الاسم الكامل",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    phonePlaceholder: "+212 …",
    topic: "الموضوع",
    message: "رسالتك",
    submit: "إرسال إلى إنتر بانكو",
    sent: "تم استلام رسالتك.",
    sentNote:
      "وصلت رسالتك إلى فريق إنتر بانكو. سنساعدك في تأكيد الطراز والتفاصيل التي تسأل عنها.",
    back: "العودة إلى السكوترات",
    priceInquiry: "السعر والتوفر",
    priceMessage: (name: string) =>
      `يرجى تأكيد السعر الحالي ومدى توفر ${name}.`,
    partInquiry: "قطع الغيار والتوافق",
    partMessage: (part: string, name?: string) =>
      `يرجى تأكيد توافق قطعة ${part} مع ${name ?? "السكوتر"} ومدى توفرها حالياً.`,
    topics: [
      "سؤال عن طلب",
      "السعر والتوفر",
      "مواصفات الطراز",
      "البطارية والقيادة",
      "استفسار عام",
      "قطع الغيار والتوافق",
    ],
  },
} as const;

export default function Contact() {
  const { locale, direction } = useLocale();
  const copy = contactCopy[locale];
  const { products } = useManagedCatalog();
  const search = useSearch();
  const query = new URLSearchParams(search);
  const productSlug = query.get("product");
  const partFamily = query.get("part");
  const inquiryProduct = productSlug
    ? (partFamily ? partsFinderModels(products) : products).find(
        product => product.slug === productSlug
      )
    : undefined;
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState<string>(() =>
    partFamily
      ? copy.partInquiry
      : inquiryProduct
        ? copy.priceInquiry
        : copy.topics[0]
  );
  const [message, setMessage] = useState(() =>
    partFamily
      ? copy.partMessage(partFamily, inquiryProduct?.name)
      : inquiryProduct
        ? copy.priceMessage(inquiryProduct.name)
        : ""
  );
  const submit = trpc.contact.submit.useMutation({
    onSuccess: () => setSent(true),
  });

  useEffect(() => {
    if (partFamily) {
      setTopic(copy.partInquiry);
      setMessage(copy.partMessage(partFamily, inquiryProduct?.name));
    } else if (inquiryProduct) {
      setTopic(copy.priceInquiry);
      setMessage(copy.priceMessage(inquiryProduct.name));
    } else {
      setTopic(copy.topics[0]);
      setMessage("");
    }
  }, [copy, inquiryProduct?.slug, inquiryProduct?.name, partFamily]);

  const isArabic = locale === "ar";
  const isFrench = locale === "fr";

  return (
    <div className="contact-page" dir={direction}>
      <div className="contact-page__bar">
        <Link href="/">
          <ArrowLeft size={14} /> {copy.back}
        </Link>
        <span>
          {isArabic
            ? "الدفع عند الاستلام متاح"
            : isFrench
              ? "Paiement à la livraison disponible"
              : "Cash on Delivery available"}
        </span>
        <span>Interpanco / Contact</span>
      </div>
      <header className="contact-page__nav">
        <Link href="/" className="contact-page__brand">
          <PancoLogo variant="dark" />
        </Link>
        <nav>
          <Link href="/#shop">
            {isArabic ? "المتجر" : isFrench ? "Boutique" : "Shop"}
          </Link>
          <Link href="/#story">
            {isArabic
              ? "عن إنتر بانكو"
              : isFrench
                ? "À propos d’Interpanco"
                : "About Interpanco"}
          </Link>
        </nav>
      </header>
      <main className="contact-page__main">
        <section className="contact-page__intro">
          <p className="detail-kicker">{copy.eyebrow}</p>
          <h1>
            {copy.title.split("\n").map(line => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </h1>
          <p>{copy.intro}</p>
          <div className="contact-page__notes">
            <article>
              <Mail size={18} />
              <div>
                <b>
                  {isArabic
                    ? "رسالة مباشرة"
                    : isFrench
                      ? "Message direct"
                      : "Direct message"}
                </b>
                <span>
                  {isArabic
                    ? "تصل رسالتك إلى مكتب إنتر بانكو."
                    : isFrench
                      ? "Votre message arrive directement au bureau Interpanco."
                      : "Your note reaches the Interpanco desk directly."}
                </span>
              </div>
            </article>
            <article>
              <MessageSquareText size={18} />
              <div>
                <b>
                  {isArabic
                    ? "رد مدروس"
                    : isFrench
                      ? "Réponse attentive"
                      : "A considered reply"}
                </b>
                <span>
                  {isArabic
                    ? "أضف رقم طلبك إذا كنت تسأل عن طلب قائم."
                    : isFrench
                      ? "Ajoutez votre référence si votre message concerne une commande."
                      : "Include an order reference if your note concerns an existing request."}
                </span>
              </div>
            </article>
          </div>
        </section>
        <section className="contact-page__form-card">
          {sent ? (
            <div className="contact-page__success">
              <span>
                <Check size={20} />
              </span>
              <h2>{copy.sent}</h2>
              <p>{copy.sentNote}</p>
              <button type="button" onClick={() => setSent(false)}>
                {copy.formTitle} <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <form
              onSubmit={event => {
                event.preventDefault();
                const form = new FormData(event.currentTarget);
                submit.mutate({
                  customerName: String(form.get("customerName") ?? ""),
                  email: String(form.get("email") ?? ""),
                  phone: String(form.get("phone") ?? ""),
                  topic: String(form.get("topic") ?? ""),
                  message: String(form.get("message") ?? ""),
                });
              }}
            >
              <p className="contact-page__form-title">
                <Send size={15} /> {copy.formTitle}
              </p>
              <label>
                {copy.name}
                <input
                  required
                  name="customerName"
                  placeholder={copy.name}
                  autoComplete="name"
                />
              </label>
              <label>
                {copy.email}
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                />
              </label>
              <label>
                {copy.phone}
                <input
                  required={Boolean(partFamily)}
                  type="tel"
                  name="phone"
                  placeholder={copy.phonePlaceholder}
                  autoComplete="tel"
                  maxLength={40}
                  dir="ltr"
                />
              </label>
              <label>
                {copy.topic}
                <select
                  name="topic"
                  value={topic}
                  onChange={event => setTopic(event.target.value)}
                >
                  {copy.topics.map(item => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label>
                {copy.message}
                <textarea
                  required
                  name="message"
                  rows={6}
                  value={message}
                  onChange={event => setMessage(event.target.value)}
                  placeholder={
                    isArabic
                      ? "اكتب رسالتك هنا"
                      : isFrench
                        ? "Écrivez votre message ici"
                        : "Write your message here"
                  }
                />
              </label>
              {submit.error && (
                <p className="contact-page__error" role="alert">
                  {submit.error.message}
                </p>
              )}
              <button type="submit" disabled={submit.isPending}>
                {submit.isPending ? "…" : copy.submit} <ArrowRight size={15} />
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
