/** Editable Interpanco catalog data; managed inventory in /admin overrides these defaults. */
import { scooterImages, scooterProducts } from "@shared/scooterCatalog";

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: string;
  was?: string;
  image: string;
  gallery: string[];
  swatches: string[];
  colors: { name: string; color: string; image: string }[];
  tag?: string;
  description: string;
  highlights: string[];
};

export const isUsableProductImage = (path: unknown): path is string => {
  if (typeof path !== "string" || !path.trim()) return false;
  if (path.startsWith("/panco-media/") || path.startsWith("/manus-storage/")) return true;
  try {
    const parsed = new URL(path);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

export const pancoAssetUrl = (path: string) => {
  if (path.startsWith("/panco-media/")) return path;
  if (path.startsWith("/manus-storage/panco/catalog/")) return path;
  const legacyStoragePath = "/" + ["manus", "storage"].join("-") + "/";
  if (path.startsWith(legacyStoragePath)) return path.replace(legacyStoragePath, "/panco-media/");
  try {
    const parsed = new URL(path);
    if (parsed.pathname.startsWith("/manus-storage/panco/catalog/")) return path;
    if (parsed.pathname.startsWith(legacyStoragePath)) return parsed.pathname.replace(legacyStoragePath, "/panco-media/");
  } catch {
    // Keep non-URL catalog values unchanged.
  }
  return path;
};

export const normalizeProductMedia = (product: Product): Product => {
  const image = isUsableProductImage(product.image) ? pancoAssetUrl(product.image) : "";
  const gallery = product.gallery.map(pancoAssetUrl).filter(isUsableProductImage);
  const fallback = image || gallery[0] || scooterImages.urban;
  const safeGallery = gallery.length ? gallery : [fallback];
  const colors = product.colors.length
    ? product.colors.map(color => ({ ...color, image: isUsableProductImage(color.image) ? pancoAssetUrl(color.image) : fallback }))
    : [{ name: "Standard", color: product.swatches[0] || "#343b3e", image: fallback }];
  return { ...product, image: fallback, gallery: safeGallery, colors };
};

export const catalogProducts: Product[] = scooterProducts.map(normalizeProductMedia);

export function getProduct(slug: string) {
  return catalogProducts.find(product => product.slug === slug);
}
