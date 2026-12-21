/* eslint-disable react-refresh/only-export-components */
import {
  availableVariants,
  categoryLabels,
  formatPrice,
  products,
  type Product,
  type ProductCategory,
  type ProductVariant,
  productCategories,
  productsInCategory,
} from "@/lib/products";
import { brand, whatsappLink } from "@/lib/site";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowRight,
  Coffee,
  Hexagon,
  Leaf,
  Menu,
  ShoppingBag,
  UserRound,
  Wheat,
  X,
  type LucideIcon,
} from "lucide-react";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type CartLine = { productId: string; variantId: string; quantity: number };
type CartApi = {
  cart: CartLine[];
  count: number;
  subtotal: number;
  add: (id: string, variantId: CartLine["variantId"]) => void;
  update: (id: string, variantId: CartLine["variantId"], quantity: number) => void;
  clear: () => void;
  /** Last item added, shown briefly as a "view bag" confirmation. */
  notice: { name: string; label: string; key: number } | null;
  dismissNotice: () => void;
};
const CartContext = createContext<CartApi | null>(null);
const policyLinks = [
  { to: "/shipping", label: "Shipping" },
  { to: "/returns", label: "Returns & refunds" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
] as const;
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("CartProvider is missing");
  return value;
}
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartHydrated, setCartHydrated] = useState(false);
  const [notice, setNotice] = useState<CartApi["notice"]>(null);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("araku-sample-cart");
      if (saved) {
        const savedLines = JSON.parse(saved) as unknown;
        if (Array.isArray(savedLines)) {
          setCart(
            savedLines.flatMap((entry): CartLine[] => {
              if (!entry || typeof entry !== "object") return [];
              const line = entry as Record<string, unknown>;
              if (
                typeof line["productId"] !== "string" ||
                !Number.isInteger(line["quantity"]) ||
                Number(line["quantity"]) < 1
              )
                return [];
              const product = products.find((item) => item.id === line["productId"]);
              const variantId =
                typeof line["variantId"] === "string" ? line["variantId"] : line["weight"];
              if (
                !product ||
                typeof variantId !== "string" ||
                !availableVariants(product).some((variant) => variant.id === variantId)
              )
                return [];
              return [{ productId: product.id, variantId, quantity: Number(line["quantity"]) }];
            }),
          );
        }
      }
    } catch {
      localStorage.removeItem("araku-sample-cart");
    } finally {
      setCartHydrated(true);
    }
  }, []);
  useEffect(() => {
    if (!cartHydrated) return;
    localStorage.setItem("araku-sample-cart", JSON.stringify(cart));
  }, [cart, cartHydrated]);
  const api = useMemo<CartApi>(() => {
    const count = cart.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = cart.reduce(
      (sum, line) =>
        sum +
        (products
          .find((product) => product.id === line.productId)
          ?.variants.find((variant) => variant.id === line.variantId)?.price ?? 0) *
          line.quantity,
      0,
    );
    return {
      cart,
      count,
      subtotal,
      notice,
      dismissNotice: () => setNotice(null),
      add: (id, variantId) => {
        const addedProduct = products.find((item) => item.id === id);
        const addedVariant = addedProduct?.variants.find((variant) => variant.id === variantId);
        if (addedProduct && addedVariant && addedVariant.available) {
          setNotice({ name: addedProduct.name, label: addedVariant.label, key: Date.now() });
        }
        setCart((old) => {
          const product = products.find((item) => item.id === id);
          if (!product || !availableVariants(product).some((variant) => variant.id === variantId))
            return old;
          const found = old.find((line) => line.productId === id && line.variantId === variantId);
          return found
            ? old.map((line) => (line === found ? { ...line, quantity: line.quantity + 1 } : line))
            : [...old, { productId: id, variantId, quantity: 1 }];
        });
      },
      update: (id, variantId, quantity) =>
        setCart((old) =>
          quantity < 1
            ? old.filter((line) => line.productId !== id || line.variantId !== variantId)
            : old.map((line) =>
                line.productId === id && line.variantId === variantId
                  ? { ...line, quantity }
                  : line,
              ),
        ),
      clear: () => setCart([]),
    };
  }, [cart, notice]);
  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

