"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

const stats = [
  {
    figure: "3 months",
    label: "of salary lost per new hire before they reach productivity",
  },
  {
    figure: "12%",
    label: "of revenue drained by wasted and repetitive tasks per project",
  },
  {
    figure: "40%",
    label: "of engineering time spent on low-value work leaders can't see",
  },
];

export default function ProblemSection() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // headline counter: $0 -> $1 Trillion
      const counter = { v: 0 };
      gsap.to(counter, {
        v: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".problem-pin",
          start: "top top",
          end: "+=120%",
          scrub: prefersReduced ? false : 0.6,
          pin: !prefersReduced,
        },
        onUpdate: () => {
          const el = document.querySelector(".trillion");
          if (!el) return;
          const val = counter.v;
          el.textContent =
            val >= 0.995 ? "$1 Trillion" : `$${(val * 1000).toFixed(0)} Billion`;
        },
      });

      // dark veil intensifies while pinned
      gsap.fromTo(
        ".problem-veil",
        { opacity: 0 },
        {
          opacity: 0.55,
          scrollTrigger: {
            trigger: ".problem-pin",
            start: "top top",
            end: "+=120%",
            scrub: true,
          },
        }
      );

      // stat cards pile in
      gsap.from(".p-stat", {
        y: 70,
        opacity: 0,
        stagger: 0.18,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".p-stats",
          start: "top 78%",
        },
      });
    },
    { scope }
  );

  return (
    <section ref={scope} className="relative">
      <div className="problem-pin relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
        <div className="problem-veil veil-bg pointer-events-none absolute inset-0" />
        <p className="mb-6 inline-flex rounded-full glass-chip px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-danger)]">
          The problem
        </p>
        <h2 className="display max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          Businesses lose{" "}
          <span className="trillion inline-block whitespace-nowrap text-[color:var(--color-danger)] text-glow">
            $0 Billion
          </span>{" "}
          every year to invisible work.
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-[color:var(--color-mist)]">
          Wasted effort, repetitive tasks, and burnout no dashboard can see —
          bleeding out one sprint at a time.
        </p>
      </div>

      <div className="p-stats relative z-10 mx-auto grid max-w-6xl gap-6 px-5 pb-28 md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.figure} className="p-stat glass p-7">
            <p className="display text-4xl font-bold text-[color:var(--color-danger)]">{s.figure}</p>
            <p className="mt-3 leading-relaxed text-[color:var(--color-mist)]">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
