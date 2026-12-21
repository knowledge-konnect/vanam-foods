import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import { CartProvider, SiteFrame } from "@/components/storefront";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <section className="content-page not-found-page">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>
        This path wandered off<span className="title-period">.</span>
      </h1>
      <p className="page-lede">
        The page you’re looking for doesn’t exist or has moved. Head back to the collection and
        start again.
      </p>
      <div className="not-found-actions">
        <Link className="button button-dark" to="/">
          Back to home
        </Link>
        <Link className="button button-outline-dark" to="/shop">
          Explore products
        </Link>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <section className="content-page not-found-page">
      <p className="eyebrow">SOMETHING WENT WRONG</p>
      <h1>
        This page didn’t load<span className="title-period">.</span>
      </h1>
      <p className="page-lede">Please try again, or head back to the home page.</p>
      <div className="not-found-actions">
        <button
          type="button"
          className="button button-dark"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          Try again
        </button>
        <a className="button button-outline-dark" href="/">
          Go home
        </a>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "VANAM — ARAKU NATURALS | A considered collection from Araku Valley" },
      {
        name: "description",
        content:
          "Coffee and carefully selected natural products inspired by the hills of Araku, Andhra Pradesh.",
      },
      { name: "author", content: "VANAM" },
      { property: "og:site_name", content: "VANAM" },
      {
        property: "og:title",
        content: "VANAM — ARAKU NATURALS | A considered collection from Araku Valley",
      },
      {
        property: "og:description",
        content:
          "Coffee and carefully selected natural products inspired by the hills of Araku, Andhra Pradesh.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "VANAM — ARAKU NATURALS | A considered collection from Araku Valley",
      },
      {
        name: "twitter:description",
        content:
          "Coffee and carefully selected natural products inspired by the hills of Araku, Andhra Pradesh.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=DM+Sans:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg?v=2", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <CartProvider>
        <SiteFrame>
          <Outlet />
        </SiteFrame>
      </CartProvider>
    </QueryClientProvider>
  );
}
