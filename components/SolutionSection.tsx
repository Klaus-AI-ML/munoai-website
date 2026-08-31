"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";

const features = [
  {
    title: "AI Manager Dashboard",
    desc: "AI-driven task redistribution accelerates delivery by 25% and saves up to $500K a year.",
  },
  {
    title: "Employee Work Patterns",
    desc: "Deep vs. shallow work insights reveal real productivity — not just activity.",
  },
  {
    title: "Burnout Radar",
    desc: "Detects overload before it happens, protecting your teams and your roadmap.",
  },
  {
    title: "Hidden Blocker Alerts",
    desc: "Finds blockers early and fixes 40% of time leaks across remote teams.",
  },
  {
    title: "Meeting ROI",
    desc: "Instant insight into meeting time, outcomes, and what they really cost.",
  },
  {
    title: "AI Upskilling + MindBot",
    desc: "Automates repetitive work and reclaims 5+ hours per employee, every week.",
  },
];

export default function SolutionSection() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const split = new SplitText(".sol-title", {
        type: "lines,words",
        linesClass: "split-line",
      });

      gsap.from(split.words, {
        yPercent: 110,
        opacity: 0,
        stagger: 0.03,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".sol-title", start: "top 80%" },
      });

      gsap.from(".sol-card", {
        y: 56,
        opacity: 0,
        stagger: 0.1,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: ".sol-grid", start: "top 80%" },
      });

      gsap.from(".sol-cta", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".sol-cta", start: "top 90%" },
      });

      return () => split.revert();
    },
    { scope }
  );

  return (
    <section
      id="solution"
      ref={scope}
      className="relative overflow-hidden py-28"
    >
      <div className="glow glow-a left-[30%] top-[-10%] h-[500px] w-[500px]" />
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <p className="mb-6 inline-flex rounded-full glass-chip px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-brand)]">
          The solution
        </p>
        <h2 className="sol-title split-parent display max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          Meet <span className="gradient-text">Mindtraqk</span> — the workforce
          copilot that transforms how work happens.
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-[color:var(--color-mist)]">
          While other tools track tasks, Mindtraqk recovers lost output —
          turning invisible work into measurable results.
        </p>

        <div className="sol-grid mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="sol-card glass group p-7 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="accent-bar mb-4 h-1.5 w-10 rounded-full transition-all duration-300 group-hover:w-16" />
              <h3 className="display text-xl font-semibold">{f.title}</h3>
              <p className="mt-3 leading-relaxed text-[color:var(--color-mist)]">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        <div id="contact" className="sol-cta mt-20 flex flex-col items-center gap-6 rounded-3xl glass p-12 text-center">
          <h3 className="display text-3xl font-bold md:text-4xl">
            See your company&apos;s lost output —{" "}
            <span className="gradient-text">live</span>.
          </h3>
          <p className="max-w-xl text-[color:var(--color-mist)]">
            Book a 20-minute demo and watch Mindtraqk map your team&apos;s real
            work patterns.
          </p>
          <a href="mailto:hello@munoai.com" className="btn-primary rounded-full px-8 py-4 text-sm">
            Book a demo
          </a>
          <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--color-mist)]/60">
            hello@munoai.com · +91 83058 78497
          </p>
        </div>
      </div>
    </section>
  );
}
