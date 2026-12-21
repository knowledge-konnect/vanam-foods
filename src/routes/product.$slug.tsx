import {
  formatPrice,
  PackSelector,
  ProductPlaceholder,
  products,
  useCart,
} from "@/components/storefront";
import { availableVariants, categoryLabels } from "@/lib/products";
import { pageHead, whatsappLink } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const item = products.find((p) => p.id === params.slug);
    return item
      ? pageHead(
          item.name,
          `${item.description} Available in ${availableVariants(item)
            .map((v) => v.label)
            .join(", ")} packs from VANAM.`,
        )
      : pageHead("Product not found", "This product isn’t available.", { noindex: true });
  },
  component: ProductPage,
});
function ProductPage() {
  const { slug } = Route.useParams();
  const product = products.find((p) => p.id === slug);
  const [variantId, setVariantId] = useState("");
  const [activeImage, setActiveImage] = useState(product?.images[0]?.src ?? "");
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  useEffect(() => {
    setActiveImage(product?.images[0]?.src ?? "");
    setVariantId(product ? (availableVariants(product)[0]?.id ?? "") : "");
    setAdded(false);
  }, [product]);
  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2000);
    return () => window.clearTimeout(timer);
  }, [added]);
  if (!product)
    return (
      <section className="content-page empty-state">
        <p className="eyebrow">PRODUCT NOT FOUND</p>
        <h1>We couldn’t find that product.</h1>
        <Link className="button button-dark" to="/shop">
          Back to the collection
        </Link>
      </section>
    );
  const variants = availableVariants(product);
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.id !== product.id,
  );
  const related = (
    sameCategory.length > 0 ? sameCategory : products.filter((item) => item.id !== product.id)
  ).slice(0, 3);
  const selectedVariant = variants.find((variant) => variant.id === variantId) ?? variants[0];
  return (
    <section className="product-detail">
      <Link to="/shop" className="text-link">
        <ArrowLeft size={15} /> Back to the shop
      </Link>
      <div className="detail-grid">
        <div>
          <div className={`detail-photo image-${product.imageClass ?? product.category}`}>
            {activeImage ? (
              <img
                src={activeImage}
                alt={product.images.find((image) => image.src === activeImage)?.alt ?? product.name}
                width={1200}
                height={1600}
              />
            ) : (
              <ProductPlaceholder category={product.category} />
            )}
            {product.images.find((image) => image.src === activeImage)?.illustrative && (
              <span className="image-tag">Illustrative image</span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="product-gallery" aria-label={`${product.name} images`}>
              {product.images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className={`product-gallery-thumb${activeImage === image.src ? " is-selected" : ""}`}
                  aria-label={`Show image ${index + 1}: ${image.alt}`}
                  aria-pressed={activeImage === image.src}
                  onClick={() => setActiveImage(image.src)}
                >
                  <img src={image.src} alt="" loading="lazy" width={160} height={160} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="detail-copy">
          <p className="eyebrow">
            <Link to="/shop" search={{ category: product.category }} className="eyebrow-link">
              {categoryLabels[product.category]}
            </Link>
            {product.format ? ` · ${product.format}` : ""}
          </p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <strong className="detail-price">
            {selectedVariant ? formatPrice(selectedVariant.price) : ""}
          </strong>
          <PackSelector
            variants={variants}
            value={selectedVariant?.id ?? ""}
            onChange={setVariantId}
          />
          <button
            className="button button-dark add-button"
            onClick={() => {
              if (!selectedVariant) return;
              add(product.id, selectedVariant.id);
              setAdded(true);
            }}
            disabled={!selectedVariant}
          >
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
          <h2 className="eyebrow" style={{ marginTop: "2.25rem" }}>
            Product details
          </h2>
          <dl className="product-information" style={{ marginTop: "0.7rem" }}>
            <div>
              <dt>Category</dt>
              <dd>{categoryLabels[product.category]}</dd>
            </div>
            <div>
              <dt>{variants.length > 1 ? "Pack sizes" : "Pack size"}</dt>
              <dd>{variants.map((variant) => variant.label).join(", ")}</dd>
            </div>
            {product.format && (
              <div>
                <dt>Format</dt>
                <dd>{product.format}</dd>
              </div>
            )}
            {product.origin && (
              <div>
                <dt>Origin</dt>
                <dd>{product.origin}</dd>
              </div>
            )}
            {product.details?.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
          {product.usage && product.usage.length > 0 && (
            <section className="product-section" aria-labelledby="usage-heading">
              <h2 id="usage-heading" className="eyebrow">
                {product.category === "coffee" ? "How to brew" : "How to use"}
              </h2>
              <ul>
                {product.usage.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              {product.category === "coffee" && (
                <Link className="text-link" to="/guide">
                  Open the coffee guide <ArrowRight size={15} />
                </Link>
              )}
            </section>
          )}
          {product.storage && product.storage.length > 0 && (
            <section className="product-section" aria-labelledby="storage-heading">
              <h2 id="storage-heading" className="eyebrow">
                Storage
              </h2>
              <ul>
                {product.storage.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>
          )}
          <section className="product-section" aria-labelledby="verified-heading">
            <h2 id="verified-heading" className="eyebrow">
              Product information
            </h2>
            <dl className="product-information">
              <div>
                <dt>Confirmed</dt>
                <dd>Pack sizes and prices shown above</dd>
              </div>
              <div>
                <dt>To be confirmed</dt>
                <dd>
                  {[
                    !product.origin && "origin and sourcing",
                    "ingredients and nutrition label",
                    "shelf life",
                  ]
                    .filter(Boolean)
                    .join(", ")}
                  . We add each only once it is verified.
                </dd>
              </div>
            </dl>
          </section>
          {product.goodToKnow && product.goodToKnow.length > 0 && (
            <section className="good-to-know" aria-labelledby="good-to-know-heading">
              <h2 id="good-to-know-heading" className="eyebrow">
                Good to know
              </h2>
              <ul>
                {product.goodToKnow.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <p className="good-to-know-note">
                General information about this ingredient, not medical advice.
              </p>
            </section>
          )}
          <p className="product-help">
            Questions about this product?{" "}
            {whatsappLink() ? (
              <a
                className="text-link"
                href={whatsappLink(`Hello VANAM, I have a question about ${product.name}.`)}
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
            ) : (
              <Link className="text-link" to="/contact">
                Get in touch
              </Link>
            )}
          </p>
          {product.images.length > 0 && (
            <p className="sample-note">
              {product.images.every((image) => image.illustrative)
                ? "This is an illustrative image, not a photograph of the actual product."
                : "Photographs are representative and may not show the final product or packaging."}
            </p>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <section className="related-products" aria-labelledby="related-heading">
          <h2 id="related-heading" className="eyebrow">
            {sameCategory.length > 0
              ? `More ${categoryLabels[product.category].toLowerCase()}`
              : "Also in the range"}
          </h2>
          <div className="related-grid">
            {related.map((item) => (
              <Link
                key={item.id}
                to="/product/$slug"
                params={{ slug: item.id }}
                className="related-card"
              >
                <span className="range-thumb">
                  {item.images[0] && (
                    <img src={item.images[0].src} alt="" loading="lazy" width={160} height={160} />
                  )}
                </span>
                <span>
                  <span className="range-name">{item.name}</span>
                  <span className="range-meta" style={{ display: "block" }}>
                    from {formatPrice(Math.min(...availableVariants(item).map((v) => v.price)))}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
      {selectedVariant && (
        <div className="mobile-buy-bar">
          <div className="mobile-buy-price">
            <small>{selectedVariant.label}</small>
            <strong>{formatPrice(selectedVariant.price)}</strong>
          </div>
          <button
            type="button"
            className="button button-dark"
            onClick={() => {
              add(product.id, selectedVariant.id);
              setAdded(true);
            }}
          >
            {added ? "Saved to bag" : "Add to bag"}
          </button>
        </div>
      )}
    </section>
  );
}
