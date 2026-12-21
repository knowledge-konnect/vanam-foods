import { brand, pageHead, whatsappLink } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Get in touch with VANAM about coffee and the Araku collection."),
  component: Contact,
});

function Contact() {
  const [opened, setOpened] = useState(false);
  const whatsapp = whatsappLink("Hello VANAM, I have a question.");

  // No server is connected yet, so the form hands the message to the visitor's own email app.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Message from ${name} via ${brand.name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${brand.contactEmail}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <section className="content-page contact-page">
      <p className="eyebrow">WE’D LOVE TO HEAR FROM YOU</p>
      <h1>
        Let’s talk VANAM<span className="title-period">.</span>
      </h1>
      <p className="page-lede">
        Questions about the collection, or just a hello? Write to us below and we’ll open your email
        app with your message ready to send.
      </p>
      <div className="contact-layout">
        <div className="contact-details">
          <a href={`mailto:${brand.contactEmail}`}>
            {brand.contactEmail} <ArrowRight size={15} />
          </a>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noreferrer">
              Chat with us on WhatsApp <ArrowRight size={15} />
            </a>
          )}
          <div className="help-links">
            <p className="sample-note">
              Online ordering isn’t open yet. For questions about products, pack sizes or when
              ordering opens, write to us here.
            </p>
            <p className="eyebrow">QUICK ANSWERS</p>
            <div>
              <Link className="text-link" to="/faq">
                FAQ <ArrowRight size={15} />
              </Link>
              <Link className="text-link" to="/shipping">
                Shipping <ArrowRight size={15} />
              </Link>
              <Link className="text-link" to="/returns">
                Returns &amp; refunds <ArrowRight size={15} />
              </Link>
              <Link className="text-link" to="/guide">
                Coffee guide <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
        <form className="checkout-form" onSubmit={submit}>
          <label>
            Your name
            <input name="name" required autoComplete="name" placeholder="Your name" />
          </label>
          <label>
            Email address
            <input
              name="email"
              required
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Your message
            <textarea name="message" required rows={5} placeholder="Tell us what’s on your mind" />
          </label>
          <button className="button button-dark" type="submit">
            Send by email
            <ArrowRight size={16} />
          </button>
          {opened && (
            <p className="sample-note" role="status">
              Your email app should have opened. If it didn’t, write to us at {brand.contactEmail}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
