import { useState } from "react";
import { Image } from "@/components/ui/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ARTISTS, MORE_NAMES } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Tape, Label, Arrow } from "./Deco";

const POS = [
  "col-span-12 sm:col-span-7 lg:col-span-5",
  "col-span-12 sm:col-span-5 lg:col-span-4 lg:mt-16",
  "col-span-12 sm:col-span-6 lg:col-span-3 lg:mt-2",
  "col-span-12 sm:col-span-6 lg:col-span-4 lg:mt-6",
  "col-span-12 sm:col-span-6 lg:col-span-4 lg:-mt-20",
  "col-span-12 sm:col-span-6 lg:col-span-4 lg:mt-10",
];

const HEIGHTS = [
  "h-[300px] sm:h-[380px]",
  "h-[260px] sm:h-[300px]",
  "h-[300px] sm:h-[340px]",
  "h-[240px] sm:h-[300px]",
  "h-[320px] sm:h-[400px]",
  "h-[260px] sm:h-[320px]",
];

const TAPES = [
  "-top-3 left-1/2 -translate-x-1/2 -rotate-3",
  "-top-2 right-4 rotate-6",
  "-top-3 left-6 -rotate-6",
  "-top-2 left-1/2 -translate-x-1/2 rotate-2",
  "-top-3 right-8 rotate-3",
  "-top-2 left-4 -rotate-3",
];

export default function Artists() {
  const [active, setActive] = useState(null);

  return (
    <section id="lineup" className="relative overflow-hidden bg-ink px-4 pb-24 pt-4 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-bone/15 pt-5">
        <Label>04 / LINEUP</Label>
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone/35 sm:text-[10px]">
          6 OF 24 ANNOUNCED
        </span>
      </div>

      <div className="relative mt-4">
        <h2
          data-reveal
          className="whitespace-nowrap font-display uppercase leading-[0.78] tracking-[-0.05em] text-bone"
          style={{ fontSize: "clamp(2.9rem, 13.5vw, 10.5rem)" }}
        >
          THE LINEUP
        </h2>
        <span className="absolute right-0 top-1 hidden font-mono text-[9px] uppercase tracking-[0.3em] text-jolt sm:block">
          CLICK A FACE ↓
        </span>
      </div>

      <div className="relative mt-10 grid grid-cols-12 gap-x-4 gap-y-14 sm:mt-14">
        {ARTISTS.map((a, i) => (
          <div key={a.id} data-slide className={cn("relative z-0 hover:z-30", POS[i])}>
            <div style={{ transform: `rotate(${a.rotate})` }}>
              <button type="button" onClick={() => setActive(a)} className="group block w-full text-left">
                <div className="relative">
                  <div className="overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <Image
                      src={a.photo}
                      alt={`${a.name} playing at JINKS.CO`}
                      className={cn("w-full", HEIGHTS[i])}
                    />
                  </div>
                  <Tape className={TAPES[i]} />
                  <span className="absolute bottom-0 left-0 z-20 bg-ink px-2 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-jolt">
                    {a.day} / {a.stage}
                  </span>
                </div>
                <h3
                  className="mt-3 font-display uppercase leading-[0.84] text-bone transition-colors duration-300 group-hover:text-jolt"
                  style={{ fontSize: "clamp(1.4rem, 2.8vw, 2.3rem)" }}
                >
                  {a.name}
                </h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-bone/40">
                  {a.time} — {a.genre}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 border-t border-bone/15 pt-5">
        <div className="flex items-center justify-between">
          <Label>MORE TO BE ANNOUNCED</Label>
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-jolt">+18</span>
        </div>
        <ul className="mt-3">
          {MORE_NAMES.map((name) => (
            <li
              key={name}
              className="group flex items-baseline justify-between gap-4 border-b border-bone/10 py-2"
            >
              <span
                className="font-display uppercase leading-none text-bone/75 transition-colors duration-300 group-hover:text-jolt"
                style={{ fontSize: "clamp(1.15rem, 3.4vw, 2.2rem)" }}
              >
                {name}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-bone/25">
                TBA
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={!!active} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-xl gap-0 overflow-hidden border-2 border-jolt bg-ink p-0 text-bone">
          {active && (
            <>
              <Image src={active.photo} alt={active.name} className="h-[220px] w-full sm:h-[280px]" />
              <div className="p-5 sm:p-7">
                <DialogTitle className="font-display text-2xl uppercase leading-none tracking-tight text-bone sm:text-4xl">
                  {active.name}
                </DialogTitle>
                <DialogDescription className="mt-3 font-mono text-[10px] uppercase leading-[1.9] tracking-[0.2em] text-jolt">
                  {active.stage} / {active.day} / {active.time} / {active.genre}
                </DialogDescription>
                <p className="mt-4 font-mono text-[12px] leading-[1.9] text-bone/70">{active.note}</p>
                <a
                  href="#tickets"
                  onClick={() => setActive(null)}
                  className="mt-6 inline-flex items-center gap-3 bg-jolt px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink transition-colors hover:bg-bone"
                >
                  SEE TICKETS <Arrow className="h-3.5 w-8" />
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}