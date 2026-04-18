"use client";
import { motion, useAnimation, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

interface KitKatBarProps {
  onSnapComplete: () => void;
  isSnapping: boolean;
}

export default function KitKatBar({ onSnapComplete, isSnapping }: KitKatBarProps) {
  const leftControls = useAnimation();
  const rightControls = useAnimation();
  const hasSnapped = useRef(false);

  useEffect(() => {
    if (isSnapping && !hasSnapped.current) {
      hasSnapped.current = true;
      const snap = async () => {
        // Brief tension shake
        await Promise.all([
          leftControls.start({ x: -4, rotate: -0.5, transition: { duration: 0.08, ease: "easeInOut" } }),
          rightControls.start({ x: 4, rotate: 0.5, transition: { duration: 0.08, ease: "easeInOut" } }),
        ]);
        await Promise.all([
          leftControls.start({ x: 2, rotate: 0.3, transition: { duration: 0.06 } }),
          rightControls.start({ x: -2, rotate: -0.3, transition: { duration: 0.06 } }),
        ]);
        await Promise.all([
          leftControls.start({ x: -6, rotate: -1, transition: { duration: 0.07 } }),
          rightControls.start({ x: 6, rotate: 1, transition: { duration: 0.07 } }),
        ]);
        // The actual SNAP
        await Promise.all([
          leftControls.start({
            x: -240,
            y: 60,
            rotate: -28,
            transition: { duration: 0.55, ease: [0.2, 0, 0.3, 1] },
          }),
          rightControls.start({
            x: 240,
            y: 60,
            rotate: 28,
            transition: { duration: 0.55, ease: [0.2, 0, 0.3, 1] },
          }),
        ]);
        onSnapComplete();
      };
      snap();
    }
  }, [isSnapping, leftControls, rightControls, onSnapComplete]);

  const W = 480; // total bar width
  const H = 120; // bar height
  const MID = W / 2;
  const R = 6;   // corner radius

  // Chocolate gradient stops
  const gradId = "choc-grad";
  const shineId = "shine-grad";
  const meshId = "mesh-grad";
  const innerShadowId = "inner-shadow";

  return (
    <div style={{ position: "relative", width: W, height: H + 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {/* LEFT HALF */}
      <motion.div
        animate={leftControls}
        style={{ position: "absolute", left: 0, top: 0, transformOrigin: "right center", zIndex: 2 }}
      >
        <svg width={MID} height={H} viewBox={`0 0 ${MID} ${H}`} xmlns="http://www.w3.org/2000/svg" style={{ display: "block", filter: "drop-shadow(-4px 4px 12px rgba(0,0,0,0.7))" }}>
          <defs>
            {/* 3D chocolate gradient — left half */}
            <linearGradient id={`${gradId}-L`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="#7a3130" />
              <stop offset="18%"  stopColor="#652524" />
              <stop offset="45%"  stopColor="#3d1616" />
              <stop offset="75%"  stopColor="#552120" />
              <stop offset="100%" stopColor="#3a1515" />
            </linearGradient>
            {/* Top sheen */}
            <linearGradient id={`${shineId}-L`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="rgba(255,255,255,0.18)" />
              <stop offset="30%"  stopColor="rgba(255,255,255,0.06)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </linearGradient>
            {/* Mesh premium sheen */}
            <radialGradient id={`${meshId}-L`} cx="30%" cy="20%" r="70%">
              <stop offset="0%"   stopColor="rgba(255,200,150,0.12)" />
              <stop offset="50%"  stopColor="rgba(180,80,60,0.04)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            {/* Inner shadow filter */}
            <filter id={`${innerShadowId}-L`} x="-5%" y="-5%" width="110%" height="110%">
              <feFlood floodColor="rgba(0,0,0,0.4)" result="shadow" />
              <feComposite in="shadow" in2="SourceGraphic" operator="in" result="inside-shadow" />
              <feMorphology in="inside-shadow" operator="erode" radius="2" result="eroded" />
              <feBlend in="SourceGraphic" in2="eroded" />
            </filter>
            {/* Jagged right edge clip */}
            <clipPath id="left-clip">
              <polygon points={`0,0 ${MID - 2},0 ${MID - 2},${H * 0.22} ${MID - 8},${H * 0.28} ${MID - 2},${H * 0.36} ${MID - 6},${H * 0.44} ${MID - 1},${H * 0.52} ${MID - 7},${H * 0.60} ${MID - 3},${H * 0.68} ${MID - 9},${H * 0.78} ${MID - 2},${H * 0.88} ${MID - 4},${H} 0,${H}`} />
            </clipPath>
          </defs>

          {/* Main bar body */}
          <g clipPath="url(#left-clip)">
            <rect x="0" y="0" width={MID} height={H} rx={R} ry={R} fill={`url(#${gradId}-L)`} />

            {/* Finger divider lines */}
            <line x1={MID * 0.5} y1="4" x2={MID * 0.5} y2={H - 4} stroke="rgba(0,0,0,0.35)" strokeWidth="1.5" />

            {/* Wafer cross-hatch texture lines */}
            {[0.2, 0.4, 0.6, 0.8].map((ratio, i) => (
              <line key={i} x1={MID * ratio} y1="8" x2={MID * ratio} y2={H - 8} stroke="rgba(243,243,240,0.07)" strokeWidth="0.5" strokeDasharray="2 6" />
            ))}
            {[0.3, 0.5, 0.7].map((ratio, i) => (
              <line key={i} x1="6" y1={H * ratio} x2={MID - 6} y2={H * ratio} stroke="rgba(243,243,240,0.05)" strokeWidth="0.5" strokeDasharray="3 8" />
            ))}

            {/* Molded finger raised edges */}
            <rect x="2" y="3" width={MID * 0.47} height={H - 6} rx="4" ry="4"
              fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <rect x={MID * 0.53} y="3" width={MID * 0.44} height={H - 6} rx="4" ry="4"
              fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

            {/* KitKat logo - left finger */}
            <text x={MID * 0.25} y={H * 0.62} textAnchor="middle" fill="#CD061B"
              fontFamily="'Geist Mono', monospace" fontSize="13" fontWeight="900" letterSpacing="1.5"
              style={{ filter: "drop-shadow(0 0 3px rgba(205,6,27,0.8))" }}>
              KIT
            </text>
            {/* KitKat logo - right finger */}
            <text x={MID * 0.75} y={H * 0.62} textAnchor="middle" fill="#CD061B"
              fontFamily="'Geist Mono', monospace" fontSize="13" fontWeight="900" letterSpacing="1.5"
              style={{ filter: "drop-shadow(0 0 3px rgba(205,6,27,0.8))" }}>
              KAT
            </text>

            {/* Top sheen overlay */}
            <rect x="0" y="0" width={MID} height={H} rx={R} ry={R} fill={`url(#${shineId}-L)`} />
            {/* Mesh premium overlay */}
            <rect x="0" y="0" width={MID} height={H} rx={R} ry={R} fill={`url(#${meshId}-L)`} />
          </g>

          {/* Snap edge — jagged wafer reveal */}
          <polyline
            points={`${MID - 2},0 ${MID - 2},${H * 0.22} ${MID - 8},${H * 0.28} ${MID - 2},${H * 0.36} ${MID - 6},${H * 0.44} ${MID - 1},${H * 0.52} ${MID - 7},${H * 0.60} ${MID - 3},${H * 0.68} ${MID - 9},${H * 0.78} ${MID - 2},${H * 0.88} ${MID - 4},${H}`}
            fill="none"
            stroke="#F3F3F0"
            strokeWidth="2.5"
            opacity="0.85"
            style={{ filter: "drop-shadow(0 0 4px rgba(243,243,240,0.6))" }}
          />
        </svg>
      </motion.div>

      {/* RIGHT HALF */}
      <motion.div
        animate={rightControls}
        style={{ position: "absolute", right: 0, top: 0, transformOrigin: "left center", zIndex: 2 }}
      >
        <svg width={MID} height={H} viewBox={`0 0 ${MID} ${H}`} xmlns="http://www.w3.org/2000/svg" style={{ display: "block", filter: "drop-shadow(4px 4px 12px rgba(0,0,0,0.7))" }}>
          <defs>
            <linearGradient id={`${gradId}-R`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="#7a3130" />
              <stop offset="18%"  stopColor="#652524" />
              <stop offset="45%"  stopColor="#3d1616" />
              <stop offset="75%"  stopColor="#552120" />
              <stop offset="100%" stopColor="#3a1515" />
            </linearGradient>
            <linearGradient id={`${shineId}-R`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="rgba(255,255,255,0.18)" />
              <stop offset="30%"  stopColor="rgba(255,255,255,0.06)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </linearGradient>
            <radialGradient id={`${meshId}-R`} cx="70%" cy="20%" r="70%">
              <stop offset="0%"   stopColor="rgba(255,200,150,0.12)" />
              <stop offset="50%"  stopColor="rgba(180,80,60,0.04)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            {/* Jagged left edge clip for right half */}
            <clipPath id="right-clip">
              <polygon points={`2,0 ${MID},0 ${MID},${H} 2,${H} 6,${H * 0.88} 0,${H * 0.78} 7,${H * 0.68} 1,${H * 0.60} 5,${H * 0.52} 0,${H * 0.44} 4,${H * 0.36} 0,${H * 0.28} 6,${H * 0.22} 2,0`} />
            </clipPath>
          </defs>

          <g clipPath="url(#right-clip)">
            <rect x="0" y="0" width={MID} height={H} rx={R} ry={R} fill={`url(#${gradId}-R)`} />

            {/* Finger divider */}
            <line x1={MID * 0.5} y1="4" x2={MID * 0.5} y2={H - 4} stroke="rgba(0,0,0,0.35)" strokeWidth="1.5" />

            {/* Wafer texture */}
            {[0.2, 0.4, 0.6, 0.8].map((ratio, i) => (
              <line key={i} x1={MID * ratio} y1="8" x2={MID * ratio} y2={H - 8} stroke="rgba(243,243,240,0.07)" strokeWidth="0.5" strokeDasharray="2 6" />
            ))}
            {[0.3, 0.5, 0.7].map((ratio, i) => (
              <line key={i} x1="6" y1={H * ratio} x2={MID - 6} y2={H * ratio} stroke="rgba(243,243,240,0.05)" strokeWidth="0.5" strokeDasharray="3 8" />
            ))}

            {/* Finger borders */}
            <rect x="4" y="3" width={MID * 0.43} height={H - 6} rx="4" ry="4"
              fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <rect x={MID * 0.52} y="3" width={MID * 0.46} height={H - 6} rx="4" ry="4"
              fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

            {/* KitKat text */}
            <text x={MID * 0.26} y={H * 0.62} textAnchor="middle" fill="#CD061B"
              fontFamily="'Geist Mono', monospace" fontSize="13" fontWeight="900" letterSpacing="1.5"
              style={{ filter: "drop-shadow(0 0 3px rgba(205,6,27,0.8))" }}>
              KIT
            </text>
            <text x={MID * 0.75} y={H * 0.62} textAnchor="middle" fill="#CD061B"
              fontFamily="'Geist Mono', monospace" fontSize="13" fontWeight="900" letterSpacing="1.5"
              style={{ filter: "drop-shadow(0 0 3px rgba(205,6,27,0.8))" }}>
              KAT
            </text>

            <rect x="0" y="0" width={MID} height={H} rx={R} ry={R} fill={`url(#${shineId}-R)`} />
            <rect x="0" y="0" width={MID} height={H} rx={R} ry={R} fill={`url(#${meshId}-R)`} />
          </g>

          {/* Snap edge — wafer reveal */}
          <polyline
            points={`2,0 6,${H * 0.22} 0,${H * 0.28} 4,${H * 0.36} 0,${H * 0.44} 5,${H * 0.52} 1,${H * 0.60} 7,${H * 0.68} 0,${H * 0.78} 6,${H * 0.88} 2,${H}`}
            fill="none"
            stroke="#F3F3F0"
            strokeWidth="2.5"
            opacity="0.85"
            style={{ filter: "drop-shadow(0 0 4px rgba(243,243,240,0.6))" }}
          />
        </svg>
      </motion.div>
    </div>
  );
}
