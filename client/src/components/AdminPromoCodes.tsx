import { trpc } from "@/lib/trpc";
import { Check, LoaderCircle, Pencil, Plus, Tag } from "lucide-react";
import { useMemo, useState } from "react";
import "./AdminPromoCodes.css";

type PromoCatalogItem = {
  id: number;
  name: string;
  price: string;
  published: boolean;
};
type PromoCode = {
  id: number;
  code: string;
  amountDh: number;
  scope: "all" | "selected";
  productIds: number[];
  active: boolean;
  createdAtMs: number;
  updatedAtMs: number;
};
type Props = { items: PromoCatalogItem[] };
type PromoInput = {
  code: string;
  amountDh: number;
  scope: "all" | "selected";
  productIds: number[];
  active: boolean;
};

const EMPTY_FORM = {
  code: "",
  amountDh: "",
  scope: "all" as "all" | "selected",
  productIds: [] as number[],
};
const normalizeCode = (value: string) => value.toUpperCase();
const validCode = (value: string) => /^[A-Z0-9_-]{2,40}$/.test(value);
const formatDh = (amount: number) => `${amount.toLocaleString("fr-MA")} DH`;
const formatDate = (timestamp: number) =>
  new Date(timestamp).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export default function AdminPromoCodes({ items }: Props) {
  const utils = trpc.useUtils();
  const query = trpc.promoCodes.list.useQuery(undefined, {
    retry: false,
  });
  const createPromo = trpc.promoCodes.create.useMutation({
    onSuccess: async () => {
      await utils.promoCodes.list.invalidate();
      setNotice("Promo code created and active.");
      clearForm();
    },
  });
  const updatePromo = trpc.promoCodes.update.useMutation({
    onSuccess: async () => {
      await utils.promoCodes.list.invalidate();
      setNotice("Promo code changes saved.");
      clearForm();
    },
  });
  const [editing, setEditing] = useState<PromoCode | null>(null);
  const [code, setCode] = useState(EMPTY_FORM.code);
  const [amountDh, setAmountDh] = useState(EMPTY_FORM.amountDh);
  const [scope, setScope] = useState<"all" | "selected">(EMPTY_FORM.scope);
  const [productIds, setProductIds] = useState<number[]>(EMPTY_FORM.productIds);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");

  function clearForm() {
    setEditing(null);
    setCode(EMPTY_FORM.code);
    setAmountDh(EMPTY_FORM.amountDh);
    setScope(EMPTY_FORM.scope);
    setProductIds(EMPTY_FORM.productIds);
    setSearch("");
  }

  const publishedItems = useMemo(() => items.filter(item => item.published), [items]);
  const filteredItems = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    return term
      ? publishedItems.filter(item => item.name.toLocaleLowerCase().includes(term))
      : publishedItems;
  }, [publishedItems, search]);
  const isPending = createPromo.isPending || updatePromo.isPending;
  const mutationError = createPromo.error ?? updatePromo.error;
  const errorMessage = query.error?.message ?? mutationError?.message;
  const canSubmit =
    validCode(code) &&
    /^\d+$/.test(amountDh) &&
    Number(amountDh) >= 100 &&
    Number(amountDh) <= 600 &&
    (scope === "all" || productIds.length > 0);

  const startEditing = (promo: PromoCode) => {
    createPromo.reset();
    updatePromo.reset();
    setNotice("");
    setEditing(promo);
    setCode(promo.code);
    setAmountDh(String(promo.amountDh));
    setScope(promo.scope);
    setProductIds([...promo.productIds]);
    setSearch("");
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit || isPending) return;
    createPromo.reset();
    updatePromo.reset();
    setNotice("");
    const input: PromoInput = {
      code: normalizeCode(code),
      amountDh: Number(amountDh),
      scope,
      productIds: scope === "all" ? [] : Array.from(new Set(productIds)),
      active: editing?.active ?? true,
    };
    if (editing) updatePromo.mutate({ id: editing.id, ...input });
    else createPromo.mutate(input);
  };

  const toggleActive = (promo: PromoCode) => {
    createPromo.reset();
    updatePromo.reset();
    setNotice("");
    updatePromo.mutate({
      id: promo.id,
      code: promo.code,
      amountDh: promo.amountDh,
      scope: promo.scope,
      productIds: promo.productIds,
      active: !promo.active,
    });
  };

  const catalogById = new Map(items.map(item => [item.id, item]));

  return (
    <section
      id="admin-promo-codes"
      className="admin-announcement admin-promo-codes"
      aria-labelledby="admin-promo-codes-title"
    >
      <div className="admin-promo-codes__intro">
        <p className="admin-eyebrow">Customer promo codes</p>
        <h2 id="admin-promo-codes-title">
          A little extra
          <br />
          <em>off the ride.</em>
        </h2>
        <p>
          Create fixed-amount codes for all published scooters or a hand-picked
          set. Codes stay active until paused.
        </p>
      </div>
      <div className="admin-promo-codes__content">
        <form className="admin-promo-codes__form" onSubmit={submit}>
          <div className="admin-promo-codes__form-head">
            <div>
              <p className="admin-eyebrow">{editing ? "Edit code" : "New code"}</p>
              <h3>{editing ? editing.code : "Set up an offer"}</h3>
            </div>
            {editing && (
              <button
                type="button"
                className="admin-promo-codes__text-button"
                onClick={() => {
                  clearForm();
                  setNotice("");
                }}
              >
                Cancel edit
              </button>
            )}
          </div>
          <fieldset disabled={isPending}>
            <label className="admin-promo-codes__field">
              Promo code
              <input
                required
                minLength={2}
                maxLength={40}
                pattern="[A-Z0-9_-]{2,40}"
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                value={code}
                onChange={event => setCode(normalizeCode(event.target.value))}
                placeholder="RIDE-50"
                aria-describedby="promo-code-hint"
              />
              <small id="promo-code-hint">2–40 characters: A–Z, 0–9, hyphen, underscore.</small>
            </label>
            <label className="admin-promo-codes__field">
              Amount off per scooter (DH)
              <input
                required
                type="number"
                inputMode="numeric"
                min="100"
                max="600"
                step="1"
                value={amountDh}
                onChange={event => setAmountDh(event.target.value)}
                placeholder="150"
              />
              <small>Any whole-DH amount from 100 to 600.</small>
            </label>
            <fieldset className="admin-promo-codes__scope">
              <legend>Applies to</legend>
              <label>
                <input
                  type="radio"
                  name="promoScope"
                  value="all"
                  checked={scope === "all"}
                  onChange={() => setScope("all")}
                />
                <span>All published scooters</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="promoScope"
                  value="selected"
                  checked={scope === "selected"}
                  onChange={() => setScope("selected")}
                />
                <span>Selected scooters</span>
              </label>
            </fieldset>
            {scope === "selected" && (
              <div className="admin-promo-codes__product-picker">
                <label className="admin-promo-codes__field" htmlFor="promo-product-search">
                  Find a scooter
                  <input
                    id="promo-product-search"
                    type="search"
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                    placeholder="Search catalog"
                  />
                </label>
                <div className="admin-promo-codes__products" role="group" aria-label="Selected scooters">
                  {filteredItems.length ? (
                    filteredItems.map(item => (
                      <label key={item.id} className="admin-promo-codes__product">
                        <input
                          type="checkbox"
                          checked={productIds.includes(item.id)}
                          onChange={event =>
                            setProductIds(current =>
                              event.target.checked
                                ? Array.from(new Set([...current, item.id]))
                                : current.filter(id => id !== item.id)
                            )
                          }
                        />
                        <span>
                          <b>{item.name}</b>
                          <small>{item.published ? item.price : `${item.price} · draft`}</small>
                        </span>
                      </label>
                    ))
                  ) : (
                    <p className="admin-promo-codes__empty">No scooters match that search.</p>
                  )}
                </div>
                <small>{productIds.length} scooter{productIds.length === 1 ? "" : "s"} selected</small>
              </div>
            )}
            <p className="admin-promo-codes__terms">
              The discount is a fixed amount per eligible scooter, multiplied by
              quantity, and is an additional reduction from its current listed
              price. Only one code can be used per order. At checkout, the amount
              must be below the current listed price of every eligible scooter.
            </p>
            <button
              type="submit"
              className="admin-primary"
              disabled={!canSubmit || isPending}
            >
              {isPending ? (
                <LoaderCircle size={15} className="admin-promo-codes__spinner" />
              ) : editing ? (
                <Check size={15} />
              ) : (
                <Plus size={15} />
              )}
              {isPending ? "Saving code…" : editing ? "Save code" : "Create promo code"}
            </button>
          </fieldset>
        </form>

        <div className="admin-promo-codes__list-wrap">
          <div className="admin-promo-codes__list-heading">
            <div>
              <p className="admin-eyebrow">Promo register</p>
              <h3>Current codes</h3>
            </div>
            <span>{query.data?.length ?? 0} total</span>
          </div>
          {notice && <p className="admin-notice" role="status">{notice}</p>}
          {errorMessage && <p className="admin-error" role="alert">{errorMessage}</p>}
          {query.isLoading ? (
            <p className="admin-promo-codes__state"><LoaderCircle size={16} className="admin-promo-codes__spinner" /> Loading promo codes…</p>
          ) : query.error ? (
            <div className="admin-promo-codes__state">
              <p>Promo codes could not be loaded.</p>
              <button type="button" className="admin-secondary" onClick={() => query.refetch()} disabled={query.isFetching}>
                {query.isFetching ? "Trying again…" : "Try again"}
              </button>
            </div>
          ) : query.data?.length ? (
            <ul className="admin-promo-codes__list">
              {query.data.map((promo: PromoCode) => {
                const scopeDescription =
                  promo.scope === "all"
                    ? "All published scooters"
                    : promo.productIds
                        .map(id => catalogById.get(id)?.name ?? `Scooter #${id}`)
                        .join(", ") || "No scooters selected";
                return (
                  <li key={promo.id} className={!promo.active ? "is-paused" : ""}>
                    <div className="admin-promo-codes__code-row">
                      <span className="admin-promo-codes__code"><Tag size={14} /> {promo.code}</span>
                      <span className={`admin-promo-codes__status ${promo.active ? "is-active" : "is-paused"}`}>
                        {promo.active ? "Active" : "Paused"}
                      </span>
                    </div>
                    <p className="admin-promo-codes__amount">{formatDh(promo.amountDh)} <small>off each</small></p>
                    <p className="admin-promo-codes__scope">{scopeDescription}</p>
                    <p className="admin-promo-codes__date">Updated {formatDate(promo.updatedAtMs)}</p>
                    <div className="admin-promo-codes__actions">
                      <button
                        type="button"
                        className="admin-secondary"
                        onClick={() => startEditing(promo)}
                        disabled={isPending}
                      >
                        <Pencil size={14} /> Edit
                      </button>
                      <button
                        type="button"
                        className={promo.active ? "admin-promo-codes__pause" : "admin-secondary"}
                        onClick={() => toggleActive(promo)}
                        disabled={isPending}
                        aria-label={`${promo.active ? "Pause" : "Reactivate"} ${promo.code}`}
                      >
                        {updatePromo.isPending && updatePromo.variables?.id === promo.id
                          ? "Saving…"
                          : promo.active
                            ? "Pause code"
                            : "Reactivate"}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="admin-promo-codes__state admin-promo-codes__state--empty">
              <Tag size={21} />
              <p>No promo codes yet.</p>
              <small>Create one here; it will not affect catalog prices.</small>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
