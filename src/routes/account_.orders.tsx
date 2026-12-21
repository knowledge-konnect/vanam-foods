import { pageHead } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

// "account_" opts out of nesting under /account, so this page renders on its own at /account/orders.
export const Route = createFileRoute("/account_/orders")({
  head: () => pageHead("My orders", "Your VANAM order history.", { noindex: true }),
  component: Orders,
});

function Orders() {
  return (
    <section className="content-page account-page">
      <Link to="/account" className="text-link">
        <ArrowLeft size={15} /> My account
      </Link>
      <p className="eyebrow">YOUR VANAM ACCOUNT</p>
      <h1>
        My Orders<span className="title-period">.</span>
      </h1>
      <div className="account-panel">
        <h2>No orders yet.</h2>
        <p className="sample-note">
          Online ordering is opening soon. Once it does, your orders will appear here.
        </p>
        <Link to="/shop" className="button button-dark">
          Browse the collection
        </Link>
      </div>
    </section>
  );
}
