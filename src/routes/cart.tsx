import { formatPrice, ProductPlaceholder, products, useCart } from "@/components/storefront";
import { categoryLabels } from "@/lib/products";
import { pageHead } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
export const Route = createFileRoute("/cart")({
  head: () => pageHead("Your bag", "Review the items in your VANAM bag.", { noindex: true }),
  component: CartPage,
});
function CartPage() {
  const { cart, subtotal, update } = useCart();
  return (
    <section className="content-page">
      <p className="eyebrow">YOUR VANAM COLLECTION</p>
      <h1>
        Your bag<span className="title-period">.</span>
      </h1>
      <p className="sample-note">
        Online ordering is opening soon. Your bag is saved on this device in the meantime.
      </p>
      {!cart.length ? (
        <div className="empty-state">
          <p>Your bag is waiting for its first find.</p>
          <Link className="button button-dark" to="/shop">
            Explore the collection <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-lines">
            {cart.map((line) => {
              const p = products.find((item) => item.id === line.productId);
              const variant = p?.variants.find((item) => item.id === line.variantId);
              // A saved line whose product is no longer in the catalogue is skipped, not a crash.
              if (!p || !variant) return null;
              const unit = variant.price;
              return (
                <article className="cart-line" key={`${line.productId}-${line.variantId}`}>
                  {p.images[0] ? (
                    <img
                      src={p.images[0].src}
                      alt={p.images[0].alt}
                      loading="lazy"
                      width={1200}
                      height={1600}
                    />
                  ) : (
                    <ProductPlaceholder category={p.category} compact />
                  )}
                  <div className="cart-line-info">
                    <span>
                      {categoryLabels[p.category]}
                      {p.format ? ` · ${p.format}` : ""} · {variant.label}
                    </span>
                    <h2>{p.name}</h2>
                    <strong>{formatPrice(unit)}</strong>
                  </div>
                  <div className="quantity-control">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() => update(p.id, line.variantId, line.quantity - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{line.quantity}</span>
                    <button
                      aria-label="Increase quantity"
                      onClick={() => update(p.id, line.variantId, line.quantity + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    className="remove-button"
                    aria-label={`Remove ${p.name}`}
                    onClick={() => update(p.id, line.variantId, 0)}
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              );
            })}
          </div>
          <aside className="cart-summary">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
            <p>Shipping is not included in this subtotal.</p>
            <p>Online ordering isn’t open yet, so nothing is charged.</p>
            <Link className="button button-dark" to="/checkout">
              Checkout opens soon <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
