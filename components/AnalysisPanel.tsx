"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { diagnosticLines } from "@/lib/portfolioData";
import type { ActionId } from "@/lib/rebalanceActions";

interface AnalysisPanelProps {
  completedActions: Set<ActionId>;
}

/* ─── Client-only clock ─────────────────────────────────────── */
function useClock() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString("en-IN", { hour12: false }));
      setDate(new Date().toLocaleDateString("en-IN"));
    };
    update();
    const iv = setInterval(update, 1000);
    return () => clearInterval(iv);
  }, []);
  return { time, date };
}

/* ─── Live NIFTY ticker ─────────────────────────────────────── */
function NiftyTicker() {
  const [value, setValue] = useState(21849.18);
  const [delta, setDelta] = useState(+0.42);
  const [dir, setDir] = useState<"up" | "down">("up");

  useEffect(() => {
    const tick = setInterval(() => {
      const change = (Math.random() - 0.48) * 3.2;
      setValue(v => +(v + change).toFixed(2));
      setDelta(d => +(d + (Math.random() - 0.5) * 0.05).toFixed(2));
      setDir(change >= 0 ? "up" : "down");
    }, 1800);
    return () => clearInterval(tick);
  }, []);

  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
      <span style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#555" }}>NIFTY 50</span>
      <motion.span
        key={value}
        initial={{ opacity: 0.6, y: dir === "up" ? 4 : -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        style={{
          fontSize: "22px", fontWeight: "800",
          color: dir === "up" ? "#22c55e" : "#CD061B",
          fontVariantNumeric: "tabular-nums", letterSpacing: "0.04em",
        }}
      >
        {value.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
      </motion.span>
      <span style={{ fontSize: "12px", color: dir === "up" ? "#22c55e" : "#CD061B", fontWeight: "700" }}>
        {dir === "up" ? "▲" : "▼"} {Math.abs(delta).toFixed(2)}%
      </span>
    </div>
  );
}

/* ─── Typewriter line ───────────────────────────────────────── */
function useTypewriter(text: string, speed = 22, active = true) {
  const [displayed, setDisplayed] = useState("");
  const idxRef = useRef(0);
  useEffect(() => {
    if (!active) return;
    idxRef.current = 0;
    setDisplayed("");
    const iv = setInterval(() => {
      idxRef.current++;
      setDisplayed(text.slice(0, idxRef.current));
      if (idxRef.current >= text.length) clearInterval(iv);
    }, speed);
    return () => clearInterval(iv);
  }, [text, speed, active]);
  return displayed;
}

function DiagnosticLine({ line, delay }: { line: (typeof diagnosticLines)[0]; delay: number }) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setActive(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  const text = useTypewriter(line.text, 22, active);

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={active ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.3 }}
      style={{
        padding: "9px 12px",
        borderLeft: `2px solid ${line.color}`,
        background: `${line.color}07`,
        borderRadius: "0 4px 4px 0",
        marginBottom: "6px",
      }}
    >
      <div style={{ display: "flex", gap: "7px", marginBottom: "2px", alignItems: "center" }}>
        <span style={{
          fontSize: "7px", fontWeight: "900", letterSpacing: "0.18em", color: line.color,
          border: `1px solid ${line.color}`, padding: "1px 4px", borderRadius: "2px",
        }}>
          {line.level}
        </span>
        <span style={{ fontSize: "7px", color: "#2e2e2e", letterSpacing: "0.08em" }}>
          AGENT_001 / RiskAudit
        </span>
      </div>
      <p style={{ fontSize: "10px", color: "#B0B0AC", lineHeight: 1.55, minHeight: "16px" }}>
        {text}
        {active && text.length < line.text.length && (
          <span className="animate-blink" style={{ color: line.color }}>█</span>
        )}
      </p>
    </motion.div>
  );
}

