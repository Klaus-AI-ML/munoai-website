"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";

const reports = [
  {
    source: "Deloitte",
    figure: "$1 Trillion",
    quote:
      "Dashboards lack deep-work visibility — they only show numbers. The result is $1 trillion in productivity lost globally, and 12% of revenue burned on every project.",
  },
  {
    source: "EY",
    figure: "40%",
    quote:
      "40% of engineering time is wasted on low-value work, fuelling a $322 billion burnout crisis that leaders cannot track.",
  },
  {
    source: "KPMG",
    figure: "$104M",
    quote:
      "Burnout reduces output while existing tools miss the unseen losses — a $104M productivity loss crisis in 2025 alone.",
  },
];

export default function ReportsSection() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const split = new SplitText(".rep-title", {
        type: "lines,words",
        linesClass: "split-line",
      });

      gsap.from(split.words, {
        yPercent: 110,
        opacity: 0,
        stagger: 0.03,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".rep-title", start: "top 80%" },
      });

      gsap.from(".rep-card", {
        y: 60,
        opacity: 0,
        stagger: 0.14,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".rep-grid", start: "top 82%" },
      });

      return () => split.revert();
    },
    { scope }
  );

  return (
    <section id="reports" ref={scope} className="relative overflow-hidden py-28">
      <div className="glow glow-b right-[10%] top-[10%] h-[420px] w-[420px]" />
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <p className="mb-6 inline-flex rounded-full glass-chip px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-brand)]">
          The reports
        </p>
        <h2 className="rep-title split-parent display max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          We didn&apos;t invent the problem — the world&apos;s biggest firms{" "}
          <span className="gradient-text">measured it</span>.
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-[color:var(--color-mist)]">
          Deloitte, EY, and KPMG all reached the same conclusion — the work that
          drains companies most is the work no one can see.
        </p>

        <div className="rep-grid mt-14 grid gap-6 md:grid-cols-3">
          {reports.map((r) => (
            <figure
              key={r.source}
              className="rep-card glass group flex flex-col p-7 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <span
                aria-hidden="true"
                className="display text-5xl leading-none text-[color:var(--color-brand)]/40 transition-opacity duration-300 group-hover:opacity-80"
              >
                &ldquo;
              </span>
              <p className="display mt-2 text-3xl font-bold text-[color:var(--color-danger)]">
                {r.figure}
              </p>
              <blockquote className="mt-4 flex-1 leading-relaxed text-[color:var(--color-mist)]">
                {r.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-[color:var(--color-line)] pt-5 text-sm font-semibold uppercase tracking-[0.16em]">
                <span className="h-1.5 w-6 rounded-full bg-[color:var(--color-brand)] transition-all duration-300 group-hover:w-10" />
                {r.source}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
