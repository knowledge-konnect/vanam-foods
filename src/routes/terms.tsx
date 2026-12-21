import { pageHead } from "@/lib/site";
import { PolicyPage } from "@/components/text-pages";
import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms & conditions", "Terms for using the VANAM website."),
  component: Terms,
});
function Terms() {
  return (
    <PolicyPage
      title="Terms & conditions"
      eyebrow="PLEASE READ"
      intro="Our full terms are being finalised and will be published here before online ordering opens."
      sections={[
        [
          "Using this website",
          "Product information, pack sizes and prices on this website may change. Online ordering isn’t open yet, so nothing on this site is an offer that can be accepted.",
        ],
        [
          "Online ordering",
          "We can’t take orders online just yet. Order, payment and delivery terms will be published here once ordering opens.",
        ],
        ["Questions", "If you’d like to know more, please get in touch through the contact page."],
      ]}
    />
  );
}
