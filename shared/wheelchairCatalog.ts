import type { Product } from "../client/src/lib/catalog";

export const WHEELCHAIR_CATEGORY = "Electric wheelchair";
export const WHEELCHAIR_CATEGORY_FR = "Fauteuil roulant électrique";
export const WHEELCHAIR_CATEGORY_AR = "كرسي متحرك كهربائي";

export const isWheelchairProduct = (product: Pick<Product, "category" | "name">): boolean =>
  /wheelchair|fauteuil\s+roulant|كرسي\s+متحرك/i.test(`${product.category} ${product.name}`);

export type WheelchairSeed = Pick<Product, "slug" | "name" | "category" | "price" | "image" | "gallery" | "swatches" | "colors" | "description" | "highlights"> & {
  displayOrder: number;
};

/** Specifications below come from the supplied J&J Mobility product cards. */
export const wheelchairSeeds: WheelchairSeed[] = [
  {
    slug: "jjw-500111-52-electric-wheelchair",
    name: "J&J Mobility JJW-500111-52",
    category: WHEELCHAIR_CATEGORY,
    price: "8,790 DH",
    image: "",
    gallery: [""],
    swatches: ["#343b3e"],
    colors: [{ name: "BMW grey · black cushion", color: "#343b3e", image: "" }],
    description: "A J&J Mobility powered wheelchair with dual 250 W motors, a 24 V 20 Ah lithium battery, a carbon-steel frame, and aluminium hubs. The supplied product card lists a net weight of 40.26 kg and a BMW-grey finish with a black cushion.",
    highlights: ["Dual motors: 2 × 250 W", "Lithium battery: 24 V · 20 Ah", "Carbon-steel frame", "Aluminium hubs", "Net weight: 40.26 kg", "BMW grey finish · black cushion"],
    displayOrder: 910,
  },
  {
    slug: "jjw-600113-electric-wheelchair",
    name: "J&J Mobility JJW-600113",
    category: WHEELCHAIR_CATEGORY,
    price: "10,990 DH",
    image: "",
    gallery: [""],
    swatches: ["#343b3e"],
    colors: [{ name: "BMW grey · black cushion", color: "#343b3e", image: "" }],
    description: "A J&J Mobility powered wheelchair with dual 250 W motors, a 20 Ah battery, an aluminium frame, and an electromagnetic brake. The supplied product card lists a net weight of 33.34 kg and a BMW-grey finish with a black cushion.",
    highlights: ["Dual motors: 2 × 250 W", "Battery capacity: 20 Ah", "Aluminium frame", "Electromagnetic brake", "Net weight: 33.34 kg", "BMW grey finish · black cushion"],
    displayOrder: 911,
  },
  {
    slug: "jjw-500311-electric-wheelchair",
    name: "J&J Mobility JJW-500311",
    category: WHEELCHAIR_CATEGORY,
    price: "6,990 DH",
    image: "",
    gallery: [""],
    swatches: ["#202020"],
    colors: [{ name: "Black · black cushion", color: "#202020", image: "" }],
    description: "A J&J Mobility powered wheelchair with dual 250 W motors and a 24 V 20 Ah lead-acid battery. Its supplied card lists a carbon-steel frame, a net weight of 35.6 kg, and a black finish with a black cushion.",
    highlights: ["Dual motors: 2 × 250 W", "Lead-acid battery: 24 V · 20 Ah", "Carbon-steel frame", "Brushed-motor controller", "Net weight: 35.6 kg", "Black finish · black cushion"],
    displayOrder: 912,
  },
  {
    slug: "jjw-500171-electric-wheelchair",
    name: "J&J Mobility JJW-500171",
    category: WHEELCHAIR_CATEGORY,
    price: "9,990 DH",
    image: "",
    gallery: [""],
    swatches: ["#21539b"],
    colors: [{ name: "Blue · black cushion", color: "#21539b", image: "" }],
    description: "A J&J Mobility powered wheelchair with dual 350 W motors, a 24 V 20 Ah lithium battery, and a carbon-steel frame. The supplied product card lists a net weight of 39.52 kg and a blue frame with a black cushion.",
    highlights: ["Dual motors: 2 × 350 W", "Lithium battery: 24 V · 20 Ah", "Carbon-steel frame", "Net weight: 39.52 kg", "Blue finish · black cushion"],
    displayOrder: 913,
  },
  {
    slug: "jjw-500111-lithium-electric-wheelchair",
    name: "J&J Mobility JJW-500111 · Lithium",
    category: WHEELCHAIR_CATEGORY,
    price: "8,290 DH",
    image: "",
    gallery: [""],
    swatches: ["#343b3e"],
    colors: [{ name: "BMW grey · black cushion", color: "#343b3e", image: "" }],
    description: "The lithium-battery version of the J&J Mobility JJW-500111. Its supplied product card lists dual 250 W motors, a 24 V 20 Ah lithium battery, a carbon-steel frame, aluminium hubs, and a net weight of 38.76 kg.",
    highlights: ["Dual motors: 2 × 250 W", "Lithium battery: 24 V · 20 Ah", "Carbon-steel frame", "Aluminium hubs", "Net weight: 38.76 kg", "BMW grey finish · black cushion"],
    displayOrder: 914,
  },
  {
    slug: "jjw-600183-electric-wheelchair",
    name: "J&J Mobility JJW-600183",
    category: WHEELCHAIR_CATEGORY,
    price: "11,900 DH",
    image: "",
    gallery: [""],
    swatches: ["#343b3e"],
    colors: [{ name: "BMW grey · black cushion", color: "#343b3e", image: "" }],
    description: "A J&J Mobility powered wheelchair with dual 250 W motors, a 20 Ah battery, an aluminium frame, and an electromagnetic brake. The supplied product card lists a net weight of 33.36 kg and a BMW-grey finish with a black cushion.",
    highlights: ["Dual motors: 2 × 250 W", "Battery capacity: 20 Ah", "Aluminium frame", "Electromagnetic brake", "Net weight: 33.36 kg", "BMW grey finish · black cushion"],
    displayOrder: 915,
  },
  {
    slug: "jjw-500113-electric-wheelchair",
    name: "J&J Mobility JJW-500113",
    category: WHEELCHAIR_CATEGORY,
    price: "9,490 DH",
    image: "",
    gallery: [""],
    swatches: ["#343b3e"],
    colors: [{ name: "BMW grey · black cushion", color: "#343b3e", image: "" }],
    description: "A J&J Mobility powered wheelchair with dual 250 W motors, a 24 V 20 Ah lithium battery, and a carbon-steel frame. The supplied product card lists a net weight of 43.26 kg and a BMW-grey finish with a black cushion.",
    highlights: ["Dual motors: 2 × 250 W", "Lithium battery: 24 V · 20 Ah", "Carbon-steel frame", "Aluminium hubs", "Net weight: 43.26 kg", "BMW grey finish · black cushion"],
    displayOrder: 916,
  },
  {
    slug: "jjw-500111-lead-acid-electric-wheelchair",
    name: "J&J Mobility JJW-500111 · Lead-acid",
    category: WHEELCHAIR_CATEGORY,
    price: "7,490 DH",
    image: "",
    gallery: [""],
    swatches: ["#343b3e"],
    colors: [{ name: "BMW grey · black cushion", color: "#343b3e", image: "" }],
    description: "The lead-acid-battery version of the J&J Mobility JJW-500111. Its supplied product card lists dual 250 W motors, a 24 V 20 Ah lead-acid battery, a carbon-steel frame, aluminium hubs, and a net weight of 47.6 kg.",
    highlights: ["Dual motors: 2 × 250 W", "Lead-acid battery: 24 V · 20 Ah", "Carbon-steel frame", "Aluminium hubs", "Net weight: 47.6 kg", "BMW grey finish · black cushion"],
    displayOrder: 917,
  },
];
