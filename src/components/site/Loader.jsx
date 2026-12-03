import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Image } from "@/components/ui/image";
import { LOADER_FRAMES } from "@/lib/site-data";

const SESSION_KEY = "jinks-flipbook";
const ROTATIONS = [-4, 3, -2.5, 5, -3, 2];

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef(null);
  const stackRef = useRef(null);
  const framesRef = useRef([]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      setVisible(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let cancelled = false;

    const preload = LOADER_FRAMES.map(
      (src) =>
        new Promise((resolve) => {
          const img = new window.Image();
          img.onload = resolve;
          img.onerror = resolve;
          img.src = src;
        })
    );
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    const bail = new Promise((resolve) => setTimeout(resolve, 2500));

    Promise.race([Promise.all([...preload, fonts]), bail]).then(() => {
      if (cancelled) return;
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* storage blocked */
      }

      const nodes = framesRef.current.filter(Boolean);
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = previousOverflow;
          setVisible(false);
        },
      });

      tl.set(nodes, { opacity: 0, rotate: 0, scale: 1 });
      nodes.forEach((node, i) => {
        tl.set(
          node,
          {
            opacity: 1,
            rotate: ROTATIONS[i % ROTATIONS.length],
            scale: i % 2 ? 1.04 : 0.97,
            zIndex: 20 + i,
          },
          i * 0.115
        );
        if (i > 0) tl.set(nodes[i - 1], { opacity: 0.22, scale: 0.95 }, i * 0.115);
      });

      // settle into a small stacked composition, hold, then blow the stack open
      tl.to(nodes, { opacity: 1, duration: 0.14 }, nodes.length * 0.115 + 0.08);
      tl.to(stackRef.current, { scale: 1.05, duration: 0.3, ease: "power2.out" }, "+=0.02");
      tl.to(
        stackRef.current,
        { scale: 20, opacity: 0, duration: 0.62, ease: "power3.in" },
        "+=0.16"
      );
      tl.to(rootRef.current, { opacity: 0, duration: 0.45, ease: "power2.inOut" }, "-=0.42");
    });

    return () => {
      cancelled = true;
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      aria-hidden="true"
    >
      <div ref={stackRef} className="relative" style={{ width: 172, height: 214 }}>
        {LOADER_FRAMES.map((src, i) => (
          <div
            key={src}
            ref={(el) => {
              framesRef.current[i] = el;
            }}
            className="absolute inset-0"
            style={{ opacity: 0 }}
          >
            <Image src={src} alt="" className="h-full w-full" />
          </div>
        ))}
      </div>
      <span className="absolute bottom-7 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.42em] text-bone/35">
        JINKS.CO
      </span>
    </div>
  );
}