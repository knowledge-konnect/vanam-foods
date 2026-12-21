// Single source for brand strings and page metadata so every route stays consistent.
export const brand = {
  name: "VANAM",
  descriptor: "ARAKU NATURALS",
  tagline: "Rooted in Nature. Inspired by the Hills.",
  // OWNER TO CONFIRM: set VITE_CONTACT_EMAIL to the real VANAM inbox (see OWNER_NOTES.md).
  contactEmail: import.meta.env["VITE_CONTACT_EMAIL"] || "hello@araku.coffee",
} as const;

type HeadOptions = { noindex?: boolean };

/** Per-route <head>: unique title + description, optional noindex for transactional pages. */
export function pageHead(title: string, description: string, options: HeadOptions = {}) {
  const fullTitle = `${title} | ${brand.name} — ${brand.descriptor}`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      ...(options.noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
  };
}

// WhatsApp support. Nothing is shown unless a real number is configured (VITE_WHATSAPP_NUMBER).
// wa.me needs the country code, so a bare 10-digit Indian number gets 91 prefixed.
const rawWhatsapp = String(import.meta.env["VITE_WHATSAPP_NUMBER"] ?? "").replace(/\D/g, "");
export const whatsappNumber =
  rawWhatsapp.length === 10
    ? `91${rawWhatsapp}`
    : rawWhatsapp.length >= 11
      ? rawWhatsapp
      : undefined;

export function whatsappLink(message?: string): string | undefined {
  if (!whatsappNumber) return undefined;
  return `https://wa.me/${whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
