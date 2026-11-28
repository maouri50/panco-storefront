/** Return true only for a plain, positive display price (optionally prefixed or suffixed by a currency). */
export function isOrderablePrice(price: string): boolean {
  if (typeof price !== "string") return false;
  const value = price.trim();
  const match = value.match(/^(?:(?:MAD|\$)\s*)?(\d(?:[\d\s\u00a0\u202f.,]*\d)?)(?:\s*(?:MAD|DH|د\.م\.|\$))?$/i);
  if (!match) return false;

  let numeric = match[1]!.replace(/[\s\u00a0\u202f]/g, "");
  const comma = numeric.lastIndexOf(",");
  const dot = numeric.lastIndexOf(".");
  if (comma !== -1 && dot !== -1) {
    const decimal = comma > dot ? "," : ".";
    const grouping = decimal === "," ? "." : ",";
    numeric = numeric.split(grouping).join("").replace(decimal, ".");
  } else if (comma !== -1 || dot !== -1) {
    const separator = comma !== -1 ? "," : ".";
    const parts = numeric.split(separator);
    const grouped = parts[0]!.length >= 1 && parts[0]!.length <= 3 && parts.slice(1).every(part => part.length === 3);
    numeric = grouped ? parts.join("") : parts.length === 2 ? parts.join(".") : "invalid";
  }
  if (!/^\d+(\.\d+)?$/.test(numeric)) return false;
  const amount = Number(numeric);
  return Number.isFinite(amount) && amount > 0;
}

/** Parse conventional grouped/decimal display prices without treating 2,490 as 2.49. */
export function formatOrderTotal(price: string, quantity: number): string {
  const match = price.match(/^(\D*?)(\d(?:[\d\s\u00a0\u202f.,]*\d)?)([^\d]*)$/);
  if (!match || !Number.isInteger(quantity) || quantity < 1) return `${price} × ${quantity}`;
  const [, prefix, raw, suffix] = match;
  let numeric = raw.replace(/[\s\u00a0\u202f]/g, "");
  const comma = numeric.lastIndexOf(",");
  const dot = numeric.lastIndexOf(".");
  if (comma !== -1 && dot !== -1) {
    const decimal = comma > dot ? "," : ".";
    const grouping = decimal === "," ? "." : ",";
    numeric = numeric.split(grouping).join("").replace(decimal, ".");
  } else if (comma !== -1 || dot !== -1) {
    const separator = comma !== -1 ? "," : ".";
    const parts = numeric.split(separator);
    const grouped = parts[0].length >= 1 && parts[0].length <= 3 && parts.slice(1).every(part => part.length === 3);
    numeric = grouped ? parts.join("") : parts.length === 2 ? parts.join(".") : "invalid";
  }
  if (!/^\d+(\.\d+)?$/.test(numeric)) return `${price} × ${quantity}`;
  const total = Number(numeric) * quantity;
  if (!Number.isFinite(total)) return `${price} × ${quantity}`;
  return `${prefix}${total.toFixed(Number.isInteger(total) ? 0 : 2)}${suffix}`;
}
