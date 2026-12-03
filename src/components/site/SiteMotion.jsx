import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SiteMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // slow photographic parallax
      gsap.utils.toArray("[data-parallax]").forEach((el) => {
        const strength = parseFloat(el.dataset.parallax || "0.1");
        gsap.fromTo(
          el,
          { y: strength * 130 },
          {
            y: strength * -130,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 },
          }
        );
      });

      // editorial type reveals
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          yPercent: 14,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 93%", once: true },
        });
      });

      // pasted photographs sliding into their layered position
      gsap.utils.toArray("[data-slide]").forEach((el) => {
        gsap.from(el, {
          y: 64,
          rotate: -1.6,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 93%", once: true },
        });
      });

      // torn paper section peeling into view
      gsap.utils.toArray("[data-tear]").forEach((el) => {
        gsap.from(el, {
          scaleY: 0.965,
          yPercent: 1.5,
          opacity: 0.35,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
        });
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      const timer = setTimeout(refresh, 900);
      return () => {
        window.removeEventListener("load", refresh);
        clearTimeout(timer);
      };
    });

    return () => ctx.revert();
  }, []);

  return null;
}