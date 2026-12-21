import { pageHead } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
type Method = {
  name: string;
  description: string;
  grind: string;
  pack: string;
  image: string;
  alt: string;
  illustration?: boolean;
  position?: string;
};
// Grind and pack guidance is general brewing practice and uses only the packs VANAM sells today.
const methods: Method[] = [
  {
    name: "South Indian Filter",
    description:
      "Place coffee in the upper chamber and add hot water. The brewed decoction slowly collects in the lower chamber.",
    grind: "Medium-fine",
    pack: "South Indian Filter Coffee",
    image: "/images/brewing/south-indian-filter.webp",
    alt: "Frothy South Indian filter coffee served in a steel tumbler.",
    position: "center 35%",
  },
  {
    name: "French Press",
    description:
      "Steep ground coffee in hot water, then press the plunger down slowly to separate the grounds from the brew.",
    grind: "Coarse",
    pack: "Whole beans, or Ground Coffee",
    image: "/images/brewing/french-press.webp",
    alt: "A glass French press on a wooden table.",
  },
  {
    name: "Pour-over",
    description:
      "Add coffee grounds to a dripper filter, then pour hot water slowly and evenly. The brewed coffee drains into a server below.",
    grind: "Medium",
    pack: "Whole beans, or Ground Coffee",
    image: "/images/brewing/pour-over-dripper.webp",
    alt: "Pour-over coffee dripper filled with grounds, set above a glass server.",
    position: "center 25%",
  },
  {
    name: "Espresso",
    description:
      "An espresso machine forces hot water under pressure through finely ground coffee to extract a concentrated shot.",
    grind: "Fine",
    pack: "Whole beans",
    image: "/images/brewing/espresso.webp",
    alt: "Espresso machine extracting a shot of espresso into a glass.",
    position: "center 55%",
  },
];
export const Route = createFileRoute("/guide")({
  head: () =>
    pageHead(
      "Coffee Guide",
      "A short guide to four brewing methods: South Indian filter, French press, pour-over and espresso, with the grind and VANAM coffee for each.",
    ),
  component: Guide,
});
function Guide() {
  return (
    <>
      <section className="page-head">
        <div>
          <p className="eyebrow">Coffee guide</p>
          <h1>How to make a good cup.</h1>
        </div>
        <p>
          Four ways to brew, with the grind that suits each and the VANAM coffee to start with.
          Start with a method you enjoy, then make it your own.
        </p>
      </section>
      <div className="wrap" style={{ paddingBottom: "clamp(3rem, 6vw, 5rem)" }}>
        <div className="guide-methods">
          {methods.map(
            ({ name, description, grind, pack, image, alt, illustration, position }, i) => (
              <article className="guide-method" key={name}>
                <div className="guide-method-photo">
                  <img
                    src={image}
                    alt={alt}
                    loading="lazy"
                    width={1200}
                    height={900}
                    style={position ? { objectPosition: position } : undefined}
                  />
                  {illustration && <span className="image-tag">Illustrative image</span>}
                </div>
                <div>
                  <p className="eyebrow">0{i + 1} · Brewing method</p>
                  <h2>{name}</h2>
                  <p>{description}</p>
                  <dl className="guide-meta">
                    <dt>Grind</dt>
                    <dd>{grind}</dd>
                    <dt>Coffee</dt>
                    <dd>{pack}</dd>
                  </dl>
                </div>
              </article>
            ),
          )}
        </div>
        <div className="heading-row" style={{ marginTop: "2.5rem" }}>
          <p style={{ maxWidth: "34rem", color: "var(--ink-soft)" }}>
            Ratios and timings vary with taste and equipment, so we leave them to you. Start with a
            method you like and adjust from there.
          </p>
          <Link to="/shop" search={{ category: "coffee" }} className="text-link">
            Shop our coffee <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </>
  );
}
