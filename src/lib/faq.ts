import { whatsappNumber } from "@/lib/site";
import { categoryLabels, productCategories, productsInCategory } from "@/lib/products";

export type Faq = { q: string; a: string };

const categoryNames = productCategories
  .filter((category) => productsInCategory(category).length > 0)
  .map((category) => categoryLabels[category].toLowerCase());
const joined =
  categoryNames.length > 1
    ? `${categoryNames.slice(0, -1).join(", ")} and ${categoryNames[categoryNames.length - 1]}`
    : (categoryNames[0] ?? "");

const offer: Faq = {
  q: "What does VANAM offer?",
  a: `A small, curated range of ${joined}, with coffee as the flagship category. Browse the shop to see every product and pack size.`,
};
const orderOnline: Faq = {
  q: "Can I order online yet?",
  a: "Not yet. Online ordering is opening soon. You can browse the collection and keep items in your bag in the meantime.",
};
const brew: Faq = {
  q: "Where can I learn how to brew coffee?",
  a: "The Coffee Guide covers South Indian filter, French press, espresso, and pour-over methods.",
};
const origins: Faq = {
  q: "What do you share about product origins?",
  a: "Origin and sourcing information is shared as it is confirmed; some product details are still to be verified.",
};
const contact: Faq = {
  q: "How can I contact you?",
  a: `Use the contact page to send us a note by email.${whatsappNumber ? " You can also message us on WhatsApp." : ""} We’ll add more ways to reach us as they become available.`,
};

/** Shown on the home page. */
export const homeFaqs: Faq[] = [offer, orderOnline, brew, origins, contact];

/** Shown on /faq. Delivery, returns and payment answers say only what is true today. */
export const allFaqs: Faq[] = [
  offer,
  orderOnline,
  {
    q: "How do I choose a pack size?",
    a: "Each product shows its available pack sizes with their prices. Choose a size on the product card or the product page, then add it to your bag.",
  },
  {
    q: "How much does delivery cost, and how long does it take?",
    a: "We’re finalising our delivery details (areas, timelines and charges). They’ll be published on the Shipping page once confirmed.",
  },
  {
    q: "What is your returns and refund policy?",
    a: "Our returns and refunds policy is being finalised and will be published on the Returns & refunds page.",
  },
  {
    q: "How can I pay?",
    a: "Online payment isn’t available yet. Payment options will be shared when online ordering opens.",
  },
  brew,
  origins,
  contact,
];
