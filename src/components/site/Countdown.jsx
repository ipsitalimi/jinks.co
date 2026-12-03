import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { FESTIVAL } from "@/lib/site-data";
import { Star } from "./Deco";

const pad = (n, len = 2) => String(n).padStart(len, "0");

function partsFrom(target) {
  const total = Math.max(0, Math.floor((target - Date.now()) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export default function Countdown() {
  const target = new Date(FESTIVAL.start).getTime();
  const [parts, setParts] = useState(null);

  useEffect(() => {
    const tick = () => setParts(partsFrom(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const units = [
    { label: "DAYS", value: parts ? pad(parts.days, 3) : "000" },
    { label: "HOURS", value: parts ? pad(parts.hours) : "00" },
    { label: "MINUTES", value: parts ? pad(parts.minutes) : "00" },
    { label: "SECONDS", value: parts ? pad(parts.seconds) : "00" },
  ];

  return (
    <section className="relative bg-ink px-0 py-4">
      <div
        data-tear
        className="torn paper-tex relative bg-bone px-4 py-14 text-ink sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink/80 pb-4">
            <div>
              <div className="flex items-center gap-3">
                <Star className="h-3 w-3 text-ink" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">
                  05 / COUNTDOWN
                </span>
              </div>
              <h2
                className="mt-2 font-display uppercase leading-[0.85] tracking-[-0.03em] text-ink"
                style={{ fontSize: "clamp(1.7rem, 4.2vw, 3.2rem)" }}
              >
                GATES OPEN IN
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.22em] text-ink/50">
              12 JUNE 2027 — 18:00 CET
              <br />
              DOCKYARD 9, ROTTERDAM
            </span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-y-8 sm:grid-cols-4">
            {units.map((u, i) => (
              <div
                key={u.label}
                className={cn("relative px-1 sm:px-3", i > 0 && "sm:border-l-2 sm:border-ink/15")}
              >
                <div
                  className="font-display leading-[0.78] text-ink tabular-nums"
                  style={{ fontSize: "clamp(3rem, 9vw, 7rem)" }}
                >
                  {u.value}
                </div>
                <div className="mt-2 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.32em] text-ink/45 sm:text-[10px]">
                  <span className="h-1.5 w-1.5 bg-jolt" />
                  {u.label}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 max-w-md font-mono text-[10px] uppercase leading-[1.9] tracking-[0.16em] text-ink/50">
            Last entry 02:00. Re-entry allowed with a wristband. Bring ID — the door staff are
            not negotiable.
          </p>
        </div>
      </div>
    </section>
  );
}