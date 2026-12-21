import { ProductEntry, ShoppingInfo, products } from "@/components/storefront";
import {
  categoryLabels,
  categoryNotes,
  productCategories,
  type ProductCategory,
} from "@/lib/products";
import { pageHead } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
// Filters are built from the catalogue, so an empty category never gets a tab.
const availableCategoryIds = productCategories.filter((id) =>
  products.some((product) => product.category === id),
);
const categories: { id: "all" | ProductCategory; label: string }[] = [
  { id: "all", label: "All" },
  ...availableCategoryIds.map((id) => ({ id, label: categoryLabels[id] })),
];
export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): { category?: ProductCategory } => {
    const category = search["category"];
    return typeof category === "string" && productCategories.includes(category as ProductCategory)
      ? { category: category as ProductCategory }
      : {};
  },
  head: () =>
    pageHead(
      "Shop",
      "Shop VANAM: coffee, forest honey, turmeric, black pepper and foxtail millet, with every pack size and price on one page.",
    ),
  component: Shop,
});
function Shop() {
  const { category: selectedCategory } = Route.useSearch();
  // validateSearch is not guaranteed to run for statically prerendered pages, so re-check here:
  // an unknown ?category= value falls back to "all" instead of rendering an empty/undefined state.
  const category: "all" | ProductCategory =
    selectedCategory && productCategories.includes(selectedCategory) ? selectedCategory : "all";
  const items = products.filter((product) => category === "all" || product.category === category);
  return (
    <>
      <section className="page-head">
        <div>
          <p className="eyebrow">Shop</p>
          <h1>The range.</h1>
        </div>
        <p>
          All seven products in one place, with every pack size and price. Online ordering opens
          soon; your bag is saved on this device meanwhile.
        </p>
      </section>
      <ShoppingInfo />
      <div className="shop-tools">
        <nav className="filter-tabs" aria-label="Product categories">
          {categories.map(({ id, label }) => (
            <Link
              key={id}
              to="/shop"
              search={id === "all" ? {} : { category: id }}
              resetScroll={false} // keep the page where it is so the tabs and products stay in view
              className={category === id ? "selected" : ""}
              aria-current={category === id ? "page" : undefined}
            >
              {label}
              <span className="filter-count">
                {id === "all"
                  ? products.length
                  : products.filter((product) => product.category === id).length}
              </span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="wrap" style={{ paddingBottom: "clamp(3rem, 7vw, 6rem)" }}>
        <div className="shop-note">
          <p>
            <strong>
              {items.length} {items.length === 1 ? "product" : "products"}
            </strong>
            {category !== "all" && <> · {categoryNotes[category]}</>}
          </p>
          {category === "coffee" && (
            <Link className="text-link" to="/guide">
              How to brew it: the coffee guide <ArrowRight size={15} />
            </Link>
          )}
        </div>
        {items.length > 0 && (
          <div className="entry-grid">
            {items.map((product) => (
              <ProductEntry key={product.id} product={product} />
            ))}
          </div>
        )}
        {items.length === 0 && (
          <div className="empty-state">
            <p>Our range is being prepared.</p>
            <Link className="button button-dark" to="/shop">
              View all products
            </Link>
          </div>
        )}
        <p className="sample-note">
          Photographs are representative and may not show the final product or packaging. Images
          marked “Illustrative” are not photographs of the actual product.
        </p>
      </div>
    </>
  );
}
