import { formatPrice, useCart } from "@/components/storefront";
import { pageHead, whatsappLink } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Clock } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () =>
    pageHead("Checkout", "Online ordering from VANAM is opening soon.", { noindex: true }),
  component: Checkout,
});

function Checkout() {
  const { subtotal, cart } = useCart();
  if (!cart.length)
    return (
      <section className="content-page empty-state">
        <p className="eyebrow">YOUR BAG IS EMPTY</p>
        <h1>Nothing in your bag yet.</h1>
        <Link className="button button-dark" to="/shop">
          Explore the collection
        </Link>
      </section>
    );
  return (
    <section className="content-page">
      <p className="eyebrow">ONLINE ORDERING OPENING SOON</p>
      <h1>
        Checkout<span className="title-period">.</span>
      </h1>
      <p className="notice" role="status">
        <Clock size={16} aria-hidden="true" />
        <span>
          We can’t take orders online just yet, so this form is switched off. Your bag stays saved
          on this device. For anything urgent, please{" "}
          {whatsappLink() ? (
            <a
              className="text-link"
              href={whatsappLink("Hello VANAM, I have a question.")}
              target="_blank"
              rel="noreferrer"
            >
              message us on WhatsApp
            </a>
          ) : (
            <Link className="text-link" to="/contact">
              get in touch
            </Link>
          )}
          .
        </span>
      </p>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={(e) => e.preventDefault()}>
          <fieldset disabled className="checkout-fieldset">
            <label>
              Full name
              <input name="name" autoComplete="name" placeholder="Your name" />
            </label>
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
            </label>
            <label>
              Address line
              <textarea
                name="address"
                autoComplete="street-address"
                placeholder="House number, street, area"
                rows={3}
              />
            </label>
            <label>
              City or town
              <input name="city" autoComplete="address-level2" placeholder="City or town" />
            </label>
            <label>
              State
              <input name="state" autoComplete="address-level1" placeholder="State" />
            </label>
            <label>
              Country
              <input name="country" defaultValue="India" readOnly />
            </label>
            <label>
              PIN code (6 digits)
              <input
                name="postalCode"
                inputMode="numeric"
                autoComplete="postal-code"
                pattern="[0-9]{6}"
                maxLength={6}
                placeholder="000000"
              />
            </label>
            <label>
              Indian mobile number
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                placeholder="10-digit mobile number"
              />
            </label>
          </fieldset>
          <button className="button button-dark" type="submit" disabled>
            Online ordering opens soon
          </button>
        </form>
        <aside className="cart-summary">
          <span>Subtotal</span>
          <strong>{formatPrice(subtotal)}</strong>
          <p>{cart.reduce((n, l) => n + l.quantity, 0)} item(s) · shipping not included</p>
          <Link className="text-link" to="/cart">
            <ArrowLeft size={14} /> Back to your bag
          </Link>
        </aside>
      </div>
    </section>
  );
}
