import { pageHead } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/text-pages";
export const Route = createFileRoute("/returns")({
  head: () => pageHead("Returns & refunds", "Returns and refunds information for VANAM orders."),
  component: Returns,
});
function Returns() {
  return (
    <PolicyPage
      title="Returns & refunds"
      eyebrow="THE PRACTICAL DETAILS"
      intro="We want every coffee experience to feel right. Our returns and refunds policy is being finalised and will be published here."
      sections={[
        [
          "Damaged or incorrect orders",
          "The process and time limits for damaged or incorrect orders will be shared here once confirmed.",
        ],
        [
          "Refunds",
          "Refund eligibility and processing times will be published here once confirmed.",
        ],
        ["Questions", "Reach out through the contact page and we’ll be glad to help."],
      ]}
    />
  );
}
