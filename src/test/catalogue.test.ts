import { existsSync } from "node:fs";
import { resolve } from "node:path";
import {
  availableVariants,
  categoryLabels,
  productCatalog,
  productCategories,
  products,
  startingPrice,
} from "@/lib/products";

// The agreed initial catalogue (provisional prices). Editing prices in products.ts means
// updating this table: that is intentional, so price changes are always a conscious act.
const agreed: Record<string, { category: string; packs: Record<string, number> }> = {
  "araku-coffee-beans": {
    category: "coffee",
    packs: { "250g": 279, "500g": 499, "1kg": 949 },
  },
  "araku-ground-coffee": {
    category: "coffee",
    packs: { "250g": 249, "500g": 469, "1kg": 899 },
  },
  "south-indian-filter-coffee": { category: "coffee", packs: { "250g": 199, "500g": 379 } },
  "forest-honey": { category: "honey", packs: { "250g": 199, "500g": 369, "1kg": 699 } },
  "turmeric-powder": { category: "spices", packs: { "100g": 59, "200g": 109, "500g": 249 } },
  "black-pepper": { category: "spices", packs: { "100g": 129, "200g": 239, "500g": 549 } },
  "foxtail-millet": { category: "millets", packs: { "500g": 99, "1kg": 179, "2kg": 339 } },
};

describe("catalogue", () => {
  it("contains exactly the seven agreed products, variants and provisional prices", () => {
    expect(products.map((p) => p.id).sort()).toEqual(Object.keys(agreed).sort());
    for (const product of products) {
      const expected = agreed[product.id]!;
      expect(product.category).toBe(expected.category);
      const actual = Object.fromEntries(availableVariants(product).map((v) => [v.id, v.price]));
      expect(actual).toEqual(expected.packs);
    }
  });

  it("uses the four agreed categories, each with at least one product", () => {
    expect(productCategories.map((c) => categoryLabels[c])).toEqual([
      "Coffee",
      "Honey",
      "Spices",
      "Millets",
    ]);
    for (const category of productCategories) {
      expect(products.some((p) => p.category === category)).toBe(true);
    }
  });

  it("has unique product ids and unique variant ids per product", () => {
    const ids = productCatalog.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of productCatalog) {
      const v = p.variants.map((x) => x.id);
      expect(new Set(v).size).toBe(v.length);
    }
  });

  it("has positive integer prices and a sensible starting price", () => {
    for (const p of products) {
      for (const v of p.variants) {
        expect(Number.isInteger(v.price) && v.price > 0).toBe(true);
      }
      expect(startingPrice(p)).toBe(Math.min(...availableVariants(p).map((v) => v.price)));
    }
  });

  it("never claims unverified facts: no origin, and every image has alt text", () => {
    for (const p of products) {
      expect(p.origin).toBeUndefined();
      for (const image of p.images) expect(image.alt.trim().length).toBeGreaterThan(5);
    }
  });

  it("only references image files that exist in public/ (no broken or hotlinked images)", () => {
    for (const p of products) {
      for (const image of p.images) {
        expect(image.src.startsWith("/images/"), `${p.id}: ${image.src} must be a local path`).toBe(
          true,
        );
        expect(
          existsSync(resolve("public", image.src.slice(1))),
          `${p.id}: missing ${image.src}`,
        ).toBe(true);
      }
    }
  });

  it("keeps 'Good to know' notes free of disease, cure and similar restricted claims (FSSAI)", () => {
    // Not exhaustive; it is a tripwire so a prohibited claim is never added by accident.
    const forbidden =
      /\b(cure[sd]?|treat(s|ed|ment)?|prevent(s|ed|ion)?|heal(s|ing)?|detox\w*|immun\w*|diabet\w*|cancer|cholesterol|blood pressure|weight loss|anti-?inflammatory|antioxidant|superfood|miracle|boosts?|100% (natural|pure))\b/i;
    for (const p of products) {
      for (const note of p.goodToKnow ?? []) {
        expect(forbidden.test(note), `${p.id}: "${note}"`).toBe(false);
      }
    }
  });

  it("flags non-photographic product imagery as illustrative", () => {
    const flagged = ["forest-honey", "turmeric-powder", "black-pepper", "foxtail-millet"];
    for (const id of flagged) {
      const product = products.find((p) => p.id === id)!;
      expect(product.images.length).toBeGreaterThan(0);
      expect(
        product.images.every((image) => image.illustrative === true),
        id,
      ).toBe(true);
    }
  });
});
