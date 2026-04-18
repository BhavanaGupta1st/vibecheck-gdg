"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import KitKatBar from "./KitKatBar";
import CrumbParticles from "./CrumbParticles";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isSnapping, setIsSnapping] = useState(false);
  const [snapComplete, setSnapComplete] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing AI Agent...");
  const [exiting, setExiting] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const [barCenter, setBarCenter] = useState({ x: 0, y: 0 });

  const loadingSteps = [
    { at: 0,    text: "Initializing AI Agent...",        progress: 5 },
    { at: 600,  text: "Loading 10 Indian Holdings...",   progress: 22 },
    { at: 1200, text: "Auditing $ZOMATO Exposure...",    progress: 38 },
    { at: 1700, text: "Scanning $VODAFONE Risk...",      progress: 52 },
    { at: 2100, text: "Analyzing ADANIPOWER...",          progress: 64 },
    { at: 2500, text: "Running Monte Carlo Simulation...",progress: 78 },
    { at: 3000, text: "Stress Testing Portfolio...",     progress: 88 },
    { at: 3500, text: "AI Agent Auditing 10 Holdings...",progress: 95 },
    { at: 4200, text: "Generating Risk Report...",       progress: 100 },
  ];

  useEffect(() => {
    // Measure bar center for particle spawn
    if (barRef.current) {
      const rect = barRef.current.getBoundingClientRect();
      setBarCenter({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    }

    // Start snap after 0.5s
    const snapTimer = setTimeout(() => setIsSnapping(true), 500);

    // Start loading steps
    const timers = loadingSteps.map(({ at, text, progress }) =>
      setTimeout(() => {
        setLoadingText(text);
        setLoadingProgress(progress);
      }, at + 600)
    );

    // Transition to Stage 2 after 5s
    const exitTimer = setTimeout(() => {
      setExiting(true);
      setTimeout(onComplete, 800);
    }, 5200);

    return () => {
      clearTimeout(snapTimer);
      clearTimeout(exitTimer);
      timers.forEach(clearTimeout);
    };
  }, []);

  const handleSnapComplete = () => {
    setSnapComplete(true);
    setShowParticles(true);
    // Re-measure after snap starts
    if (barRef.current) {
      const rect = barRef.current.getBoundingClientRect();
      setBarCenter({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    }
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="stage"
          style={{
            background: "radial-gradient(ellipse at center, #0d0000 0%, #000000 70%)",
            minHeight: "100vh",
          }}
        >
          {/* Ambient red glow at center */}
          <div style={{
            position: "absolute",
            width: 600,
            height: 300,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(205,6,27,0.06) 0%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -60%)",
            pointerEvents: "none",
          }} />

          {/* BREAK THE RISK label */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              position: "absolute",
              top: "18%",
              left: "50%",
              transform: "translateX(-50%)",
              textAlign: "center",
            }}
          >
            <div style={{
              fontSize: "11px",
              letterSpacing: "0.4em",
              color: "#CD061B",
              fontFamily: "var(--font-mono)",
              textTransform: "uppercase",
              marginBottom: "8px",
              filter: "drop-shadow(0 0 6px rgba(205,6,27,0.6))",
            }}>
              ◆ RETAIL TRADING RISK ASSISTANT ◆
            </div>
            <div style={{
              fontSize: "28px",
              fontWeight: "900",
              letterSpacing: "0.12em",
              color: "#F3F3F0",
              fontFamily: "var(--font-mono)",
              textTransform: "uppercase",
            }}>
              THE RISK BREAKER
            </div>
          </motion.div>

          {/* KitKat Bar */}
          <div ref={barRef} style={{ position: "relative", zIndex: 10 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <KitKatBar onSnapComplete={handleSnapComplete} isSnapping={isSnapping} />
            </motion.div>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: snapComplete ? 0.9 : 0.6, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            style={{
              marginTop: "40px",
              fontSize: "12px",
              letterSpacing: "0.2em",
              color: "#F3F3F0",
              textTransform: "uppercase",
              textAlign: "center",
              fontFamily: "var(--font-mono)",
              maxWidth: "520px",
              lineHeight: 1.8,
            }}
          >
            BREAK YOUR RISKS, NOT YOUR BANK.
            <br />
            <span style={{ color: "#EBB04D", letterSpacing: "0.25em" }}>LET US DO THE WORK!</span>
          </motion.p>

          {/* Loading Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            style={{
              position: "absolute",
              bottom: "12%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "420px",
              textAlign: "center",
            }}
          >
            <div style={{
              fontSize: "10px",
              letterSpacing: "0.25em",
              color: "#CD061B",
              marginBottom: "12px",
              fontFamily: "var(--font-mono)",
              textTransform: "uppercase",
            }}>
              {loadingText}
              <span className="animate-blink" style={{ marginLeft: "2px" }}>█</span>
            </div>

            <div style={{
              height: "2px",
              background: "#1a1a1a",
              borderRadius: "1px",
              overflow: "hidden",
              border: "1px solid #222",
            }}>
              <motion.div
                animate={{ width: `${loadingProgress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                style={{
                  height: "100%",
                  background: "linear-gradient(90deg, #EBB04D, #CD061B)",
                  borderRadius: "1px",
                  boxShadow: "0 0 6px rgba(235,176,77,0.5)",
                }}
              />
            </div>

            <div style={{
              marginTop: "8px",
              fontSize: "9px",
              letterSpacing: "0.2em",
              color: "#333",
              fontFamily: "var(--font-mono)",
            }}>
              {loadingProgress}% COMPLETE
            </div>
          </motion.div>

          {/* Particles */}
          <CrumbParticles active={showParticles} originX={barCenter.x} originY={barCenter.y} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
