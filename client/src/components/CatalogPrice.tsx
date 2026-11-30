import { isDiscountedPrice } from "@/lib/storefrontCatalog";

type Props = {
  price: string;
  was?: string | null;
  currentAs?: "b" | "strong";
};

export default function CatalogPrice({
  price,
  was,
  currentAs: Current = "strong",
}: Props) {
  const discounted = isDiscountedPrice(price, was);
  return (
    <>
      {discounted && <del>{was}</del>}
      <Current>{price}</Current>
    </>
  );
}
