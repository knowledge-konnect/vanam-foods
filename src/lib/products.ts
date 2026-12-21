// ---------------------------------------------------------------------------------------------
// VANAM catalogue: the single place to edit categories, products, variants, prices, copy and
// images. Nothing else in the storefront hard-codes product data.
//
//  • To change a price / pack size → edit that product's `variants`.
//  • To hide a product or a single pack → set `available: false`.
//  • To add a photo → add `{ src, alt }` to the product's `images` (first image is the primary).
//    Products with no `images` show a neutral "photo coming soon" tile instead of a stock photo.
//  • Only put facts here that have been confirmed. `origin` and `details` are optional on purpose.
// ---------------------------------------------------------------------------------------------

// `illustrative: true` marks an image that is NOT a photograph of the actual VANAM product (for
// example a free-licence stock photograph used until real product photos exist). The storefront shows an "Illustrative image" tag on it. Remove the
// flag only when the image is a real photograph of the real product.
export type ProductImage = { src: string; alt: string; illustrative?: boolean };

// ----- Categories ---------------------------------------------------------------------------
export type ProductCategory = "coffee" | "honey" | "spices" | "millets";
type CategoryConfig = {
  label: string;
  /** One factual line about the category. */
  note: string;
  image?: ProductImage;
};

export const categoryConfig: Record<ProductCategory, CategoryConfig> = {
  coffee: {
    label: "Coffee",
    note: "Whole beans, ground coffee and South Indian filter coffee.",
    // Imagery for the home "Shop by category" card. No `image` → a text-only card.
    image: { src: "/images/products/roasted-beans-pile.webp", alt: "Roasted coffee beans" },
  },
  honey: { label: "Honey", note: "Forest honey in 250g, 500g and 1kg packs." },
  spices: {
    label: "Spices",
    note: "Turmeric and black pepper for everyday cooking.",
  },
  millets: { label: "Millets", note: "Foxtail millet, a whole grain." },
};

// Order here is the order of filters, home category cards and the "All" product listing.
export const productCategories = Object.keys(categoryConfig) as ProductCategory[];
export const categoryLabels = Object.fromEntries(
  productCategories.map((id) => [id, categoryConfig[id].label]),
) as Record<ProductCategory, string>;
export const categoryNotes = Object.fromEntries(
  productCategories.map((id) => [id, categoryConfig[id].note]),
) as Record<ProductCategory, string>;
export const categoryImages: Partial<Record<ProductCategory, ProductImage>> = Object.fromEntries(
  productCategories.flatMap((id) => {
    const image = categoryConfig[id].image;
    return image ? [[id, image]] : [];
  }),
);

// ----- Products -----------------------------------------------------------------------------
export type ProductVariant = { id: string; label: string; price: number; available: boolean };
export type Product = {
  id: string; // also the URL slug: /product/<id>
  name: string;
  category: ProductCategory;
  format?: string;
  available: boolean;
  description: string;
  variants: ProductVariant[];
  images: ProductImage[];
  imageClass?: string;
  origin?: string;
  details?: { label: string; value: string }[];
  /**
   * "Good to know" notes shown on the product page. Keep to general ingredient facts, culinary use
   * and safety notes. Do NOT add claims that a food prevents, treats or cures a disease, or boosts
   * immunity, detoxifies, aids weight loss etc.: these are prohibited or tightly restricted under
   * the FSSAI Advertising and Claims Regulations, 2018. Have every line reviewed before launch.
   */
  goodToKnow?: string[];
  /** How to use or brew it. General culinary guidance only. */
  usage?: string[];
  /** Storage guidance. Only add lines that have been confirmed. */
  storage?: string[];
};

const coffeeNotes = [
  "Coffee naturally contains caffeine. Most adults are advised to keep caffeine intake moderate; if you are pregnant, breastfeeding or sensitive to caffeine, check with your doctor.",
  "Coffee also contains plant compounds such as chlorogenic acids, which contribute to its flavour and aroma.",
];

