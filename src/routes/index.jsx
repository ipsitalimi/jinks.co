import { createFileRoute } from "@tanstack/react-router";
import Loader from "@/components/site/Loader";
import SiteMotion from "@/components/site/SiteMotion";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Intro from "@/components/site/Intro";
import Artists from "@/components/site/Artists";
import Festival from "@/components/site/Festival";
import Countdown from "@/components/site/Countdown";
import Tickets from "@/components/site/Tickets";
import SiteFooter from "@/components/site/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JINKS.CO — Loud Music. Bad Ideas. Good People." },
      {
        name: "description",
        content:
          "JINKS.CO — an independent electronic music festival at Dockyard 9, Rotterdam. 12—14 June 2027. 24 acts, three stages, one yard.",
      },
      { property: "og:title", content: "JINKS.CO — Loud Music. Bad Ideas. Good People." },
      {
        property: "og:description",
        content: "Independent electronic music. Dockyard 9, Rotterdam. 12—14 June 2027.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="relative min-h-screen bg-ink">
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Artists />
        <Festival />
        <Countdown />
        <Tickets />
      </main>
      <SiteFooter />
      <SiteMotion />
      <div
        aria-hidden="true"
        className="paper-tex pointer-events-none fixed inset-0 z-[45] opacity-[0.05]"
      />
    </div>
  );
}