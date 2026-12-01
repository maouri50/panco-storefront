import { useEffect, useMemo, useRef, useState } from "react";
import { isOrderablePrice } from "@shared/orderMoney";
import { normalizePromoCode, type OrderPricing } from "@shared/promoMoney";
import { trpc } from "@/lib/trpc";

export type PromoCheckoutContext = {
  productSlug: string;
  price: string;
  quantity: number;
};

export type PromoCheckoutState = ReturnType<typeof usePromoCheckout>;

export function usePromoCheckout({
  productSlug,
  price,
  quantity,
}: PromoCheckoutContext) {
  const [draftCode, setDraftCode] = useState("");
  const [appliedCode, setAppliedCode] = useState("");
  const [appliedDraft, setAppliedDraft] = useState("");
  const [validatedContext, setValidatedContext] = useState<string | null>(null);
  const [quoteFailure, setQuoteFailure] = useState<{
    context: string;
    message: string;
  } | null>(null);
  const [quoteAttempt, setQuoteAttempt] = useState(0);
  const requestNumber = useRef(0);
  const currentContextRef = useRef("");
  const lastProductSlug = useRef(productSlug);

  const normalizedDraft = normalizePromoCode(draftCode);
  // Editing the code invalidates the previously applied value synchronously,
  // before an effect or a new network request has a chance to run.
  const activeCode =
    draftCode === appliedDraft && normalizedDraft && normalizedDraft === appliedCode
      ? appliedCode
      : "";
  const eligible =
    Boolean(productSlug) &&
    isOrderablePrice(price) &&
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= 9;
  const queryEnabled = Boolean(activeCode) && eligible;
  const contextKey = JSON.stringify([
    activeCode,
    productSlug,
    quantity,
    price,
  ]);
  currentContextRef.current = contextKey;

  const queryInput = useMemo(
    () => ({
      code: activeCode,
      productSlug,
      quantity,
    }),
    [activeCode, productSlug, quantity]
  );
  const quoteQuery = trpc.promoCodes.quote.useQuery(queryInput, {
    enabled: queryEnabled,
    retry: false,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
  const refetchRef = useRef(quoteQuery.refetch);
  refetchRef.current = quoteQuery.refetch;

  // The public quote API intentionally takes no price. Keep the price in this
  // local validation key and explicitly re-quote if the catalog price changes.
  // This also gates cached data during code/product/quantity revalidation.
  useEffect(() => {
    if (lastProductSlug.current !== productSlug) {
      lastProductSlug.current = productSlug;
      requestNumber.current += 1;
      setDraftCode("");
      setAppliedDraft("");
      setAppliedCode("");
      setValidatedContext(null);
      setQuoteFailure(null);
      return;
    }
    const requestContext = contextKey;
    setValidatedContext(null);
    setQuoteFailure(null);
    if (!queryEnabled) return;

    const request = ++requestNumber.current;
    void refetchRef.current().then(result => {
      if (
        request !== requestNumber.current ||
        currentContextRef.current !== requestContext
      ) {
        return;
      }
      if (result.isSuccess && result.data) {
        setValidatedContext(requestContext);
        setQuoteFailure(null);
      } else if (result.isError) {
        setQuoteFailure({
          context: requestContext,
          message: result.error.message,
        });
      }
    });
    return () => {
      if (requestNumber.current === request) requestNumber.current += 1;
    };
  }, [contextKey, quoteAttempt, queryEnabled]);

  const quoteIsCurrent =
    queryEnabled &&
    validatedContext === contextKey &&
    quoteQuery.isSuccess &&
    !quoteQuery.isFetching &&
    !quoteQuery.isError;
  const quote: OrderPricing | null = quoteIsCurrent
    ? quoteQuery.data
    : null;
  const quoteError =
    queryEnabled && quoteFailure?.context === contextKey
      ? quoteFailure.message
      : null;
  const isCheckingQuote =
    queryEnabled && !quoteError && (!quoteIsCurrent || quoteQuery.isFetching);
  const codeNeedsApply = Boolean(normalizedDraft) && !activeCode;
  const canSubmit = !normalizedDraft || Boolean(quote);

  const apply = () => {
    const code = normalizePromoCode(draftCode);
    if (!code || !eligible) return;
    setValidatedContext(null);
    setQuoteFailure(null);
    setAppliedDraft(draftCode);
    setAppliedCode(code);
    setQuoteAttempt(current => current + 1);
  };

  const remove = () => {
    setDraftCode("");
    setAppliedDraft("");
    setAppliedCode("");
    setValidatedContext(null);
    setQuoteFailure(null);
  };

  const reset = () => remove();

  return {
    draftCode,
    setDraftCode: (value: string) => setDraftCode(value),
    appliedCode,
    quote,
    quoteError,
    isCheckingQuote,
    isEligible: eligible,
    codeNeedsApply,
    canSubmit,
    promoCodeForSubmit: quote?.promoCode ?? undefined,
    apply,
    remove,
    reset,
  };
}
