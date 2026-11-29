import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const seed = JSON.parse(fs.readFileSync(path.join(root, "data/seed.json"), "utf8"));

export function publicItem(it) {
  return {
    id: it.id,
    name: it.name,
    category: it.category,
    portion: it.portion || "",
    unit: it.unit || "",
    websitePrice: it.websitePrice,
    priceMin: it.priceMin ?? null,
    priceMax: it.priceMax ?? null,
    priceNote: it.priceNote || "",
    description: it.description || "",
    dietary: it.dietary || "unspecified",
    available: it.available !== false,
    branches: it.branches || ["santosh-nagar", "vijaya-nagar"],
    bestseller: !!it.bestseller,
  };
}

export function publicMenu(menu) {
  const src = menu || { categories: seed.categories, items: seed.items };
  return {
    disclaimer: seed.site.priceDisclaimer,
    updatedAt: src.updatedAt || 0,
    categories: src.categories || seed.categories,
    items: (src.items || seed.items).map(publicItem),
  };
}

export const emptyState = {
  menu: { categories: seed.categories, items: seed.items, updatedAt: 0 },
  orders: [],
  partyEnquiries: [],
  feedback: [],
  inventory: [],
  staff: [],
  vendors: [],
  purchases: [],
  customers: [],
  expenses: [],
  authMeta: { failCount: 0, lockedUntil: 0 },
};
