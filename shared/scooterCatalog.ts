/**
 * Interpanco electric-mobility starter content.
 * Model names, photos and MAD prices are illustrative, not supplier specifications.
 * Replace them in /admin with the actual stocked products before a live launch.
 * Public CDN references work on previews and independent hosts without a storage proxy.
 */
export const scooterImages = {
  hero: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/EXZTxNTZvndqGJRa.webp",
  urban: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/GoREmTnXwQjJXJEp.webp",
  cityPro: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/IFVLAACfzcbkqyVq.webp",
  foldX: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/TiuyDgFgmHZhfcPv.webp",
  cargo: "https://files.manuscdn.com/user_upload_by_module/session_file/87007131/aNNIDHGzrQwMdXff.webp",
};

export const scooterProducts = [
  {
    slug: "panco-urban", name: "Interpanco Urban", category: "Urban electric scooter", price: "2,490 MAD",
    image: scooterImages.urban, gallery: [scooterImages.urban], swatches: ["#343b3e"],
    colors: [{ name: "Graphite", color: "#343b3e", image: scooterImages.urban }],
    tag: "Preview model",
    description: "An urban electric-scooter concept for everyday journeys. Tell us about your route so we can help you choose the right model. Illustrative image and starter price; the exact equipment and availability must be confirmed before ordering.",
    highlights: ["Urban mobility selection", "Confirm range, motor and battery with our team", "Check rider weight limit and route suitability", "Illustrative model — final equipment to be confirmed"],
  },
  {
    slug: "panco-city-pro", name: "Interpanco City Pro", category: "Commuter electric scooter", price: "3,990 MAD",
    image: scooterImages.cityPro, gallery: [scooterImages.cityPro], swatches: ["#222826"],
    colors: [{ name: "Black", color: "#222826", image: scooterImages.cityPro }],
    tag: "Preview model",
    description: "A commuter-focused electric-scooter concept. Compare comfort, battery capacity and braking equipment against your daily journey. Illustrative image and starter price; specifications and availability are confirmed by the Interpanco team.",
    highlights: ["Commuter mobility selection", "Ask about braking and lighting equipment", "Confirm battery capacity and charging requirements", "Illustrative model — final equipment to be confirmed"],
  },
  {
    slug: "panco-fold-x", name: "Interpanco Fold X", category: "Folding electric scooter", price: "2,990 MAD",
    image: scooterImages.foldX, gallery: [scooterImages.foldX], swatches: ["#b3b6b3"],
    colors: [{ name: "Silver", color: "#b3b6b3", image: scooterImages.foldX }],
    tag: "Preview model",
    description: "A folding electric-scooter concept for journeys with limited storage space. Check the folded dimensions, weight and locking mechanism of the actual model before choosing. Illustrative image and starter price; final details are confirmed before dispatch.",
    highlights: ["Folding mobility selection", "Confirm actual folded size and carrying weight", "Check the manufacturer’s folding and locking instructions", "Illustrative model — final equipment to be confirmed"],
  },
  {
    slug: "panco-cargo", name: "Interpanco Cargo", category: "Utility electric scooter", price: "4,990 MAD",
    image: scooterImages.cargo, gallery: [scooterImages.cargo], swatches: ["#566257"],
    colors: [{ name: "Olive", color: "#566257", image: scooterImages.cargo }],
    tag: "Preview model",
    description: "A utility electric-scooter concept with a practical riding setup. Confirm approved accessories, load limits and local riding requirements with our team. Illustrative image and starter price; no load capacity or technical specification is implied.",
    highlights: ["Utility mobility selection", "Confirm approved accessories and load limits", "Discuss your route and storage needs with Interpanco", "Illustrative model — final equipment to be confirmed"],
  },
];