/* ─── Header bar (shared, spans col 2-3) ───────────────────── */
export function TerminalHeader({
  completedActions,
}: {
  completedActions: Set<ActionId>;
}) {
  const { time } = useClock();
  const allDone = completedActions.size === 4;
  const count = completedActions.size;

  return (
    <div
      className="terminal-header"
      style={{
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #1a1a1a",
        background: "#030303",
      }}
    >
      <NiftyTicker />
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {/* Status badge */}
        <div style={{
          display: "flex", alignItems: "center", gap: "6px", padding: "4px 10px",
          border: `1px solid ${allDone ? "#22c55e44" : "#CD061B44"}`,
          borderRadius: "3px",
          background: allDone ? "rgba(34,197,94,0.06)" : "rgba(205,6,27,0.06)",
        }}>
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            style={{
              width: "5px", height: "5px", borderRadius: "50%",
              background: allDone ? "#22c55e" : "#CD061B",
              boxShadow: allDone ? "0 0 5px #22c55e" : "0 0 5px #CD061B",
            }}
          />
          <span style={{
            fontSize: "8px", letterSpacing: "0.18em", fontWeight: "700",
            color: allDone ? "#22c55e" : "#CD061B",
          }}>
            {allDone ? "PORTFOLIO STABILIZED" : `RISK AUDIT ACTIVE · ${count}/4 STEPS`}
          </span>
        </div>
        <div style={{ fontSize: "8px", color: "#2e2e2e", letterSpacing: "0.1em" }}>
          {time} IST
        </div>
      </div>
    </div>
  );
}

/* ─── Center Diagnostics Pane ───────────────────────────────── */
export default function AnalysisPanel({ completedActions }: AnalysisPanelProps) {
  const { date } = useClock();
  const allDone = completedActions.size === 4;
  const completedCount = completedActions.size;
  const displayScore = completedCount === 4 ? 94 : Math.min(23 + completedCount * 17, 91);

  return (
    <div
      className="terminal-diagnostics"
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        borderRight: "1px solid #111",
        background: "#000",
        padding: "18px 22px",
      }}
    >
      {/* Title */}
      <div style={{ marginBottom: "14px", flexShrink: 0 }}>
        <div style={{ fontSize: "7px", letterSpacing: "0.35em", color: "#3a3a3a", marginBottom: "4px" }}>
          AI AGENT DIAGNOSTIC REPORT // {date}
        </div>
        <h1 style={{ fontSize: "15px", fontWeight: "900", color: "#F3F3F0", letterSpacing: "0.08em" }}>
          PORTFOLIO RISK ANALYSIS
        </h1>
        <div style={{ fontSize: "9px", color: "#3a3a3a", marginTop: "2px" }}>
          Indian Retail Market · 10 Holdings · ₹1,21,300 AUM
        </div>
      </div>

      {/* Metric cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "8px", marginBottom: "14px", flexShrink: 0 }}>
        {[
          {
            label: "DIVERSITY SCORE",
            value: `${displayScore}/100`,
            color: allDone ? "#22c55e" : completedCount > 0 ? "#EBB04D" : "#CD061B",
          },
          {
            label: "RED EXPOSURE",
            value: allDone ? "2%" : `${Math.max(2, 60 - completedCount * 14)}%`,
            color: allDone ? "#22c55e" : "#CD061B",
          },
          {
            label: "HOLDINGS",
            value: completedCount >= 3 ? "11" : "10",
            color: "#F3F3F0",
          },
        ].map(({ label, value, color }) => (
          <div key={label} style={{
            padding: "10px 12px", border: "1px solid #141414",
            borderRadius: "4px", background: "#050505",
          }}>
            <div style={{ fontSize: "7px", letterSpacing: "0.2em", color: "#3a3a3a", marginBottom: "5px" }}>{label}</div>
            <motion.div
              key={value}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontSize: "18px", fontWeight: "900", color, fontVariantNumeric: "tabular-nums" }}
            >
              {value}
            </motion.div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: "16px", flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
          <span style={{ fontSize: "7px", letterSpacing: "0.2em", color: "#3a3a3a" }}>REBALANCE PROGRESS</span>
          <span style={{ fontSize: "7px", color: "#EBB04D" }}>{completedCount * 25}%</span>
        </div>
        <div style={{ height: "1.5px", background: "#0e0e0e", borderRadius: "1px", overflow: "hidden" }}>
          <motion.div
            animate={{ width: `${completedCount * 25}%` }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            style={{
              height: "100%",
              background: allDone
                ? "linear-gradient(90deg, #22c55e, #EBB04D)"
                : "linear-gradient(90deg, #EBB04D, #CD061B)",
              boxShadow: "0 0 5px rgba(235,176,77,0.45)",
            }}
          />
        </div>
      </div>

      {/* Diagnostic lines */}
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: "7px", letterSpacing: "0.28em", color: "#252525", marginBottom: "10px", flexShrink: 0 }}>
          ── DIAGNOSTIC OUTPUT ──────────────────────────────
        </div>
        <div style={{ flex: 1, overflow: "hidden" }}>
          {diagnosticLines.map((line, i) => (
            <DiagnosticLine key={line.id} line={line} delay={i * 820} />
          ))}
        </div>
      </div>
    </div>
  );
}
