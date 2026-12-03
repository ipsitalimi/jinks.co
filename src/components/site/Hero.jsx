import { Image } from "@/components/ui/image";
import { PHOTOS, FESTIVAL } from "@/lib/site-data";
import { Star, Arrow, Tape } from "./Deco";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink pt-12 sm:pt-14">
      {/* the 60/40 rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[60%] z-30 hidden w-px bg-jolt/50 lg:block"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-b border-bone/15 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.28em] text-bone/45 sm:px-6 sm:text-[10px]">
        <span className="text-jolt">INDEPENDENT ELECTRONIC MUSIC</span>
        <span className="hidden sm:inline">{FESTIVAL.dates}</span>
        <span>
          {FESTIVAL.venue} / {FESTIVAL.city}
        </span>
        <span className="hidden lg:inline">24 ACTS — 3 NIGHTS</span>
      </div>

      <div className="relative grid grid-cols-12">
        {/* wordmark, deliberately wider than its column */}
        <div className="relative z-10 col-span-12 px-3 pt-4 sm:px-6 sm:pt-6 lg:col-span-8">
          <h1
            className="font-display uppercase leading-[0.74] tracking-[-0.055em] text-bone"
            style={{ fontSize: "clamp(4rem, 15.5vw, 13rem)" }}
          >
            JINKS<span className="text-jolt">.CO</span>
          </h1>
          <div className="mt-2 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.4em] text-bone/40 sm:text-[10px]">
            <Star className="h-3 w-3 text-jolt" />
            FESTIVAL OF NOISE / VOL. 07
          </div>
        </div>

        {/* right column labels */}
        <div className="col-span-12 flex items-end justify-between gap-6 border-bone/10 px-4 pb-6 pt-8 sm:px-6 lg:col-span-4 lg:border-l lg:pl-6">
          <div>
            <div className="font-display text-3xl leading-none text-bone sm:text-4xl">12—14</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-jolt">JUNE 2027</div>
          </div>
          <div className="text-right font-mono text-[10px] uppercase leading-[1.9] tracking-[0.2em] text-bone/45">
            DOCKYARD 9<br />
            ROTTERDAM, NL<br />
            18:00 — 04:00
          </div>
        </div>
      </div>

      {/* statement + pasted photographs */}
      <div className="relative grid grid-cols-12 items-start pb-24 pt-8 sm:pb-32 lg:pb-20 lg:pt-0">
        <div className="relative z-20 col-span-12 px-4 sm:px-6 lg:col-span-7 lg:pt-14">
          <h2
            className="font-display uppercase leading-[0.84] tracking-[-0.035em]"
            style={{ fontSize: "clamp(2rem, 5.2vw, 4.4rem)" }}
          >
            <span className="block text-bone">LOUD MUSIC.</span>
            <span className="block text-jolt">BAD IDEAS.</span>
            <span className="block pl-[8%] text-outline">GOOD PEOPLE.</span>
          </h2>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a
              href="#tickets"
              className="group inline-flex items-center gap-3 bg-jolt px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-ink transition-colors hover:bg-bone"
            >
              GET TICKETS
              <Arrow className="h-4 w-9 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-bone/45">
              FROM €59 — EARLY BIRD
              <br />
              CLOSES 01.03.27
            </span>
          </div>
        </div>

        {/* photographic stack */}
        <div
          data-parallax="0.1"
          className="relative z-0 col-span-12 mt-14 px-4 sm:px-6 lg:col-span-5 lg:mt-0 lg:px-0 lg:pr-6 lg:pt-4"
        >
          <div className="relative mx-auto w-[88%] max-w-[400px] lg:mx-0 lg:ml-4 lg:w-[104%] lg:max-w-none">
            <div className="relative rotate-[-3.5deg]">
              <Image
                src={PHOTOS.crowd}
                alt="Crowd at JINKS.CO with arms raised in orange stage light"
                className="h-[280px] w-full sm:h-[360px]"
              />
              <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-6" />
            </div>
            <div className="absolute -bottom-12 -left-4 w-[54%] rotate-[6deg] sm:-left-8">
              <Image
                src={PHOTOS.singer}
                alt="Vocalist mid-song under a hot orange spotlight"
                className="h-[180px] w-full sm:h-[220px]"
              />
              <Tape className="-top-2 left-6 rotate-[5deg]" />
            </div>
            <div className="absolute -right-2 top-1/2 hidden w-[36%] rotate-[-8deg] sm:block">
              <Image
                src={PHOTOS.dj}
                alt="DJ working the mixer in orange haze"
                className="h-[130px] w-full"
              />
              <Tape className="-top-2 right-2 -rotate-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 hidden font-mono text-[9px] uppercase tracking-[0.35em] text-bone/30 lg:block">
        SCROLL ↓
      </div>
    </section>
  );
}