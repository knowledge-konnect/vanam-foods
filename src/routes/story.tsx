import { productCategories, categoryLabels, productsInCategory } from "@/lib/products";
import { pageHead } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/story")({
  head: () =>
    pageHead(
      "Our Story",
      "VANAM is a small natural food brand from Andhra Pradesh, inspired by the Eastern Ghats and Araku Valley, beginning with coffee.",
    ),
  component: Story,
});

const rangeLine = productCategories
  .filter((category) => productsInCategory(category).length > 0)
  .map((category) => categoryLabels[category].toLowerCase())
  .join(", ");

function Story() {
  return (
    <>
      <section className="story-hero">
        <div className="wrap">
          <p className="eyebrow">Our story</p>
          <h1>A place that inspired us, and what we can tell you so far.</h1>
          <p>
            VANAM is a small natural food brand from Andhra Pradesh. This page says what we know,
            and leaves out what we haven’t confirmed.
          </p>
        </div>
      </section>

      <div className="wrap" style={{ paddingTop: "clamp(2rem, 4vw, 3rem)" }}>
        <figure className="story-photo">
          <img
            src="/images/hero/araku-valley-range.webp"
            alt="Hills of the Araku Valley in layers of green and haze"
            loading="lazy"
            width={1800}
            height={1200}
          />
          <figcaption className="fig" style={{ marginTop: "0.7rem" }}>
            Araku Valley, Andhra Pradesh
          </figcaption>
        </figure>
      </div>

      <section className="wrap story-chapter">
        <p className="story-chapter-no" aria-hidden="true">
          I
        </p>
        <div>
          <p className="eyebrow">The place</p>
          <h2 style={{ marginTop: "0.8rem" }}>Araku Valley sits in the Eastern Ghats.</h2>
          <p>
            It is in the state of Andhra Pradesh, and it is the region that inspired VANAM. We began
            with coffee and have built a small range around it.
          </p>
        </div>
      </section>

      <section className="wrap story-chapter">
        <p className="story-chapter-no" aria-hidden="true">
          II
        </p>
        <div>
          <p className="eyebrow">The range</p>
          <h2 style={{ marginTop: "0.8rem" }}>A short list, kept short on purpose.</h2>
          <p>
            Today that is {rangeLine}. Coffee comes first; honey, turmeric, black pepper and foxtail
            millet sit alongside it. Every product has its own page with pack sizes and prices.
          </p>
          <Link className="text-link" to="/shop" style={{ marginTop: "1.5rem" }}>
            See the range <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="wrap story-chapter">
        <p className="story-chapter-no" aria-hidden="true">
          III
        </p>
        <div>
          <p className="eyebrow">Coffee</p>
          <h2 style={{ marginTop: "0.8rem" }}>Coffee sits at the centre of the range.</h2>
          <p>
            The range includes a South Indian filter coffee, made for the way many households in the
            south prepare theirs: a metal filter, a slow drip and hot milk.
          </p>
          <Link className="text-link" to="/guide" style={{ marginTop: "1.5rem" }}>
            Read the coffee guide <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="wrap story-chapter">
        <p className="story-chapter-no" aria-hidden="true">
          IV
        </p>
        <div>
          <p className="eyebrow">Sourcing</p>
          <h2 style={{ marginTop: "0.8rem" }}>What we will publish, and when.</h2>
          <p>
            We have not yet published farm, harvest or roast details for any product, so this page
            does not claim any. As each is confirmed it goes on that product’s page, next to its
            pack sizes and price.
          </p>
        </div>
      </section>

      <section className="wrap story-chapter">
        <p className="story-chapter-no" aria-hidden="true">
          V
        </p>
        <div>
          <p className="eyebrow">How we write about food</p>
          <h2 style={{ marginTop: "0.8rem" }}>What you can expect from this site.</h2>
          <ul className="promise-list">
            <li>
              <b>01</b>
              <span>
                Where a product comes from is stated on its page only once we have confirmed it.
                Until then we say so.
              </span>
            </li>
            <li>
              <b>02</b>
              <span>
                A photograph that isn’t of the actual product is labelled as illustrative.
              </span>
            </li>
            <li>
              <b>03</b>
              <span>
                We keep to general facts about ingredients and how to cook with them. No health
                claims.
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="closing-band">
        <div className="wrap">
          <p className="eyebrow">Start with the coffee</p>
          <h2>See what we have, and how to brew it.</h2>
          <Link to="/shop" className="button button-light">
            Shop the range <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
