"use client";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";

interface MiniKitKatSnapProps {
  trigger: boolean;
  onSnapComplete?: () => void;
  accentColor?: string;
}

export default function MiniKitKatSnap({
  trigger,
  onSnapComplete,
  accentColor = "#CD061B",
}: MiniKitKatSnapProps) {
  const leftCtrl = useAnimation();
  const rightCtrl = useAnimation();
  const hasSnapped = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Spawn mini crumb particles at snap
  const spawnCrumbs = () => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    const colors = ["#552120", "#7a3130", "#F3F3F0", accentColor, "#C8C8C4"];
    for (let i = 0; i < 18; i++) {
      const el = document.createElement("div");
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = 2 + Math.random() * 5;
      el.style.cssText = `
        position: fixed;
        left: ${originX}px;
        top: ${originY}px;
        width: ${size}px;
        height: ${size * 0.5}px;
        background: ${color};
        border-radius: 1px;
        pointer-events: none;
        z-index: 9999;
      `;
      document.body.appendChild(el);

      const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.5;
      const speed = 40 + Math.random() * 120;
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed - 30;
      const gravity = 200 + Math.random() * 150;
      const startTime = performance.now();
      const duration = 700 + Math.random() * 400;
      let rot = Math.random() * 360;
      const rotSpeed = (Math.random() - 0.5) * 600;

      const animate = (now: number) => {
        const t = (now - startTime) / 1000;
        if (t > duration / 1000) { el.remove(); return; }
        const x = vx * t;
        const y = vy * t + 0.5 * gravity * t * t;
        rot += rotSpeed * (1 / 60);
        const alpha = Math.max(0, 1 - t / (duration / 1000) * 1.3);
        el.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`;
        el.style.opacity = alpha.toString();
        if (alpha > 0) requestAnimationFrame(animate);
        else el.remove();
      };
      requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    if (!trigger || hasSnapped.current) return;
    hasSnapped.current = true;

    const snap = async () => {
      // Quick tension shake
      await Promise.all([
        leftCtrl.start({ x: -2, transition: { duration: 0.06 } }),
        rightCtrl.start({ x: 2, transition: { duration: 0.06 } }),
      ]);
      await Promise.all([
        leftCtrl.start({ x: 1, transition: { duration: 0.05 } }),
        rightCtrl.start({ x: -1, transition: { duration: 0.05 } }),
      ]);
      // SNAP
      spawnCrumbs();
      await Promise.all([
        leftCtrl.start({
          x: -80,
          y: 20,
          rotate: -22,
          opacity: 0,
          transition: { duration: 0.42, ease: [0.2, 0, 0.3, 1] },
        }),
        rightCtrl.start({
          x: 80,
          y: 20,
          rotate: 22,
          opacity: 0,
          transition: { duration: 0.42, ease: [0.2, 0, 0.3, 1] },
        }),
      ]);
      onSnapComplete?.();
    };
    snap();
  }, [trigger, leftCtrl, rightCtrl, onSnapComplete]);

  const W = 140;
  const H = 36;
  const MID = W / 2;

  const gradL = "mini-choc-L";
  const gradR = "mini-choc-R";
  const shineL = "mini-shine-L";
  const shineR = "mini-shine-R";

  return (
    <div
      ref={containerRef}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: W,
        height: H,
        position: "relative",
        flexShrink: 0,
      }}
    >
      {/* LEFT HALF */}
      <motion.div
        animate={leftCtrl}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          transformOrigin: "right center",
          zIndex: 2,
        }}
      >
        <svg width={MID} height={H} viewBox={`0 0 ${MID} ${H}`} style={{ display: "block", filter: "drop-shadow(-2px 2px 4px rgba(0,0,0,0.8))" }}>
          <defs>
            <linearGradient id={gradL} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="#7a3130" />
              <stop offset="40%"  stopColor="#3d1616" />
              <stop offset="100%" stopColor="#552120" />
            </linearGradient>
            <linearGradient id={shineL} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="rgba(255,255,255,0.15)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </linearGradient>
            <radialGradient id={`mini-mesh-L`} cx="30%" cy="20%" r="70%">
              <stop offset="0%"   stopColor="rgba(255,200,150,0.1)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            <clipPath id="mini-left-clip">
              <polygon points={`0,0 ${MID - 1},0 ${MID - 1},${H * 0.25} ${MID - 4},${H * 0.38} ${MID - 1},${H * 0.52} ${MID - 5},${H * 0.68} ${MID - 1},${H * 0.82} ${MID - 2},${H} 0,${H}`} />
            </clipPath>
          </defs>
          <g clipPath="url(#mini-left-clip)">
            <rect x="0" y="0" width={MID} height={H} rx="3" ry="3" fill={`url(#${gradL})`} />
            {/* Finger divider */}
            <line x1={MID * 0.5} y1="3" x2={MID * 0.5} y2={H - 3} stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
            {/* Logo */}
            <text x={MID * 0.27} y={H * 0.65} textAnchor="middle" fill={accentColor}
              fontFamily="'Geist Mono',monospace" fontSize="8" fontWeight="900" letterSpacing="0.5">KIT</text>
            <text x={MID * 0.75} y={H * 0.65} textAnchor="middle" fill={accentColor}
              fontFamily="'Geist Mono',monospace" fontSize="8" fontWeight="900" letterSpacing="0.5">KAT</text>
            <rect x="0" y="0" width={MID} height={H} rx="3" ry="3" fill={`url(#${shineL})`} />
            <rect x="0" y="0" width={MID} height={H} rx="3" ry="3" fill="url(#mini-mesh-L)" />
          </g>
          {/* Jagged seam edge */}
          <polyline
            points={`${MID - 1},0 ${MID - 1},${H * 0.25} ${MID - 4},${H * 0.38} ${MID - 1},${H * 0.52} ${MID - 5},${H * 0.68} ${MID - 1},${H * 0.82} ${MID - 2},${H}`}
            fill="none" stroke="#F3F3F0" strokeWidth="1.5" opacity="0.8"
          />
        </svg>
      </motion.div>

      {/* RIGHT HALF */}
      <motion.div
        animate={rightCtrl}
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          transformOrigin: "left center",
          zIndex: 2,
        }}
      >
        <svg width={MID} height={H} viewBox={`0 0 ${MID} ${H}`} style={{ display: "block", filter: "drop-shadow(2px 2px 4px rgba(0,0,0,0.8))" }}>
          <defs>
            <linearGradient id={gradR} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="#7a3130" />
              <stop offset="40%"  stopColor="#3d1616" />
              <stop offset="100%" stopColor="#552120" />
            </linearGradient>
            <linearGradient id={shineR} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="rgba(255,255,255,0.15)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </linearGradient>
            <radialGradient id="mini-mesh-R" cx="70%" cy="20%" r="70%">
              <stop offset="0%"   stopColor="rgba(255,200,150,0.1)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            <clipPath id="mini-right-clip">
              <polygon points={`1,0 ${MID},0 ${MID},${H} 1,${H} 4,${H * 0.82} 2,${H * 0.68} 6,${H * 0.52} 1,${H * 0.38} 3,${H * 0.25} 1,0`} />
            </clipPath>
          </defs>
          <g clipPath="url(#mini-right-clip)">
            <rect x="0" y="0" width={MID} height={H} rx="3" ry="3" fill={`url(#${gradR})`} />
            <line x1={MID * 0.5} y1="3" x2={MID * 0.5} y2={H - 3} stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
            <text x={MID * 0.27} y={H * 0.65} textAnchor="middle" fill={accentColor}
              fontFamily="'Geist Mono',monospace" fontSize="8" fontWeight="900" letterSpacing="0.5">KIT</text>
            <text x={MID * 0.75} y={H * 0.65} textAnchor="middle" fill={accentColor}
              fontFamily="'Geist Mono',monospace" fontSize="8" fontWeight="900" letterSpacing="0.5">KAT</text>
            <rect x="0" y="0" width={MID} height={H} rx="3" ry="3" fill={`url(#${shineR})`} />
            <rect x="0" y="0" width={MID} height={H} rx="3" ry="3" fill="url(#mini-mesh-R)" />
          </g>
          <polyline
            points={`1,0 3,${H * 0.25} 1,${H * 0.38} 6,${H * 0.52} 2,${H * 0.68} 4,${H * 0.82} 1,${H}`}
            fill="none" stroke="#F3F3F0" strokeWidth="1.5" opacity="0.8"
          />
        </svg>
      </motion.div>
    </div>
  );
}
