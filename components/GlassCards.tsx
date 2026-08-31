"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

export default function GlassCards() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      // entrance
      gsap.from(".g-card", {
        y: 60,
        opacity: 0,
        scale: 0.94,
        stagger: 0.14,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.7,
      });

      // idle float — each card its own rhythm
      gsap.utils.toArray<HTMLElement>(".g-card").forEach((card, i) => {
        gsap.to(card, {
          y: i % 2 === 0 ? -10 : 10,
          duration: 3.2 + i * 0.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.8,
        });
      });

      // focus score count-up
      const score = { v: 0 };
      gsap.to(score, {
        v: 87,
        duration: 1.8,
        ease: "power2.out",
        delay: 1.1,
        onUpdate: () => {
          const el = document.querySelector(".focus-score");
          if (el) el.textContent = String(Math.round(score.v));
        },
      });

      // completion bar fill
      gsap.fromTo(
        ".bar-fill",
        { width: "0%" },
        { width: "80%", duration: 1.6, ease: "power2.inOut", delay: 1.2 }
      );

      // gauge sweep (SVG stroke)
      gsap.fromTo(
        ".gauge-arc",
        { strokeDashoffset: 220 },
        { strokeDashoffset: 220 - 220 * 0.64, duration: 1.8, ease: "power2.inOut", delay: 1.3 }
      );
      const pct = { v: 0 };
      gsap.to(pct, {
        v: 64,
        duration: 1.8,
        ease: "power2.inOut",
        delay: 1.3,
        onUpdate: () => {
          const el = document.querySelector(".gauge-num");
          if (el) el.textContent = `${Math.round(pct.v)}%`;
        },
      });

      // mouse parallax on the group
      const onMove = (e: MouseEvent) => {
        const rx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ry = (e.clientY / window.innerHeight - 0.5) * 2;
        gsap.to(".g-depth-1", { x: rx * 10, y: ry * 8, duration: 0.9 });
        gsap.to(".g-depth-2", { x: rx * 20, y: ry * 14, duration: 0.9 });
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    },
    { scope }
  );

  return (
    <div ref={scope} className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="relative grid gap-5">
        {/* Focus score */}
        <div className="g-card g-depth-2 glass relative z-20 w-[78%] p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--color-mist)]">
            Focus score
          </p>
          <div className="mt-2 flex items-end gap-2">
            <span className="focus-score display text-4xl font-bold text-[color:var(--color-snow)]">
              0
            </span>
            <span className="pb-1 text-sm text-[color:var(--color-mist)]">/ 100</span>
            <span className="ml-auto rounded-full glass-chip px-2.5 py-1 text-xs font-medium text-[color:var(--color-brand)]">
              +12% this week
            </span>
          </div>
          <svg viewBox="0 0 200 36" className="mt-3 w-full" aria-hidden="true">
            <path
              d="M0 26 C 22 6, 40 30, 62 18 S 104 4, 126 20 S 172 30, 200 10"
              fill="none"
              stroke="var(--color-brand)"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.9"
            />
          </svg>
        </div>

        {/* Task completion */}
        <div className="g-card g-depth-1 glass relative z-10 ml-auto w-[82%] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--color-mist)]">
              Task completion
            </p>
            <p className="text-xs text-[color:var(--color-mist)]">40 tasks</p>
          </div>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bar-track">
            <div className="bar-fill accent-bar h-full rounded-full" />
          </div>
          <div className="mt-2 flex justify-between text-xs text-[color:var(--color-mist)]">
            <span>0%</span>
            <span className="font-medium text-[color:var(--color-brand)]">80%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Weekly progress gauge */}
        <div className="g-card g-depth-2 glass relative z-20 w-[70%] p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--color-mist)]">
            Weekly progress
          </p>
          <div className="mt-2 flex items-center gap-5">
            <svg viewBox="0 0 100 60" className="w-24" aria-hidden="true">
              <path
                d="M10 55 A 40 40 0 0 1 90 55"
                fill="none"
                stroke="var(--track)"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                className="gauge-arc"
                d="M10 55 A 40 40 0 0 1 90 55"
                fill="none"
                stroke="var(--color-brand)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray="220"
                strokeDashoffset="220"
              />
            </svg>
            <div>
              <p className="gauge-num display text-3xl font-bold">0%</p>
              <p className="text-xs text-[color:var(--color-mist)]">
                toward weekly goal
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
