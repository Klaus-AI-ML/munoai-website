"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";
import ParticleField from "@/components/ParticleField";
import GlassCards from "@/components/GlassCards";

export default function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const split = new SplitText(".hero-title", {
        type: "lines,words",
        linesClass: "split-line",
      });

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(split.words, {
        yPercent: 120,
        opacity: 0,
        rotateX: -35,
        stagger: 0.045,
        duration: 1.1,
        delay: 0.25,
      })
        .from(
          ".hero-sub",
          { y: 26, opacity: 0, duration: 0.8 },
          "-=0.55"
        )
        .from(
          ".hero-cta",
          { y: 22, opacity: 0, stagger: 0.1, duration: 0.7 },
          "-=0.45"
        )
        .from(
          ".hero-trust",
          { opacity: 0, duration: 0.9 },
          "-=0.3"
        );

      return () => split.revert();
    },
    { scope }
  );

  return (
    <section
      ref={scope}
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* ambient background */}
      <div className="hero-ambient absolute inset-0" />
      <div className="glow glow-a left-[-10%] top-[15%] h-[420px] w-[420px]" />
      <div className="glow glow-b bottom-[-15%] right-[-5%] h-[520px] w-[520px]" />
      <ParticleField />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-24 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="hero-sub mb-5 inline-flex items-center gap-2 rounded-full glass-chip px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--color-brand)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-brand)]" />
            AI Workforce Intelligence Platform
          </p>

          <h1 className="hero-title split-parent display text-5xl font-bold leading-[1.05] md:text-6xl">
            Cut workforce costs{" "}
            <span className="gradient-text text-glow">30%</span>. Boost
            productivity <span className="gradient-text text-glow">5×</span>{" "}
            with your AI copilot.
          </h1>

          <p className="hero-sub mt-6 max-w-xl text-lg leading-relaxed text-[color:var(--color-mist)]">
            Mindtraqk automates repetitive work, redistributes tasks
            intelligently, and detects burnout before it happens — so your
            teams do the work that matters.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="hero-cta btn-primary rounded-full px-7 py-3.5 text-sm"
            >
              Book a demo
            </a>
            <a
              href="#solution"
              className="hero-cta btn-ghost rounded-full px-7 py-3.5 text-sm"
            >
              Explore Mindtraqk
            </a>
          </div>

          <p className="hero-trust mt-10 text-xs uppercase tracking-[0.16em] text-[color:var(--color-mist)]/70">
            Incubated at IIT Mandi iHub & HCI Foundation · Backed by NVIDIA
            Inception
          </p>
        </div>

        <GlassCards />
      </div>
    </section>
  );
}
