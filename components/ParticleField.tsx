"use client";

import { useEffect, useRef } from "react";

type Dot = {
  x: number;
  y: number;
  z: number; // depth 0..1 (far..near)
  vx: number;
  vy: number;
  r: number;
};

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    let mouseX = 0;
    let mouseY = 0;
    let raf = 0;
    let rgb = "21, 128, 61";
    let baseAlpha = 0.35;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const readTheme = () => {
      const styles = getComputedStyle(document.documentElement);
      rgb = styles.getPropertyValue("--particle-rgb").trim() || rgb;
      const a = parseFloat(styles.getPropertyValue("--particle-alpha"));
      if (!Number.isNaN(a)) baseAlpha = a;
    };

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.floor((w * h) / 16000), 130);
      dots = Array.from({ length: count }, () => {
        const z = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          vx: (Math.random() - 0.5) * (0.08 + z * 0.25),
          vy: (Math.random() - 0.5) * (0.08 + z * 0.25),
          r: 0.6 + z * 1.8,
        };
      });
    };

    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        if (d.y < -10) d.y = h + 10;
        if (d.y > h + 10) d.y = -10;

        const px = d.x + mouseX * d.z * 26;
        const py = d.y + mouseY * d.z * 26;
        const alpha = baseAlpha * (0.35 + d.z);

        ctx.beginPath();
        ctx.arc(px, py, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(alpha, 0.85)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    readTheme();
    resize();
    window.addEventListener("resize", resize);

    // re-read colors when the theme toggle flips data-theme
    const observer = new MutationObserver(readTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    if (!prefersReduced) {
      window.addEventListener("mousemove", onMouse);
      raf = requestAnimationFrame(draw);
    } else {
      draw();
      cancelAnimationFrame(raf);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
