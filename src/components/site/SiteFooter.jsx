import { Label, Star } from "./Deco";

const NAV = [
  { label: "LINEUP", href: "#lineup" },
  { label: "THE FESTIVAL", href: "#festival" },
  { label: "TICKETS", href: "#tickets" },
  { label: "WHAT THIS IS", href: "#about" },
];

const SOCIAL = [
  { label: "INSTAGRAM", href: "https://www.instagram.com/" },
  { label: "SPOTIFY", href: "https://open.spotify.com/" },
  { label: "RESIDENT ADVISOR", href: "https://ra.co/" },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink px-4 pt-14 sm:px-6">
      <div className="grid grid-cols-12 gap-y-10 border-t border-bone/15 pt-8">
        <div className="col-span-12 sm:col-span-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Star className="h-3 w-3 text-jolt" />
            <Label>JINKS.CO — VOL. 07</Label>
          </div>
          <p className="mt-3 max-w-[240px] font-mono text-[10px] uppercase leading-[1.9] tracking-[0.16em] text-bone/45">
            Independent electronic music since 2019. Dockyard 9, Rotterdam. Built by people
            who should know better.
          </p>
        </div>

        <nav className="col-span-6 sm:col-span-3 lg:col-span-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone/30">NAVIGATE</span>
          <ul className="mt-3 space-y-1.5">
            {NAV.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/70 transition-colors hover:text-jolt"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-6 sm:col-span-3 lg:col-span-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone/30">ELSEWHERE</span>
          <ul className="mt-3 space-y-1.5">
            {SOCIAL.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/70 transition-colors hover:text-jolt"
                >
                  {l.label} ↗
                </a>
              </li>
            ))}
            <li>
              <a
                href="mailto:hello@jinks.co"
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/70 transition-colors hover:text-jolt"
              >
                HELLO@JINKS.CO
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 flex items-end gap-2 overflow-hidden">
        <h2
          className="whitespace-nowrap font-display uppercase leading-[0.72] tracking-[-0.055em] text-bone"
          style={{ fontSize: "clamp(3.6rem, 19vw, 16rem)" }}
        >
          JINKS<span className="text-jolt">.CO</span>
        </h2>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-bone/15 py-4 font-mono text-[9px] uppercase tracking-[0.24em] text-bone/35">
        <span>© 2027 JINKS.CO</span>
        <span className="hidden sm:inline">NO REFUNDS / NO REQUESTS</span>
        <a href="#top" className="transition-colors hover:text-jolt">
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}