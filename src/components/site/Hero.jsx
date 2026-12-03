import { Image } from "@/components/ui/image";
import { PHOTOS, FESTIVAL } from "@/lib/site-data";
import { Star, Arrow, Tape } from "./Deco";

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink pt-12 sm:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[59.5%] z-20 hidden w-px bg-jolt/45 lg:block" />

      <div className="relative z-30 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-y border-bone/15 px-4 py-2 font-mono text-[8px] uppercase tracking-[0.25em] text-bone/45 sm:px-6 sm:text-[9px] lg:gap-4">
        <span className="text-jolt">INDEPENDENT ELECTRONIC MUSIC</span>
        <span>{FESTIVAL.dates}</span>
        <span className="hidden md:inline">{FESTIVAL.venue} / {FESTIVAL.city}</span>
        <span className="hidden lg:inline">24 ACTS — 3 NIGHTS</span>
      </div>

      <div className="relative min-h-[760px] overflow-hidden px-4 pb-16 pt-5 sm:min-h-[850px] sm:px-6 lg:min-h-[790px] lg:px-6 lg:pb-12">
        <div className="pointer-events-none absolute -right-10 top-[13%] h-[470px] w-[49%] border-l border-jolt/20 lg:block" />

        <div className="relative z-10 flex items-start">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.38em] text-bone/45 sm:text-[9px]">
              <Star className="h-3 w-3 shrink-0 text-jolt" />
              FESTIVAL OF NOISE / VOL. 07
            </div>
            <h1 aria-label="JINKS dot CO" className="whitespace-nowrap font-display uppercase leading-[0.72] tracking-[-0.065em] text-bone" style={{ fontSize: "clamp(5rem, 17.2vw, 16rem)" }}>
              JINKS<span className="text-jolt">.CO</span>
            </h1>
          </div>
          <div className="hidden shrink-0 pt-2 text-right font-mono text-[9px] uppercase leading-[1.9] tracking-[0.24em] text-bone/40 sm:block lg:mr-[1%]">
            DOCKYARD 9<br />ROTTERDAM, NL<br />18:00 — 04:00
          </div>
        </div>

        <div className="relative z-20 mt-10 grid grid-cols-12 items-start lg:mt-12">
          <div className="relative z-30 col-span-12 lg:col-span-7 lg:pt-5">
            <div className="mb-3 font-mono text-[9px] uppercase tracking-[0.32em] text-bone/40 sm:text-[10px]">
              12—14 JUNE 2027 <span className="mx-2 text-jolt">/</span> ROTTERDAM, NL
            </div>
            <h2 className="font-display uppercase leading-[0.79] tracking-[-0.045em]" style={{ fontSize: "clamp(3rem, 7.2vw, 7.4rem)" }}>
              <span className="block text-bone">LOUD MUSIC.</span>
              <span className="block text-jolt">BAD IDEAS.</span>
              <span className="block pl-[9%] text-outline">GOOD PEOPLE.</span>
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href="#tickets" className="group inline-flex items-center gap-4 bg-jolt px-5 py-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-bone">
                GET TICKETS <Arrow className="h-4 w-8 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <span className="font-mono text-[9px] uppercase leading-[1.8] tracking-[0.16em] text-bone/45">
                FROM €59 — EARLY BIRD<br />CLOSES 01.03.27
              </span>
            </div>
          </div>

          <div data-parallax="0.08" className="relative col-span-12 mt-14 min-h-[370px] sm:min-h-[460px] lg:col-span-5 lg:mt-[-1.5rem] lg:min-h-[520px]">
            <figure className="absolute right-[-5%] top-0 z-0 w-[88%] rotate-[2deg] sm:right-[-2%] lg:right-[-10%] lg:w-[112%]">
              <Image src={PHOTOS.crowd} alt="JINKS.CO festival crowd beneath a wall of orange stage light" className="h-[255px] w-full sm:h-[350px] lg:h-[390px]" />
              <Tape className="-top-3 left-[44%] -rotate-3" />
              <figcaption className="mt-2 text-right font-mono text-[8px] uppercase tracking-[0.25em] text-bone/40">MAIN DOCK / 01:42 AM</figcaption>
            </figure>

            <figure className="absolute left-[-1%] top-[42%] z-20 w-[61%] -rotate-[5deg] sm:top-[39%] lg:left-[-13%] lg:top-[43%] lg:w-[68%]">
              <Image src={PHOTOS.drumming} alt="View from behind the drummer across the kit towards the crowd" className="h-[190px] w-full sm:h-[245px] lg:h-[255px]" />
              <Tape className="-top-3 right-[16%] rotate-6" />
              <figcaption className="mt-2 font-mono text-[8px] uppercase tracking-[0.2em] text-bone/45">FEEL IT FROM THE BACKLINE</figcaption>
            </figure>

            <figure className="absolute bottom-[-1%] right-[0%] z-30 w-[48%] rotate-[4deg] sm:bottom-[-3%] sm:right-[1%] lg:right-[-3%] lg:w-[51%]">
              <Image src={PHOTOS.singer} alt="Live vocalist caught mid-performance" className="h-[155px] w-full sm:h-[195px] lg:h-[205px]" />
              <Tape className="-top-3 left-[35%] -rotate-6" />
              <figcaption className="mt-2 text-right font-mono text-[8px] uppercase tracking-[0.2em] text-bone/45">NO QUIET PARTS</figcaption>
            </figure>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between border-t border-bone/15 pt-3 font-mono text-[8px] uppercase tracking-[0.25em] text-bone/35 sm:left-6 sm:right-6">
          <span>J / 001</span>
          <span className="hidden sm:inline">51°55' N&nbsp; 4°29' E</span>
          <span>SCROLL ↓</span>
        </div>
        <span aria-hidden="true" className="absolute left-[58.4%] top-[45%] z-30 hidden text-xl text-jolt lg:block">✳</span>
        <span aria-hidden="true" className="absolute bottom-[19%] right-[4%] z-30 hidden text-lg text-jolt lg:block">✳</span>
      </div>
    </section>
  );
}
