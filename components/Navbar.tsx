"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import ThemeToggle from "@/components/ThemeToggle";

const links = ["Mindtraqk", "About", "Case studies", "Contact"];

export default function Navbar() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(
      ref.current,
      { y: -24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  return (
    <header
      ref={ref}
      className="nav-blur fixed inset-x-0 top-0 z-50 border-b border-[color:var(--color-line)] backdrop-blur-xl"
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
      >
        <a href="#" className="display text-lg font-bold tracking-tight">
          <span className="text-[color:var(--color-brand)]">muno</span>
          <span className="text-[color:var(--color-snow)]">ai</span>
        </a>
        <ul className="hidden items-center gap-8 text-sm text-[color:var(--color-mist)] md:flex">
          {links.map((l) => (
            <li key={l}>
              <a
                href="#"
                className="transition-colors duration-200 hover:text-[color:var(--color-snow)]"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="btn-primary rounded-full px-5 py-2 text-sm"
          >
            Book a demo
          </a>
        </div>
      </nav>
    </header>
  );
}
