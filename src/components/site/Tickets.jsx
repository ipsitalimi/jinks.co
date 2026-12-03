import { useState } from "react";
import { TICKETS } from "@/lib/site-data";
import { Label, Star } from "./Deco";

export default function Tickets() {
  const [qty, setQty] = useState({ day: 0, weekender: 1, vip: 0 });
  const [held, setHeld] = useState(false);

  const count = TICKETS.reduce((sum, t) => sum + (qty[t.id] || 0), 0);
  const total = TICKETS.reduce((sum, t) => sum + t.price * (qty[t.id] || 0), 0);
  const chosen = TICKETS.filter((t) => qty[t.id]).map((t) => `${qty[t.id]} × ${t.name}`);

  const step = (id, delta) => {
    setHeld(false);
    setQty((q) => ({ ...q, [id]: Math.min(8, Math.max(0, (q[id] || 0) + delta)) }));
  };

  return (
    <section id="tickets" className="relative overflow-hidden bg-ink px-4 pb-20 pt-4 sm:px-6">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 border-t border-bone/15 pt-5">
        <div className="col-span-12 lg:col-span-6">
          <Label>06 / BOX OFFICE</Label>
          <h2
            className="mt-3 whitespace-nowrap font-display uppercase leading-[0.76] tracking-[-0.05em] text-bone"
            style={{ fontSize: "clamp(3.2rem, 10.5vw, 8rem)" }}
          >
            TICKETS
          </h2>
          <p className="mt-4 max-w-sm font-mono text-[11px] leading-[1.9] text-bone/50">
            Three tiers. No hidden fees, no "service charge" invented at the last screen.
            Pick your nights, we hold them.
          </p>

          <div className="mt-8 space-y-3">
            {TICKETS.map((t) => (
              <div
                key={t.id}
                className={
                  "border-2 p-4 transition-colors " +
                  ((qty[t.id] || 0) > 0 ? "border-jolt bg-jolt/10" : "border-bone/20")
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg uppercase leading-none text-bone sm:text-xl">
                      {t.name}
                    </h3>
                    <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-bone/45">
                      {t.detail}
                    </p>
                    <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-jolt">
                      {t.stock}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-display text-2xl leading-none text-bone">€{t.price}</div>
                    <div className="mt-3 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={() => step(t.id, -1)}
                        aria-label={`One fewer ${t.name}`}
                        className="grid h-8 w-8 place-items-center border border-bone/30 font-mono text-sm text-bone transition-colors hover:border-jolt hover:text-jolt"
                      >
                        −
                      </button>
                      <span className="grid h-8 w-9 place-items-center border-y border-bone/30 font-mono text-sm tabular-nums text-bone">
                        {qty[t.id] || 0}
                      </span>
                      <button
                        type="button"
                        onClick={() => step(t.id, 1)}
                        aria-label={`One more ${t.name}`}
                        className="grid h-8 w-8 place-items-center border border-bone/30 font-mono text-sm text-bone transition-colors hover:border-jolt hover:text-jolt"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <div className="bg-jolt px-4 py-4 text-ink">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink/60">
                  YOUR SELECTION
                </div>
                <div className="font-display text-2xl leading-none">
                  {count} TICKET{count === 1 ? "" : "S"}
                </div>
              </div>
              <div className="font-display text-4xl leading-none">€{total}</div>
            </div>
            <button
              type="button"
              disabled={count === 0}
              onClick={() => setHeld(true)}
              className="mt-4 w-full bg-ink py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-jolt transition-colors hover:text-bone disabled:cursor-not-allowed disabled:opacity-40"
            >
              {count === 0 ? "PICK A TICKET" : `RESERVE ${count} TICKET${count === 1 ? "" : "S"}`}
            </button>
          </div>

          {held && count > 0 && (
            <div className="mt-3 border-2 border-jolt px-3 py-3 font-mono text-[10px] uppercase leading-[1.9] tracking-[0.14em] text-jolt">
              HELD — {chosen.join(" + ")} / €{total}
              <br />
              <span className="text-bone/50">
                Nothing charged. Box office opens 01.03.27 and we'll remind you.
              </span>
            </div>
          )}

          <div className="mt-6 max-w-md">
            <div
              data-slide
              className="relative rotate-[-1.5deg] border-2 border-bone/25 bg-[#0b0b0b] p-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display text-xl uppercase leading-none text-bone">
                    ADMIT ONE
                  </div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-bone/45">
                    JINKS.CO / 12—14.06.27
                  </div>
                </div>
                <Star className="h-5 w-5 text-jolt" />
              </div>
              <div
                aria-hidden="true"
                className="mt-4 h-12 w-full"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, #F2F2F2 0 2px, transparent 2px 4px, #F2F2F2 4px 7px, transparent 7px 11px)",
                }}
              />
              <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.25em] text-bone/35">
                <span>DOCKYARD 9</span>
                <span>NO. 000241</span>
              </div>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase leading-[1.9] tracking-[0.16em] text-bone/40">
              All tickets are personal. Under 18s accompanied. One re-entry per night.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}