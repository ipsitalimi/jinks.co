import { Image } from "@/components/ui/image";
import { PHOTOS } from "@/lib/site-data";
import { Star, Tape, Label } from "./Deco";

const MENU = [
  ["BURGER", "450"],
  ["FRIES", "250"],
  ["TACOS", "350"],
  ["BOWL", "400"],
  ["BEER", "350"],
  ["KOMBUCHA", "300"],
];

export default function Festival() {
  return (
    <section id="festival" className="relative overflow-hidden bg-ink px-4 pb-24 pt-4 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-bone/15 pt-5">
        <Label>03 / THE FESTIVAL</Label>
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone/35 sm:text-[10px]">
          3 STAGES / 24 ACTS / 38 HOURS
        </span>
      </div>

      <h2
        data-reveal
        className="mt-5 whitespace-nowrap font-display uppercase leading-[0.8] tracking-[-0.04em] text-bone"
        style={{ fontSize: "clamp(1.5rem, 5.6vw, 4.6rem)" }}
      >
        THREE STAGES<span className="text-jolt">,</span> ONE YARD
      </h2>

      <div className="mt-10 grid grid-cols-12 gap-x-4 gap-y-16">
        {/* spread A — drummer */}
        <div className="col-span-12 lg:col-span-8">
          <div data-parallax="0.12" className="relative rotate-[-1.5deg]">
            <Image
              src={PHOTOS.drummer}
              alt="Drummer seen from behind, facing a crowd in orange haze"
              className="h-[260px] w-full sm:h-[400px] lg:h-[440px]"
            />
            <Tape className="-top-3 left-8 -rotate-3" />
            <span className="absolute -bottom-3 right-5 bg-ink px-2 py-1 font-mono text-[9px] uppercase tracking-[0.25em] text-jolt">
              MAIN DOCK — 19:00
            </span>
          </div>
        </div>

        <div className="col-span-12 flex flex-col justify-end lg:col-span-4 lg:pl-6">
          <Star className="mb-4 h-4 w-4 text-jolt" />
          <h3
            className="font-display uppercase leading-[0.85] text-bone"
            style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.6rem)" }}
          >
            MAIN
            <br />
            DOCK
          </h3>
          <p className="mt-4 font-mono text-[13px] leading-[1.9] text-bone/60">
            The big one. Six thousand people on concrete, a sound rig borrowed from a
            warehouse rave that never ended. Headliners, breakcore and one very long
            encore nobody books.
          </p>
          <dl className="mt-6 space-y-1.5 border-t border-bone/15 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/45">
            <div className="flex justify-between gap-4">
              <dt>CAPACITY</dt>
              <dd className="text-bone/80">6,000</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>DOORS</dt>
              <dd className="text-bone/80">18:00</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>CURFEW</dt>
              <dd className="text-bone/80">04:00</dd>
            </div>
          </dl>
        </div>

        {/* spread B — disco ball, tall crop */}
        <div className="relative col-span-12 sm:col-span-6 lg:col-span-4">
          <div data-slide className="relative rotate-[1.5deg]">
            <Image
              src={PHOTOS.disco}
              alt="Mirror ball catching orange light above the dancefloor"
              className="h-[420px] w-full sm:h-[520px]"
            />
            <Tape className="-top-3 right-6 rotate-[6deg]" />
          </div>
          <h3
            className="mt-5 font-display uppercase leading-[0.85] text-jolt"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.6rem)" }}
          >
            FURNACE
          </h3>
          <p className="mt-2 font-mono text-[11px] uppercase leading-[1.9] tracking-[0.1em] text-bone/45">
            THE SMALL ROOM. HOT, DARK,<br />NO PHONES ON THE RAIL.
          </p>
        </div>

        {/* spread C — food stall + menu board */}
        <div className="col-span-12 sm:col-span-6 lg:col-span-4">
          <div data-parallax="0.14" className="relative rotate-[-2.5deg]">
            <Image
              src={PHOTOS.food}
              alt="Festival food and drinks stand lit in orange at night"
              className="h-[240px] w-full sm:h-[290px]"
            />
            <Tape className="-top-3 left-6 -rotate-6" />
          </div>
          <p className="mt-6 font-mono text-[11px] leading-[1.9] text-bone/60">
            Two food stands, one coffee cart that runs until the last act, and a
            queue at the kombucha tap that makes no sense to anyone.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:pt-2">
          <div className="border-2 border-bone/25 bg-[#0b0b0b] p-5">
            <div className="flex items-center justify-between border-b border-bone/20 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-jolt">MENU —</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-bone/35">CASH / CARD</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {MENU.map(([item, price]) => (
                <li key={item} className="flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/80">
                  <span>{item}</span>
                  <span className="h-px flex-1 bg-bone/20" />
                  <span className="text-jolt">{price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[9px] uppercase leading-[1.8] tracking-[0.2em] text-bone/35">
              OPEN 17:00 — 03:30
              <br />
              VEGAN OPTIONS AT EVERY STAND
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}