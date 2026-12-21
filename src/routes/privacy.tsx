import { pageHead } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/text-pages";
export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy policy", "How VANAM handles your information."),
  component: Privacy,
});
function Privacy() {
  return (
    <PolicyPage
      title="Privacy policy"
      eyebrow="YOUR INFORMATION"
      intro="A short, plain description of how this website handles information today. A full privacy notice will be published here before we begin taking orders."
      sections={[
        [
          "Your bag",
          "The contents of your bag are stored in your browser’s local storage so they persist between pages. They stay on your device.",
        ],
        [
          "Contact form",
          "The contact form opens your own email app with your message ready to send. We don’t receive anything until you send that email.",
        ],
        [
          "Accounts",
          "If you create an account, your email address and password are used to sign you in.",
        ],
      ]}
    />
  );
}
