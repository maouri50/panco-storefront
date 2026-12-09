import type { Product } from "../client/src/lib/catalog";
import { isWheelchairProduct } from "./wheelchairCatalog";

export type PartsModel = Pick<Product, "slug" | "name" | "image" | "category">;

// Read-only model/photo references verified against Interpanco's public catalog,
// 2026-12-05. Not stock records, parts, prices or compatibility declarations.
// Used only when the environment has no real scooter records (e.g. preview).
export const BISON_MODEL_REFERENCES: PartsModel[] = [
  {
    slug: "bison-gt-800w", name: "Bison GT 800W", category: "ECOXTREM",
    image: "https://gffqhxi04mi7tcjr.public.blob.vercel-storage.com/panco/catalog/bison800-maroc-2-hLNsqqozVLHc6FUL9pFDyWMRzdyD6C.png",
  },
  {
    slug: "bison-gt-1000w", name: "Bison GT 1000W", category: "ECOXTREM",
    image: "https://gffqhxi04mi7tcjr.public.blob.vercel-storage.com/panco/catalog/bison1000-color1-hVMBkhpdYsmUPsnl22fO9UqVRx9P9b.jpg",
  },
];

export function partsFinderModels(products: Product[]): PartsModel[] {
  const realModels = products.filter(item => !isWheelchairProduct(item) && !/preview\s+model|illustrative|mod[eè]le\s+(?:de\s+)?d[eé]monstration/i.test(item.tag ?? "") && !/accessor|accessoire|ملحق/i.test(item.category));
  return realModels.length ? realModels : BISON_MODEL_REFERENCES;
}
