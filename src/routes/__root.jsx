import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import appCss from "@/index.css?url";

function SiteError({ error }) {
  return (
    <main className="min-h-screen bg-[#111] p-10 text-[#f5f0e8]">
      <h1 className="font-display text-4xl">Something went wrong.</h1>
      <p className="mt-4 font-mono text-sm text-[#ff7900]">
        {error?.message ?? "An unexpected error occurred."}
      </p>
    </main>
  );
}

function SiteNotFound() {
  return (
    <main className="min-h-screen bg-[#111] p-10 text-[#f5f0e8]">
      <h1 className="font-display text-6xl">404 — LOST?</h1>
      <a className="mt-6 inline-block font-mono underline" href="/">Back to JINKS</a>
    </main>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "JINKS.CO — Loud Music. Bad Ideas. Good People." },
      {
        name: "description",
        content:
          "JINKS.CO is an independent electronic music festival at Dockyard 9, Rotterdam. Three nights, 24 acts, no dress code.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bowlby+One+SC&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  errorComponent: SiteError,
  notFoundComponent: SiteNotFound,
  shellComponent: RootDocument,
  component: () => <Outlet />,
});

function RootDocument({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body data-react-root="true">
        {children}
        <Scripts />
      </body>
    </html>
  );
}
