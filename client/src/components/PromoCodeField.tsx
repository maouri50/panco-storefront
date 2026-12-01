import { formatOrderTotal } from "@shared/orderMoney";
import type { OrderPricing } from "@shared/promoMoney";
import type { Locale } from "@/contexts/LocaleContext";
import type { PromoCheckoutState } from "@/hooks/usePromoCheckout";
import "./PromoCodeField.css";

const labels = {
  en: {
    code: "Promo code",
    placeholder: "Enter code",
    apply: "Apply",
    remove: "Remove",
    subtotal: "Subtotal",
    discount: "Discount",
    total: "Final total",
    unit: "Unit price",
    quantity: "Quantity",
    loading: "Checking code…",
    invalid: "This code is invalid or isn’t available for this scooter. Check it or remove it to continue.",
    applyHint: "Apply this code or remove it to continue.",
  },
  fr: {
    code: "Code promo",
    placeholder: "Saisir le code",
    apply: "Appliquer",
    remove: "Retirer",
    subtotal: "Sous-total",
    discount: "Réduction",
    total: "Total final",
    unit: "Prix unitaire",
    quantity: "Quantité",
    loading: "Vérification du code…",
    invalid: "Ce code est invalide ou indisponible pour cette trottinette. Vérifiez-le ou retirez-le pour continuer.",
    applyHint: "Appliquez ce code ou retirez-le pour continuer.",
  },
  ar: {
    code: "رمز الخصم",
    placeholder: "أدخل الرمز",
    apply: "تطبيق",
    remove: "إزالة",
    subtotal: "المجموع الفرعي",
    discount: "الخصم",
    total: "الإجمالي النهائي",
    unit: "سعر الوحدة",
    quantity: "الكمية",
    loading: "جارٍ التحقق من الرمز…",
    invalid: "هذا الرمز غير صالح أو غير متاح لهذا السكوتر. تحقّق منه أو أزِله للمتابعة.",
    applyHint: "طبّق الرمز أو أزِله للمتابعة.",
  },
} as const;

export function PricingLedger({
  locale,
  price,
  quantity,
  pricing,
}: {
  locale: Locale;
  price: string;
  quantity: number;
  pricing?: OrderPricing | null;
}) {
  const copy = labels[locale];
  const subtotal = pricing?.subtotal ?? formatOrderTotal(price, quantity);
  const total = pricing?.total ?? formatOrderTotal(price, quantity);
  const unitPrice = pricing?.unitPrice ?? price;
  const discount = pricing?.discountTotal ?? "0 DH";
  const hasDiscount = Boolean(pricing?.promoCode && pricing.discountPerUnit > 0);

  return (
    <dl className="promo-pricing-ledger" aria-live="polite">
      <div>
        <dt>{copy.unit}</dt>
        <dd>{unitPrice}</dd>
      </div>
      <div>
        <dt>{copy.quantity}</dt>
        <dd>×{quantity}</dd>
      </div>
      <div>
        <dt>{copy.subtotal}</dt>
        <dd>{subtotal}</dd>
      </div>
      <div className={hasDiscount ? "promo-pricing-ledger__discount" : ""}>
        <dt>{copy.discount}{hasDiscount ? ` · ${pricing?.promoCode}` : ""}</dt>
        <dd>{hasDiscount ? `−${discount}` : discount}</dd>
      </div>
      <div className="promo-pricing-ledger__total">
        <dt>{copy.total}</dt>
        <dd>{total}</dd>
      </div>
    </dl>
  );
}

export function PromoCodeField({
  promo,
  locale,
  price,
  quantity,
}: {
  promo: PromoCheckoutState;
  locale: Locale;
  price: string;
  quantity: number;
}) {
  const copy = labels[locale];
  const hasCode = Boolean(promo.draftCode.trim() || promo.appliedCode);
  const canApply =
    Boolean(promo.draftCode.trim()) &&
    promo.isEligible &&
    !promo.isCheckingQuote &&
    (!promo.appliedCode || Boolean(promo.quoteError) || promo.codeNeedsApply);
  const invalid = Boolean(promo.quoteError && promo.appliedCode);

  return (
    <section className="promo-checkout" aria-label={copy.code}>
      <div className="promo-checkout__entry">
        <label htmlFor="checkout-promo-code">{copy.code}</label>
        <div className="promo-checkout__controls">
          <input
            id="checkout-promo-code"
            type="text"
            autoComplete="off"
            value={promo.draftCode}
            placeholder={copy.placeholder}
            aria-invalid={invalid}
            aria-describedby={
              promo.isCheckingQuote
                ? "checkout-promo-status"
                : promo.quoteError
                  ? "checkout-promo-status"
                  : promo.codeNeedsApply
                    ? "checkout-promo-status"
                    : undefined
            }
            onChange={event => promo.setDraftCode(event.target.value)}
          />
          {canApply && (
            <button
              type="button"
              onClick={promo.apply}
              disabled={!canApply}
            >
              {copy.apply}
            </button>
          )}
          {hasCode && (
            <button type="button" onClick={promo.remove}>
              {copy.remove}
            </button>
          )}
        </div>
        {(promo.isCheckingQuote || promo.quoteError || promo.codeNeedsApply) && (
          <p
            className={invalid ? "promo-checkout__message is-error" : "promo-checkout__message"}
            id="checkout-promo-status"
            role={invalid ? "alert" : "status"}
          >
            {promo.isCheckingQuote
              ? copy.loading
              : invalid
                ? copy.invalid
                : copy.applyHint}
          </p>
        )}
      </div>
      <PricingLedger
        locale={locale}
        price={price}
        quantity={quantity}
        pricing={promo.quote}
      />
    </section>
  );
}
