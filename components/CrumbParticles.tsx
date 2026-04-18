"use client";
import { useEffect, useRef } from "react";
import { motion, useAnimate, stagger } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  vx: number;
  vy: number;
  rotation: number;
  shape: "rect" | "triangle" | "crumb";
}

interface CrumbParticlesProps {
  active: boolean;
  originX: number;
  originY: number;
}

export default function CrumbParticles({ active, originX, originY }: CrumbParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || !containerRef.current) return;

    const container = containerRef.current;
    const created: HTMLDivElement[] = [];

    const colors = [
      "#552120", "#7a3130", "#3d1616", "#F3F3F0", "#C8C8C4",
      "#8B3A32", "#F3F3F0", "#552120", "#F3F3F0", "#552120",
    ];

    for (let i = 0; i < 60; i++) {
      const el = document.createElement("div");
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = 3 + Math.random() * 8;
      const isWafer = color === "#F3F3F0" || color === "#C8C8C4";

      // Start near the break seam
      const startX = originX + (Math.random() - 0.5) * 40;
      const startY = originY + (Math.random() - 0.5) * 20;

      // Velocity
      const angle = (Math.random() * Math.PI) - Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.6;
      const speed = 80 + Math.random() * 220;
      const vx = Math.cos(angle) * speed;
      const vy = -Math.abs(Math.sin(angle) * speed * 0.6) - 30; // initially upward

      el.style.cssText = `
        position: absolute;
        left: ${startX}px;
        top: ${startY}px;
        width: ${size}px;
        height: ${size * (isWafer ? 0.4 : 0.7)}px;
        background: ${color};
        border-radius: ${isWafer ? "1px" : "2px"};
        pointer-events: none;
        z-index: 100;
        box-shadow: ${isWafer ? "0 0 3px rgba(243,243,240,0.4)" : "none"};
        transform-origin: center;
      `;

      container.appendChild(el);
      created.push(el);

      // Physics animation
      const duration = 800 + Math.random() * 700;
      const gravity = 600 + Math.random() * 400;
      const startTime = performance.now() + i * 8; // staggered spawn
      let rotation = Math.random() * 360;
      const rotSpeed = (Math.random() - 0.5) * 720;

      const animate = (now: number) => {
        if (now < startTime) {
          requestAnimationFrame(animate);
          return;
        }
        const elapsed = (now - startTime) / 1000;
        if (elapsed > duration / 1000) {
          el.remove();
          return;
        }

        const t = elapsed;
        const x = startX + vx * t;
        const y = startY + vy * t + 0.5 * gravity * t * t;
        const rot = rotation + rotSpeed * t;
        const opacity = Math.max(0, 1 - (t / (duration / 1000)) * 1.2);

        el.style.transform = `translate(${x - startX}px, ${y - startY}px) rotate(${rot}deg)`;
        el.style.opacity = opacity.toString();

        if (opacity > 0) requestAnimationFrame(animate);
        else el.remove();
      };

      requestAnimationFrame(animate);
    }

    return () => {
      created.forEach(el => { try { el.remove(); } catch {} });
    };
  }, [active, originX, originY]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 50,
        overflow: "hidden",
      }}
    />
  );
}
