import { asc, desc, eq } from "drizzle-orm";
import { catalogItems, type CatalogItem, type InsertCatalogItem } from "../drizzle/schema";
import { getDb } from "./db";
import { scooterImages } from "../shared/scooterCatalog";

export type CatalogColor = { name: string; color: string; image: string };
export type CatalogInput = {
  slug: string;
  name: string;
  category: string;
  price: string;
  was?: string;
  image: string;
  gallery: string[];
  swatches: string[];
  colors: CatalogColor[];
  tag?: string;
  description: string;
  highlights: string[];
  published: boolean;
  displayOrder: number;
};

const parseArray = <T>(value: string, fallback: T[]): T[] => {
  try {
    const result = JSON.parse(value);
    return Array.isArray(result) ? (result as T[]) : fallback;
  } catch {
    return fallback;
  }
};

const isUsableImageReference = (value: unknown): value is string => {
  if (typeof value !== "string" || !value.trim()) return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

export const mapCatalogItem = (item: CatalogItem): CatalogInput & { id: number } => {
  const image = isUsableImageReference(item.image) ? item.image : scooterImages.urban;
  const gallery = parseArray<string>(item.galleryJson, [image]).filter(isUsableImageReference);
  const safeGallery = gallery.length ? gallery : [image];
  const swatches = parseArray<string>(item.swatchesJson, []);
  const rawColors = parseArray<CatalogColor>(item.colorsJson, []).map(color => ({
    ...color,
    image: isUsableImageReference(color?.image) ? color.image : image,
  }));
  const colors = rawColors.length ? rawColors : [{ name: "Standard", color: swatches[0] || "#343b3e", image }];
  return {
    id: item.id,
    slug: item.slug,
    name: item.name,
    category: item.category,
    price: item.price,
    was: item.was ?? undefined,
    image,
    gallery: safeGallery,
    swatches,
    colors,
    tag: item.tag ?? undefined,
    description: item.description,
    highlights: parseArray<string>(item.highlightsJson, []),
    published: item.published,
    displayOrder: item.displayOrder,
  };
};

const toValues = (item: CatalogInput): InsertCatalogItem => ({
  slug: item.slug,
  name: item.name,
  category: item.category,
  price: item.price,
  was: item.was ?? null,
  image: item.image,
  galleryJson: JSON.stringify(item.gallery),
  swatchesJson: JSON.stringify(item.swatches),
  colorsJson: JSON.stringify(item.colors),
  tag: item.tag ?? null,
  description: item.description,
  highlightsJson: JSON.stringify(item.highlights),
  published: item.published,
  displayOrder: item.displayOrder,
});

export async function listCatalogItems(publicOnly = false, strict = false) {
  const db = await getDb();
  if (!db) {
    if (strict) throw new Error("Catalog database is unavailable.");
    return [];
  }
  try {
    const rows = publicOnly
      ? await db.select().from(catalogItems).where(eq(catalogItems.published, true)).orderBy(desc(catalogItems.createdAt), asc(catalogItems.displayOrder))
      : await db.select().from(catalogItems).orderBy(asc(catalogItems.displayOrder), desc(catalogItems.createdAt));
    return rows.map(mapCatalogItem);
  } catch (error) {
    if (publicOnly && !strict) {
      console.warn("[Catalog] Public catalog unavailable; returning an empty result:", error);
      return [];
    }
    throw error;
  }
}

export async function createCatalogItem(input: CatalogInput) {
  const db = await getDb();
  if (!db) throw new Error("Catalog database is unavailable.");
  await db.insert(catalogItems).values(toValues(input));
  const [created] = await db.select().from(catalogItems).where(eq(catalogItems.slug, input.slug)).limit(1);
  if (!created) throw new Error("Catalog item could not be created.");
  return mapCatalogItem(created);
}

export async function updateCatalogItem(id: number, input: CatalogInput) {
  const db = await getDb();
  if (!db) throw new Error("Catalog database is unavailable.");
  await db.update(catalogItems).set(toValues(input)).where(eq(catalogItems.id, id));
  const [updated] = await db.select().from(catalogItems).where(eq(catalogItems.id, id)).limit(1);
  if (!updated) throw new Error("Catalog item could not be updated.");
  return mapCatalogItem(updated);
}

export async function deleteCatalogItem(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Catalog database is unavailable.");
  await db.delete(catalogItems).where(eq(catalogItems.id, id));
}

export async function seedCatalogItems(items: CatalogInput[]) {
  const db = await getDb();
  if (!db) throw new Error("Catalog database is unavailable.");
  const [existing] = await db.select({ count: catalogItems.id }).from(catalogItems).limit(1);
  if (existing?.count) return listCatalogItems();
  await db.insert(catalogItems).values(items.map(toValues));
  return listCatalogItems();
}
