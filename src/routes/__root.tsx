import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { ConsentSystem } from "../components/ConsentSystem";

function NotFoundComponent() {
  return (
    <div className="error-shell">
      <div className="error-shell-card">
        <p className="studio-eyebrow" style={{ justifyContent: "center" }}>
          <span className="studio-eyebrow-dot" aria-hidden="true" />
          404 · PAGE NOT FOUND
        </p>
        <h1 className="error-shell-code">404</h1>
        <h2 className="error-shell-title">This studio page couldn&apos;t be found.</h2>
        <p className="error-shell-copy">
          The page you requested may have moved or the address may contain a typo. Browse our
          portfolio collections or start a project enquiry below.
        </p>
        <div className="error-shell-actions">
          <Link to="/" className="btn-studio-primary">
            Return to Home →
          </Link>
          <Link to="/services/full-brand-launch" className="btn-studio-secondary">
            Full Brand Launch
          </Link>
          <Link to="/work" className="btn-studio-secondary">
            View Work
          </Link>
          <Link to="/contact" className="btn-studio-secondary">
            Contact Studio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="error-shell">
      <div className="error-shell-card">
        <p className="studio-eyebrow" style={{ justifyContent: "center" }}>
          <span className="studio-eyebrow-dot" aria-hidden="true" />
          TEMPORARY ISSUE
        </p>
        <h1 className="error-shell-title">This page didn&apos;t load cleanly</h1>
        <p className="error-shell-copy">
          Something unexpected interrupted rendering on our side. Try reloading or return to the
          studio homepage.
        </p>
        <div className="error-shell-actions">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset?.();
            }}
            className="btn-studio-primary"
          >
            Try Again
          </button>
          <a href="/" className="btn-studio-secondary">
            Return Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Designmela Studio | AI Visual Production, Video & Creative Content" },
      {
        name: "description",
        content:
          "Designmela Studio creates AI-powered product visuals, engaging videos and distinctive social media content for modern brands.",
      },
      { name: "theme-color", content: "#F4F1E9" },
      {
        property: "og:title",
        content: "Designmela Studio | AI Visual Production, Video & Creative Content",
      },
      {
        property: "og:description",
        content:
          "Designmela Studio creates AI-powered product visuals, engaging videos and distinctive social media content for modern brands.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Designmela Studio" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Designmela Studio | AI Visual Production, Video & Creative Content",
      },
      {
        name: "twitter:description",
        content:
          "We transform products and ideas into distinctive visuals, engaging videos and creative content for modern brands.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "alternate icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "apple-touch-icon", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@300;400;500;600;700&display=swap",
      },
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
      <Outlet />
      <ConsentSystem />
    </QueryClientProvider>
  );
}
