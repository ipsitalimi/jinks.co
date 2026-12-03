import { Image } from "@/components/ui/image";
import { PHOTOS } from "@/lib/site-data";
import { Star, Tape, Label } from "./Deco";

export default function Intro() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink px-4 py-16 sm:px-6 sm:py-24">
      <div className="relative grid grid-cols-12 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <div className="flex items-center gap-3">
            <Star className="h-3 w-3 text-jolt" />
            <Label>02 / WHAT THIS IS</Label>
          </div>
          <h2
            data-reveal
            className="mt-5 font-display uppercase leading-[0.86] tracking-[-0.03em] text-bone"
            style={{ fontSize: "clamp(1.85rem, 4.9vw, 4.1rem)" }}
          >
            A DISUSED
            <br />
            DOCKYARD,
            <br />
            <span className="text-jolt">THREE NIGHTS</span>
            <br />
            AND NOBODY
            <br />
            TELLING YOU
            <br />
            <span className="text-outline">TO GO HOME.</span>
          </h2>
        </div>

        <div className="relative col-span-12 lg:col-span-5">
          <div data-parallax="0.1" className="relative lg:-mr-[14vw] lg:mt-4">
            <div className="rotate-[2.5deg]">
              <Image
                src={PHOTOS.dj}
                alt="A DJ silhouetted against intense orange festival light"
                className="h-[320px] w-full sm:h-[440px]"
              />
              <Tape className="-top-3 right-10 rotate-[8deg]" />
            </div>
            <p className="relative z-20 mt-4 max-w-[240px] bg-jolt px-3 py-2 font-mono text-[10px] uppercase leading-[1.7] tracking-[0.08em] text-ink lg:absolute lg:-bottom-8 lg:-left-10 lg:mt-0">
              Shot 03:12, Sunday.
              <br />
              Nobody remembers this set.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-12 gap-y-8">
        <p className="col-span-12 font-mono text-[13px] leading-[1.9] text-bone/60 sm:text-sm lg:col-span-4 lg:col-start-2">
          JINKS.CO started in a shipping container with one function generator and a noise
          complaint. Seven editions later it is 24 acts across three stages in a working
          dockyard — same wiring, same complaint, considerably bigger speakers.
        </p>
        <p className="col-span-12 font-mono text-[13px] leading-[1.9] text-bone/60 sm:text-sm lg:col-span-4 lg:col-start-8">
          No headline sponsor. No dress code. No VIP rope unless you count the stage-side deck,
          which is mostly a good place to put your coat. Bring flat shoes and an opinion.
        </p>
      </div>
    </section>
  );
}