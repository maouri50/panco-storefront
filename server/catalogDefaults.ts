import type { CatalogInput } from "./catalogStore";
import { scooterProducts } from "../shared/scooterCatalog";

/** Editable illustrative starter products; confirm actual inventory before launch. */
export const initialCatalogItems: CatalogInput[] = scooterProducts.map((product, index) => ({
  ...product,
  published: true,
  displayOrder: index + 1,
}));
