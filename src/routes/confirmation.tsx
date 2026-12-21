import { pageHead } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";

export const Route = createFileRoute("/confirmation")({
  head: () =>
    pageHead("Order status", "Online ordering from VANAM is opening soon.", { noindex: true }),
  component: Confirmation,
});

function Confirmation() {
  return (
    <section className="confirmation-page">
      <span className="confirmation-icon">
        <Clock />
      </span>
      <p className="eyebrow">NO ORDER PLACED</p>
      <h1>
        Online ordering
        <br />
        <em>opens soon.</em>
      </h1>
      <p>We aren’t taking orders online yet, so nothing has been placed or charged.</p>
      <Link to="/shop" className="button button-dark">
        Back to the collection <ArrowRight size={16} />
      </Link>
    </section>
  );
}