// PROVISIONAL PRICES (₹): agreed initial catalogue, to be confirmed before launch.
export const productCatalog: Product[] = [
  {
    id: "araku-coffee-beans",
    name: "Araku Coffee Beans",
    category: "coffee",
    format: "Whole beans",
    available: true,
    description: "Whole roasted coffee beans. Grind them to suit your chosen brewing method.",
    variants: [
      { id: "250g", label: "250g", price: 279, available: true },
      { id: "500g", label: "500g", price: 499, available: true },
      { id: "1kg", label: "1kg", price: 949, available: true },
    ],
    images: [
      {
        src: "/images/products/roasted-beans-macro.webp",
        alt: "Close view of freshly roasted whole coffee beans",
      },
      { src: "/images/products/roasted-beans-pile.webp", alt: "Whole coffee beans in a pile" },
      { src: "/images/why/grinding-beans.webp", alt: "Coffee beans being prepared for grinding" },
    ],
    imageClass: "beans",
    details: [
      { label: "Brewing", value: "Grind the beans to suit your brewing equipment and method." },
    ],
    usage: [
      "Grind the beans to suit your brewing equipment and method.",
      "Whole beans keep their aroma best when ground just before brewing.",
    ],
    goodToKnow: [...coffeeNotes],
  },
  {
    id: "araku-ground-coffee",
    name: "Araku Ground Coffee",
    category: "coffee",
    format: "Ground coffee",
    available: true,
    description: "General-purpose ground coffee.",
    variants: [
      { id: "250g", label: "250g", price: 249, available: true },
      { id: "500g", label: "500g", price: 469, available: true },
      { id: "1kg", label: "1kg", price: 899, available: true },
    ],
    images: [
      { src: "/images/products/ground-coffee-bowl.webp", alt: "Freshly ground coffee in a bowl" },
      {
        src: "/images/story/preparing-filter-coffee.webp",
        alt: "Ground coffee being measured for brewing",
      },
    ],
    imageClass: "powder",
    details: [{ label: "Form", value: "Ground coffee, general-purpose grind" }],
    usage: ["A general-purpose grind: choose a brewing method from the coffee guide."],
    storage: ["Store in an airtight container away from heat, light and moisture."],
    goodToKnow: [...coffeeNotes],
  },
  {
    id: "south-indian-filter-coffee",
    name: "South Indian Filter Coffee",
    category: "coffee",
    format: "South Indian filter coffee",
    available: true,
    description: "Coffee powder intended for traditional South Indian filter coffee preparation.",
    variants: [
      { id: "250g", label: "250g", price: 199, available: true },
      { id: "500g", label: "500g", price: 379, available: true },
    ],
    images: [
      {
        src: "/images/brewing/south-indian-filter.webp",
        alt: "Frothy South Indian filter coffee served in a steel tumbler",
      },
      { src: "/images/products/ground-coffee-bowl.webp", alt: "Ground coffee powder in a bowl" },
      {
        src: "/images/story/preparing-filter-coffee.webp",
        alt: "Ground coffee being added to a filter during preparation",
      },
    ],
    imageClass: "filter",
    details: [
      {
        label: "Brewing",
        value:
          "Intended for traditional South Indian filter coffee preparation. Follow the instructions for your filter when available.",
      },
    ],
    usage: [
      "Intended for traditional South Indian filter coffee preparation.",
      "Often enjoyed with hot milk and sugar, the way many South Indian households serve filter coffee.",
    ],
    goodToKnow: [...coffeeNotes],
  },
  {
    id: "forest-honey",
    name: "Forest Honey",
    category: "honey",
    available: true,
    description: "Honey from the VANAM collection.",
    variants: [
      { id: "250g", label: "250g", price: 199, available: true },
      { id: "500g", label: "500g", price: 369, available: true },
      { id: "1kg", label: "1kg", price: 699, available: true },
    ],
    images: [
      {
        src: "/images/products/forest-honey.webp",
        alt: "Honey in a glass jar with a wooden honey dipper",
        illustrative: true,
      },
    ],
    imageClass: "honey",
    goodToKnow: [
      "Honey is made up mostly of sugars (mainly fructose and glucose), so enjoy it in moderation as part of a balanced diet.",
      "Honey should not be given to infants under 12 months.",
    ],
    usage: [
      "Stir into warm drinks, drizzle over breakfast, or use it to sweeten tea and desserts.",
    ],
  },
  {
    id: "turmeric-powder",
    name: "Turmeric Powder",
    category: "spices",
    available: true,
    description: "Turmeric powder for everyday cooking.",
    variants: [
      { id: "100g", label: "100g", price: 59, available: true },
      { id: "200g", label: "200g", price: 109, available: true },
      { id: "500g", label: "500g", price: 249, available: true },
    ],
    images: [
      {
        src: "/images/products/turmeric-powder.webp",
        alt: "Turmeric powder and dried turmeric roots on a wooden surface",
        illustrative: true,
      },
    ],
    imageClass: "turmeric",
    details: [{ label: "Form", value: "Powder" }],
    goodToKnow: ["Curcumin is the main compound that gives turmeric its golden-yellow colour."],
    usage: [
      "A staple of Indian cooking: add to dals, curries, rice and vegetable dishes. Cooks often pair it with black pepper.",
    ],
    storage: ["Store in an airtight container away from light and moisture."],
  },
  {
    id: "black-pepper",
    name: "Black Pepper",
    category: "spices",
    available: true,
    description: "Black pepper in 100g, 200g and 500g packs.",
    variants: [
      { id: "100g", label: "100g", price: 129, available: true },
      { id: "200g", label: "200g", price: 239, available: true },
      { id: "500g", label: "500g", price: 549, available: true },
    ],
    images: [
      {
        src: "/images/products/black-pepper.webp",
        alt: "Whole black peppercorns in a white bowl",
        illustrative: true,
      },
    ],
    imageClass: "pepper",
    goodToKnow: [
      "Piperine is the compound that gives black pepper its characteristic heat and pungency.",
    ],
    usage: ["Adds warmth and depth to curries, soups, eggs, salads and marinades."],
    storage: ["Store in an airtight container away from light and moisture."],
  },
  {
    id: "foxtail-millet",
    name: "Foxtail Millet",
    category: "millets",
    available: true,
    description: "Foxtail millet grain in 500g, 1kg and 2kg packs.",
    variants: [
      { id: "500g", label: "500g", price: 99, available: true },
      { id: "1kg", label: "1kg", price: 179, available: true },
      { id: "2kg", label: "2kg", price: 339, available: true },
    ],
    images: [
      {
        src: "/images/products/foxtail-millet.webp",
        alt: "Close view of small yellow millet grains",
        illustrative: true,
      },
    ],
    imageClass: "millet",
    details: [{ label: "Form", value: "Whole grain" }],
    goodToKnow: [
      "Foxtail millet is a small, pale-yellow whole grain.",
      "As a whole grain, it naturally contains dietary fibre.",
    ],
    usage: ["Cook it like rice or use it for upma, khichdi and porridge."],
  },
];

// ----- Derived helpers (no data below this line) ------------------------------------------------
export const availableVariants = (product: Product) =>
  product.variants.filter((variant) => variant.available && Number.isFinite(variant.price));

// Only available products with at least one priced, available pack are storefront-visible.
export const products = productCatalog.filter(
  (product) => product.available && availableVariants(product).length > 0,
);

export const productsInCategory = (category: ProductCategory) =>
  products.filter((product) => product.category === category);

export const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

/** Lowest available pack price, e.g. for "From ₹59" lines. */
export const startingPrice = (product: Product) =>
  Math.min(...availableVariants(product).map((variant) => variant.price));
