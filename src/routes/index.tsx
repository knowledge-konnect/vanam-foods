import { OrderRow, ShoppingInfo, products } from "@/components/storefront";
import {
  availableVariants,
  categoryLabels,
  categoryNotes,
  formatPrice,
  productCategories,
  productsInCategory,
  startingPrice,
  type Product,
} from "@/lib/products";
import { brand } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

// Only categories that currently have at least one purchasable product are listed.
const rangeGroups = productCategories
  .map((category) => ({
    category,
    label: categoryLabels[category],
    items: productsInCategory(category),
  }))
  .filter((group) => group.items.length > 0);

const coffeeProducts = productsInCategory("coffee");

// Products that carry confirmed usage guidance, for the "beyond coffee" strip.
const usageProducts = products.filter((p) => p.category !== "coffee" && p.usage?.length);

const brewMethods = [
  { title: "South Indian filter", desc: "A metal filter, a slow drip and hot milk" },
  { title: "French press", desc: "Full-bodied, with a little texture" },
  { title: "Pour-over", desc: "Clean, bright and unhurried" },
  { title: "Espresso", desc: "A concentrated little cup" },
];

const packsLine = (product: Product) =>
  availableVariants(product)
    .map((variant) => variant.label)
    .join(" · ");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: `${brand.name} — ${brand.descriptor} | Natural foods inspired by the Eastern Ghats`,
      },
      {
        name: "description",
        content:
          "VANAM: coffee, forest honey, turmeric, black pepper and foxtail millet from Andhra Pradesh, inspired by the Eastern Ghats.",
      },
      { property: "og:title", content: `${brand.name} — ${brand.descriptor}` },
      {
        property: "og:description",
        content:
          "VANAM: coffee, forest honey, turmeric, black pepper and foxtail millet from Andhra Pradesh, inspired by the Eastern Ghats.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">Araku Naturals · Andhra Pradesh</p>
          <h1>Natural foods, inspired by the Eastern Ghats.</h1>
          <p className="home-hero-lede">
            Coffee, forest honey, turmeric, black pepper and foxtail millet. Where each product
            comes from is stated on its page as soon as we have confirmed it.
          </p>
          <div className="home-hero-actions">
            <Link className="button button-dark" to="/shop">
              Shop the range <ArrowRight size={16} />
            </Link>
            <Link className="button button-ghost" to="/story">
              Our story
            </Link>
          </div>
        </div>
        <figure className="home-hero-visual">
          <img
            src="/images/hero/araku-valley-range.webp"
            alt="Layered green hills of the Araku Valley under a soft sky"
            fetchPriority="high"
            width={1792}
            height={1008}
          />
          <figcaption className="fig">Araku Valley, Andhra Pradesh</figcaption>
        </figure>
      </section>

      <ShoppingInfo />

      <section className="category-strip" aria-label="Shop by category">
        <div className="wrap">
          <div className="category-grid">
            {rangeGroups.map((group) => {
              const image = group.items[0]?.images[0];
              return (
                <Link
                  className="category-card"
                  key={group.category}
                  to="/shop"
                  search={{ category: group.category }}
                >
                  <span className="category-card-photo">
                    {image && (
                      <img src={image.src} alt="" loading="lazy" width={400} height={400} />
                    )}
                  </span>
                  <span className="category-card-text">
                    <strong>{group.label}</strong>
                    <span className="category-card-note">{categoryNotes[group.category]}</span>
                    <span className="category-card-count">
                      {group.items.length} {group.items.length === 1 ? "product" : "products"}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
          <p className="sample-note">
            Category photographs are representative; images of honey, spices and millet are
            illustrative, not photographs of the actual products.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div className="split-intro">
            <p className="eyebrow">The range</p>
            <h2 className="section-title" style={{ marginTop: "0.8rem" }}>
              Coffee, honey, spices and millet.
            </h2>
            <p>
              {products.length} products in {rangeGroups.length} categories, each with its own page,
              pack sizes and prices.
            </p>
            <Link className="text-link" to="/shop" style={{ marginTop: "1.5rem" }}>
              Browse the shop <ArrowRight size={15} />
            </Link>
          </div>
          <div>
            {rangeGroups.map((group) => (
              <div className="range-group" key={group.category}>
                <h3>{group.label}</h3>
                {group.items.map((product) => (
                  <Link
                    className="range-row"
                    key={product.id}
                    to="/product/$slug"
                    params={{ slug: product.id }}
                  >
                    <span className="range-thumb">
                      {product.images[0] && (
                        <img
                          src={product.images[0].src}
                          alt=""
                          loading="lazy"
                          width={192}
                          height={192}
                        />
                      )}
                    </span>
                    <span>
                      <span className="range-name">{product.name}</span>
                      <span className="range-meta" style={{ display: "block" }}>
                        {packsLine(product)}
                      </span>
                    </span>
                    <span className="range-price">
                      {availableVariants(product).length > 1 ? "from " : ""}
                      {formatPrice(startingPrice(product))}
                    </span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-forest">
        <div className="wrap split split-feature">
          <div className="feature-photo">
            {coffeeProducts[0]?.images[0] && (
              <img
                src={coffeeProducts[0].images[0].src}
                alt={coffeeProducts[0].images[0].alt}
                loading="lazy"
                width={1200}
                height={1500}
              />
            )}
            <span className="image-tag">Representative photo</span>
          </div>
          <div>
            <p className="eyebrow">Coffee, first</p>
            <h2>Three ways to take it home.</h2>
            <div className="order-sheet" style={{ marginTop: "2rem" }}>
              {coffeeProducts.map((product) => (
                <OrderRow key={product.id} product={product} />
              ))}
            </div>
            <Link className="text-link" to="/guide" style={{ marginTop: "1.25rem" }}>
              Not sure how to brew it? Read the coffee guide <ArrowRight size={15} />
            </Link>
            <p className="sample-note" style={{ color: "var(--linen)" }}>
              Online ordering opens soon, so your bag is saved on this device for now. Roast and
              origin details will appear on the product pages once confirmed. Photographs are
              representative.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap home-story">
          <figure>
            <img
              src="/images/origin/araku-cherries.webp"
              alt="Unripe green coffee cherries growing on a coffee plant in Araku"
              loading="lazy"
              width={1400}
              height={1050}
            />
            <figcaption className="photo-credit">
              Coffee cherries, Araku. Photo: Amartyabag ·{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Unripe_Araku_Coffee.jpg"
                target="_blank"
                rel="noreferrer"
              >
                CC BY-SA 3.0
              </a>
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="section-title">A brand inspired by a place.</h2>
            <p>
              Araku Valley sits in the Eastern Ghats of Andhra Pradesh. VANAM is a small, curated
              natural food brand inspired by the region: coffee first, with honey, spices and millet
              alongside it.
            </p>
            <p>
              We share what we can verify about each product, and we say plainly what we can’t yet.
            </p>
            <Link className="text-link" to="/story" style={{ marginTop: "1.5rem" }}>
              Read our story <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="band band-linen">
        <div className="wrap">
          <div className="heading-row">
            <h2 className="section-title" style={{ marginTop: 0 }}>
              Four ways to brew it.
            </h2>
            <Link to="/guide" className="text-link">
              Open the coffee guide <ArrowRight size={15} />
            </Link>
          </div>
          <p className="band-sub">Four ways to brew it, with the grind that suits each.</p>
          <div className="brew-index">
            {brewMethods.map((method, index) => (
              <Link to="/guide" key={method.title}>
                <span className="fig">0{index + 1}</span>
                <strong>{method.title}</strong>
                <span>{method.desc}</span>
              </Link>
            ))}
          </div>
          {usageProducts.length > 0 && (
            <>
              <div className="heading-row" style={{ marginTop: "3.5rem" }}>
                <h2 className="section-title" style={{ marginTop: 0 }}>
                  Beyond the coffee.
                </h2>
                <Link to="/shop" className="text-link">
                  Browse the full range <ArrowRight size={15} />
                </Link>
              </div>
              <p className="band-sub">How the rest of the range is used in the kitchen.</p>
              <div className="brew-index usage-index">
                {usageProducts.map((product, index) => (
                  <Link to="/product/$slug" params={{ slug: product.id }} key={product.id}>
                    <span className="fig">0{index + 1}</span>
                    <strong>{product.name}</strong>
                    <span>{product.usage?.[0]}</span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
