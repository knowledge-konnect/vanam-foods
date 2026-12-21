import { pageHead } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/track-order")({
  head: () => pageHead("Track an order", "Track your VANAM delivery.", { noindex: true }),
  component: TrackOrder,
});

function TrackOrder() {
  return (
    <section className="content-page account-page">
      <Link to="/account" className="text-link">
        <ArrowLeft size={15} /> My account
      </Link>
      <p className="eyebrow">VANAM DELIVERY</p>
      <h1>
        Track an order<span className="title-period">.</span>
      </h1>
      <div className="account-panel">
        <h2>Nothing to track yet.</h2>
        <p className="sample-note">
          Online ordering is opening soon. Once you’ve placed an order, you’ll be able to follow its
          delivery here.
        </p>
        <Link to="/contact" className="text-link">
          Contact VANAM
        </Link>
      </div>
    </section>
  );
}
