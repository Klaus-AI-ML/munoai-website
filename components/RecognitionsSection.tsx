"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

/* TODO: swap `monogram` for the licensed logo mark once we have written
   permission for each — drop the SVG/PNG in /public/logos and render it
   inside .rec-mark, keeping the monogram as the fallback. */
const badges = [
  { monogram: "NV", label: "Backed by NVIDIA Inception" },
  { monogram: "iH", label: "Incubated at IIT Mandi iHub & HCI Foundation" },
  { monogram: "B3", label: "Build3" },
  { monogram: "IST", label: "Recognized by IndianStartupTimes" },
];

export default function RecognitionsSection() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".rec-intro", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { trigger: ".rec-intro", start: "top 88%" },
      });

      gsap.from(".rec-badge", {
        y: 18,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { trigger: ".rec-strip", start: "top 88%" },
      });
    },
    { scope }
  );

  return (
    <section
      id="recognitions"
      ref={scope}
      aria-labelledby="recognitions-heading"
      className="relative border-y border-[color:var(--color-line)] py-20"
    >
      <div className="mx-auto max-w-6xl px-5">
        <h2
          id="recognitions-heading"
          className="rec-intro text-center text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--color-mist)]"
        >
          Backed, incubated and recognized by
        </h2>

        <ul className="rec-strip mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((b) => (
            <li
              key={b.label}
              className="rec-badge glass group flex items-center gap-4 p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <span
                aria-hidden="true"
                className="rec-mark glass-chip display flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold tracking-tight text-[color:var(--color-brand)] transition-colors duration-300 group-hover:border-[color:var(--color-brand)]"
              >
                {b.monogram}
              </span>
              <span className="text-sm leading-snug text-[color:var(--color-mist)] transition-colors duration-300 group-hover:text-[color:var(--color-snow)]">
                {b.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
