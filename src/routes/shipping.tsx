import { pageHead } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/text-pages";
export const Route = createFileRoute("/shipping")({
  head: () => pageHead("Shipping policy", "Delivery information for VANAM orders."),
  component: Shipping,
});
function Shipping() {
  return (
    <PolicyPage
      title="Shipping policy"
      eyebrow="THE PRACTICAL DETAILS"
      intro="We’re finalising our delivery details and will publish them here once they’re confirmed."
      sections={[
        [
          "Delivery timing and areas",
          "Delivery timelines and the areas we deliver to will be shared here once confirmed.",
        ],
        [
          "Delivery charges",
          "Any delivery charges will be shown here and at checkout once online ordering opens.",
        ],
        [
          "Need a hand?",
          "For delivery questions in the meantime, please get in touch through the contact page.",
        ],
      ]}
    />
  );
}