const mainNav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/story", label: "Our Story" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteFrame({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { count, notice, dismissNotice } = useCart();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const close = () => setOpen(false);
  const isActive = (to: string) =>
    to === "/shop" ? pathname === "/shop" || pathname.startsWith("/product/") : pathname === to;
  // (Coffee Guide is a secondary page reached from the coffee sections, not the main nav.)
  // Escape closes the mobile menu wherever focus is (toggle button or a link inside it).
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  // Lock page scroll while the full-screen mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="announcement-bar">
        <span>Online ordering opens soon · Your bag is saved on this device</span>
      </div>
      <header className="site-header">
        <Link to="/" className="wordmark" aria-label="VANAM — ARAKU NATURALS home" onClick={close}>
          <span className="wordmark-name" aria-hidden="true">
            VANAM
          </span>
          <span className="wordmark-sub" aria-hidden="true">
            Araku Naturals
          </span>
        </Link>
        <nav
          id="primary-navigation"
          className={`primary-navigation${open ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          {mainNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={isActive(item.to) ? "active" : ""}
              aria-current={isActive(item.to) ? "page" : undefined}
              onClick={close}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link
            to="/account"
            className="icon-link header-account"
            aria-label="Account"
            onClick={close}
          >
            <UserRound size={20} />
          </Link>
          <Link
            to="/cart"
            className={`icon-link bag-link${pathname === "/cart" ? " active" : ""}`}
            aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
            onClick={close}
          >
            <ShoppingBag size={20} />
            <span className={`bag-count${count === 0 ? " is-empty" : ""}`} aria-hidden="true">
              {count}
            </span>
          </Link>
          <button
            className="mobile-menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      {notice && (
        <div className="bag-toast" role="status" key={notice.key}>
          <div>
            <strong>Saved to your bag</strong>
            <span>
              {notice.name} · {notice.label}
            </span>
            <span className="bag-toast-note">
              Online ordering isn’t open yet. Nothing is charged.
            </span>
          </div>
          <Link to="/cart" className="bag-toast-link" onClick={dismissNotice}>
            View bag <ArrowRight size={14} />
          </Link>
          <button type="button" aria-label="Dismiss" onClick={dismissNotice}>
            <X size={16} />
          </button>
        </div>
      )}
      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-wordmark" aria-label="VANAM home">
              <span className="wordmark-name" aria-hidden="true">
                VANAM
              </span>
              <span className="wordmark-sub" aria-hidden="true">
                Araku Naturals
              </span>
            </Link>
            <p>Natural foods from Andhra Pradesh, inspired by the Eastern Ghats.</p>
          </div>
          <nav className="footer-col" aria-label="Shop">
            <h2>Shop</h2>
            <Link to="/shop">All products</Link>
            {productCategories
              .filter((category) => productsInCategory(category).length > 0)
              .map((category) => (
                <Link key={category} to="/shop" search={{ category }}>
                  {categoryLabels[category]}
                </Link>
              ))}
          </nav>
          <nav className="footer-col" aria-label="Discover">
            <h2>Discover</h2>
            <Link to="/">Home</Link>
            <Link to="/story">Our story</Link>
            <Link to="/faq">FAQs</Link>
          </nav>
          <nav className="footer-col" aria-label="Help">
            <h2>Help</h2>
            <Link to="/contact">Contact</Link>
            {whatsappLink() && (
              <a
                href={whatsappLink("Hello VANAM, I have a question.")}
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
            )}
            <Link to="/track-order">Track order</Link>
            <Link to="/account/orders">My orders</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {brand.name} — {brand.descriptor}
          </span>
          <div className="footer-policies">
            {policyLinks.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

const placeholderIcons: Record<ProductCategory, LucideIcon> = {
  coffee: Coffee,
  honey: Hexagon,
  spices: Leaf,
  millets: Wheat,
};

/** Neutral tile for products that have no real photograph yet. Never shows stock or fake packaging. */
export function ProductPlaceholder({
  category,
  compact = false,
}: {
  category: ProductCategory;
  compact?: boolean;
}) {
  const Icon = placeholderIcons[category];
  return (
    <div
      className={`product-placeholder${compact ? " is-compact" : ""}`}
      role="img"
      aria-label="Product photo coming soon"
    >
      <Icon strokeWidth={1.1} aria-hidden="true" />
      {!compact && <span>Product photo coming soon</span>}
    </div>
  );
}

/**
 * Pack sizes as tappable chips, each showing its own price, so every size and price is visible at
 * once (no hidden dropdown). A product with one pack shows that single chip.
 */
export function PackSelector({
  variants,
  value,
  onChange,
  label = true,
}: {
  variants: ProductVariant[];
  value: string;
  onChange: (id: string) => void;
  label?: boolean;
}) {
  return (
    <div className="pack-selector">
      {label && (
        <span className="pack-selector-label" id="pack-size-label">
          Pack size
        </span>
      )}
      <div className="pack-chips" role="group" aria-label="Pack size">
        {variants.map((variant) => {
          const selected = variant.id === value;
          return (
            <button
              key={variant.id}
              type="button"
              className={`pack-chip${selected ? " is-selected" : ""}`}
              aria-pressed={selected}
              onClick={() => onChange(variant.id)}
            >
              <span>{variant.label}</span>
              {variants.length > 1 && <strong>{formatPrice(variant.price)}</strong>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Shared add-to-bag state for a product: selected pack, "added" confirmation, add handler. */
function useProductPurchase(product: Product) {
  const variants = availableVariants(product);
  const [variantId, setVariantId] = useState(variants[0]?.id ?? "");
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1500);
    return () => window.clearTimeout(timer);
  }, [added]);
  const selectedVariant = variants.find((variant) => variant.id === variantId) ?? variants[0];
  return {
    variants,
    selectedVariant,
    setVariantId,
    added,
    addToBag: () => {
      if (!selectedVariant) return;
      add(product.id, selectedVariant.id);
      setAdded(true);
    },
  };
}

function AddToBagButton({
  purchase,
  className = "button button-dark add-button",
}: {
  purchase: ReturnType<typeof useProductPurchase>;
  className?: string;
}) {
  const { selectedVariant, added, addToBag } = purchase;
  return (
    <button className={className} onClick={addToBag} disabled={!selectedVariant}>
      {added ? (
        "Saved to bag"
      ) : (
        <>
          Add to bag
          {selectedVariant && (
            <span className="add-button-price">{formatPrice(selectedVariant.price)}</span>
          )}
        </>
      )}
    </button>
  );
}

/** Catalogue card for the Shop: square image, name, pack sizes with prices, and add to bag. */
export function ProductEntry({ product }: { product: Product }) {
  const purchase = useProductPurchase(product);
  const image = product.images[0];
  return (
    <article className="entry">
      <Link to="/product/$slug" params={{ slug: product.id }} className="entry-photo">
        {image ? (
          <img
            className={product.imageClass ? `product-image-${product.imageClass}` : undefined}
            src={image.src}
            alt={image.alt}
            loading="lazy"
            width={1200}
            height={1500}
          />
        ) : (
          <ProductPlaceholder category={product.category} />
        )}
        {image?.illustrative && <span className="image-tag">Illustrative image</span>}
      </Link>
      <div className="entry-body">
        <p className="entry-kicker">
          {categoryLabels[product.category]}
          {product.format ? ` · ${product.format}` : ""}
        </p>
        <h3>
          <Link to="/product/$slug" params={{ slug: product.id }}>
            {product.name}
          </Link>
        </h3>
        <p className="entry-desc">{product.description}</p>
        <PackSelector
          variants={purchase.variants}
          value={purchase.selectedVariant?.id ?? ""}
          onChange={purchase.setVariantId}
        />
        <AddToBagButton purchase={purchase} />
      </div>
    </article>
  );
}

/** Compact purchase row (name, pack choice, add) for the home page's coffee order sheet. */
export function OrderRow({ product }: { product: Product }) {
  const purchase = useProductPurchase(product);
  return (
    <div className="order-row">
      <div>
        <h3>
          <Link to="/product/$slug" params={{ slug: product.id }}>
            {product.format ?? product.name}
          </Link>
        </h3>
        <p>{product.description}</p>
      </div>
      <PackSelector
        variants={purchase.variants}
        value={purchase.selectedVariant?.id ?? ""}
        onChange={purchase.setVariantId}
        label={false}
      />
      <AddToBagButton purchase={purchase} className="button button-honey" />
    </div>
  );
}
/** Plain shopping facts shown on Home and Shop. Only states what is already true. */
export function ShoppingInfo() {
  return (
    <div className="shopping-info">
      <ul className="wrap">
        <li>Prices in ₹, with every pack size shown</li>
        <li>Online ordering opens soon</li>
        <li>
          <Link to="/shipping">Shipping</Link> · <Link to="/returns">Returns &amp; refunds</Link>
        </li>
        <li>
          Questions? <Link to="/contact">Contact us</Link>
        </li>
      </ul>
    </div>
  );
}
export { formatPrice, products };
