"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";

/* TODO: replace the initials placeholder with real headshots once photography
   lands — drop the images in /public/team and render them inside .team-avatar,
   keeping the initials as the fallback while an image is missing. */
const team = [
  { name: "Manya Sharma", role: "CEO" },
  { name: "Rohit Kewat", role: "Engineering Head & Lead Engineer" },
  { name: "Saksham Soni", role: "Technical Lead & Product Lead" },
  { name: "Nancy Jain", role: "HRBP" },
  { name: "Shubham Kewat", role: "UI/UX Designer" },
  { name: "Rohit Hutagonna", role: "Software Engineer & Support Lead" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export default function TeamSection() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const split = new SplitText(".team-title", {
        type: "lines,words",
        linesClass: "split-line",
      });

      gsap.from(split.words, {
        yPercent: 110,
        opacity: 0,
        stagger: 0.03,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".team-title", start: "top 80%" },
      });

      gsap.from(".team-card", {
        y: 48,
        opacity: 0,
        stagger: 0.09,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".team-grid", start: "top 82%" },
      });

      return () => split.revert();
    },
    { scope }
  );

  return (
    <section id="team" ref={scope} className="relative overflow-hidden py-28">
      <div className="glow glow-a left-[8%] bottom-[0%] h-[440px] w-[440px]" />
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <p className="mb-6 inline-flex rounded-full glass-chip px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-brand)]">
          The team
        </p>
        <h2 className="team-title split-parent display max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          A small team building{" "}
          <span className="gradient-text">Mindtraqk</span> in the open.
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-[color:var(--color-mist)]">
          Engineers, designers, and operators who have lived the invisible-work
          problem from the inside — and decided to measure it.
        </p>

        <ul className="team-grid mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <li
              key={m.name}
              className="team-card glass group flex items-start gap-5 p-6 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <span
                aria-hidden="true"
                className="team-avatar glass-chip display flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold tracking-tight text-[color:var(--color-brand)] transition-colors duration-300 group-hover:border-[color:var(--color-brand)]"
              >
                {initials(m.name)}
              </span>
              <span className="min-w-0">
                <span className="display block text-lg font-semibold">
                  {m.name}
                </span>
                <span className="mt-1 block text-sm leading-snug text-[color:var(--color-mist)]">
                  {m.role}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
