import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { FESTIVAL } from "@/lib/site-data";

const LINKS = [
  { label: "LINEUP", href: "#lineup" },
  { label: "FESTIVAL", href: "#festival" },
  { label: "TICKETS", href: "#tickets" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid ? "border-b-2 border-jolt bg-ink" : "border-b border-bone/15 bg-ink/40 backdrop-blur-[2px]"
      )}
    >
      <div className="flex items-center justify-between gap-4 px-3 sm:px-6">
        <a
          href="#top"
          className="font-display text-base leading-none tracking-tight text-bone py-3 sm:text-lg"
        >
          JINKS<span className="text-jolt">.CO</span>
        </a>

        <nav className="hidden items-center gap-7 font-mono text-[10px] uppercase tracking-[0.28em] md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-bone/70 transition-colors hover:text-jolt">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.28em] text-bone/40 sm:inline">
            {FESTIVAL.datesShort}
          </span>
          <a
            href="#tickets"
            className="bg-jolt px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink transition-colors hover:bg-bone sm:px-4"
          >
            GET TICKETS
          </a>
        </div>
      </div>
    </header>
  );
}