import { useEffect, useState } from "react";
import { Percent, RotateCcw } from "lucide-react";
import {
  calculateCatalogDiscount,
  DISCOUNT_PERCENTAGES,
  removeCatalogDiscount,
  type DiscountPercentage,
  type DiscountTarget,
} from "@shared/catalogDiscount";
import "./AdminDiscounts.css";

type DiscountItem = {
  id: number;
  name: string;
  price: string;
  was?: string | null;
  published: boolean;
};
type Props = {
  items: DiscountItem[];
  selectedId?: number;
  busy: boolean;
  pending: boolean;
  notice: string;
  error?: string;
  onApply: (input: {
    target: DiscountTarget;
    percentage: 0 | DiscountPercentage;
  }) => void;
};

export default function AdminDiscounts({
  items,
  selectedId,
  busy,
  pending,
  notice,
  error,
  onApply,
}: Props) {
  const [percentage, setPercentage] = useState<DiscountPercentage>(10);
  const [targetValue, setTargetValue] = useState(
    selectedId ? String(selectedId) : ""
  );
  useEffect(() => {
    if (selectedId) setTargetValue(String(selectedId));
  }, [selectedId]);
  const selected =
    targetValue === "all"
      ? items.filter(item => item.published)
      : items.filter(item => String(item.id) === targetValue);
  const preview = selected.map(item => ({
    item,
    change: calculateCatalogDiscount(item, percentage),
  }));
  const eligible = preview.filter(row => row.change !== null);
  const removable = selected.filter(
    item => removeCatalogDiscount(item) !== null
  );
  const target: DiscountTarget | null =
    targetValue === "all"
      ? { scope: "all" }
      : selected.length === 1
        ? { scope: "one", id: selected[0].id }
        : null;

  return (
    <section
      id="admin-discounts"
      className="admin-announcement admin-discounts"
      aria-labelledby="admin-discounts-title"
    >
      <div>
        <p className="admin-eyebrow">Automatic discounts</p>
        <h2 id="admin-discounts-title">
          Choose a discount.
          <br />
          <em>We do the maths.</em>
        </h2>
        <p>
          Choose one scooter or all scooters, then apply 1%–10% or 20%–70% off.
          The original price is crossed out beside the new price on your website.
        </p>
      </div>
      <form
        onSubmit={event => {
          event.preventDefault();
          if (target && eligible.length) onApply({ target, percentage });
        }}
      >
        <fieldset disabled={busy}>
          <legend className="admin-eyebrow">Discount percentage</legend>
          <div
            className="admin-discounts__percentages"
            role="radiogroup"
            aria-label="Discount percentage"
          >
            {DISCOUNT_PERCENTAGES.map(value => (
              <label
                key={value}
                className={percentage === value ? "is-selected" : ""}
              >
                <input
                  type="radio"
                  name="discountPercentage"
                  value={value}
                  checked={percentage === value}
                  onChange={() => setPercentage(value)}
                />
                <span>{value}%</span>
              </label>
            ))}
          </div>
          <label className="admin-discounts__target">
            Apply to
            <select
              value={targetValue}
              onChange={event => setTargetValue(event.target.value)}
              aria-label="Discount target"
              required
            >
              <option value="" disabled>
                Choose a scooter or all scooters
              </option>
              <option value="all">
                All published scooters (
                {items.filter(item => item.published).length}) — drafts excluded
              </option>
              {items.map(item => (
                <option key={item.id} value={String(item.id)}>
                  {item.name} — {item.price}
                  {item.published ? "" : " (draft)"}
                </option>
              ))}
            </select>
          </label>
          {selected.length > 0 && (
            <div className="admin-discounts__preview" aria-live="polite">
              <p>
                Preview: {percentage}% off · {eligible.length} scooter
                {eligible.length === 1 ? "" : "s"}
              </p>
              <ul>
                {preview.map(({ item, change }) => (
                  <li key={item.id}>
                    <span>{item.name}</span>
                    {change ? (
                      <div>
                        <del>{change.was}</del>
                        <strong>{change.price}</strong>
                      </div>
                    ) : (
                      <small>
                        Skipped — price not confirmed or unsupported
                      </small>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="admin-discounts__help">
            Unconfirmed prices are skipped. Changing the percentage replaces the
            discount from the original price; it does not stack discounts.
            Remove discount restores the original price.
          </p>
          <div className="admin-announcement__actions">
            <button
              className="admin-primary"
              type="submit"
              disabled={busy || !target || eligible.length === 0}
            >
              <Percent size={15} />
              {pending
                ? "Saving prices…"
                : targetValue === "all"
                  ? `Apply ${percentage}% to all eligible scooters`
                  : `Apply ${percentage}% discount`}
            </button>
            <button
              className="admin-secondary"
              type="button"
              disabled={busy || !target || removable.length === 0}
              onClick={() => {
                if (target) onApply({ target, percentage: 0 });
              }}
            >
              <RotateCcw size={15} /> Remove discount
            </button>
          </div>
        </fieldset>
        {notice && (
          <p className="admin-notice" role="status">
            {notice}
          </p>
        )}
        {error && (
          <p className="admin-error" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
