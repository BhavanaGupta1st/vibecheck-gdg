"use client";
import { useEffect, useRef } from "react";

interface RebalanceExplosionProps {
  active: boolean;
  onComplete?: () => void;
}

export default function RebalanceExplosion({ active, onComplete }: RebalanceExplosionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!active || hasRun.current) return;
    hasRun.current = true;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    interface Shard {
      x: number; y: number;
      vx: number; vy: number;
      w: number; h: number;
      rotation: number; rotSpeed: number;
      color: string; alpha: number;
      gravity: number;
    }

    const colors = [
      "#CD061B", "#a30016", "#e8102a", "#FF1A2E",
      "#8B0010", "#FF3344", "#CD061B", "#552120",
      "#F3F3F0", "#EBB04D",
    ];

    const shards: Shard[] = [];
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    // Create shards from multiple burst points
    const origins = [
      { x: cx, y: cy },
      { x: cx - 100, y: cy - 20 },
      { x: cx + 100, y: cy - 20 },
      { x: cx, y: cy - 60 },
    ];

    origins.forEach((origin, oi) => {
      for (let i = 0; i < 35; i++) {
        const angle = (Math.PI * 2 * i) / 35 + (Math.random() - 0.5) * 0.3;
        const speed = 200 + Math.random() * 500;
        shards.push({
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * speed * (0.6 + Math.random() * 0.8),
          vy: Math.sin(angle) * speed * (0.6 + Math.random() * 0.8) - 80,
          w: 4 + Math.random() * 18,
          h: 2 + Math.random() * 8,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 12,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          gravity: 300 + Math.random() * 200,
        });
      }
    });

    let lastTime = performance.now();
    let animId: number;

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let alive = false;

      shards.forEach(s => {
        if (s.alpha <= 0) return;
        alive = true;

        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += s.gravity * dt;
        s.vx *= 0.992;
        s.rotation += s.rotSpeed * dt;
        s.alpha -= dt * 0.9;

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);
        ctx.fillStyle = s.color;

        // Shard polygon shape
        ctx.beginPath();
        ctx.moveTo(-s.w / 2, -s.h / 2);
        ctx.lineTo(s.w / 2, -s.h / 4);
        ctx.lineTo(s.w / 2 - 2, s.h / 2);
        ctx.lineTo(-s.w / 2 + 1, s.h / 4);
        ctx.closePath();
        ctx.fill();

        // Glow for red shards
        if (s.color.startsWith("#CD") || s.color.startsWith("#a3") || s.color.startsWith("#FF")) {
          ctx.shadowBlur = 12;
          ctx.shadowColor = "rgba(205,6,27,0.8)";
          ctx.fill();
        }

        ctx.restore();
      });

      if (alive) {
        animId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        onComplete?.();
      }
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [active, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 200,
      }}
    />
  );
}
