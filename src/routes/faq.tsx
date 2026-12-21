import { FaqList } from "@/components/faq";
import { allFaqs } from "@/lib/faq";
import { pageHead, whatsappLink } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "FAQ",
      "Answers to common questions about the VANAM collection, pack sizes, ordering, delivery and contact.",
    ),
  component: Faq,
});

function Faq() {
  const whatsapp = whatsappLink("Hello VANAM, I have a question.");
  return (
    <section className="content-page faq-page">
      <p className="eyebrow">QUESTIONS, ANSWERED</p>
      <h1>
        FAQ<span className="title-period">.</span>
      </h1>
      <p className="page-lede">
        The essentials about the collection, ordering and getting in touch. If something isn’t
        covered, we’re happy to help.
      </p>
      <FaqList items={allFaqs} />
      <div className="help-links">
        <p className="eyebrow">STILL NEED HELP?</p>
        <div>
          <Link className="text-link" to="/contact">
            Contact us <ArrowRight size={15} />
          </Link>
          {whatsapp && (
            <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">
              Chat on WhatsApp <ArrowRight size={15} />
            </a>
          )}
          <Link className="text-link" to="/shipping">
            Shipping <ArrowRight size={15} />
          </Link>
          <Link className="text-link" to="/returns">
            Returns &amp; refunds <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
