"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import HoldingsSidebar from "./HoldingsSidebar";
import AnalysisPanel, { TerminalHeader } from "./AnalysisPanel";
import ActionsPane from "./ActionsPane";
import RebalanceExplosion from "./RebalanceExplosion";
import { initialHoldings } from "@/lib/portfolioData";
import { applyAction, type ActionId } from "@/lib/rebalanceActions";
import type { Holding } from "@/lib/portfolioData";

export default function AuditTerminal() {
  const [holdings, setHoldings] = useState<Holding[]>(initialHoldings);
  const [completedActions, setCompletedActions] = useState<Set<ActionId>>(new Set());
  const [exploding, setExploding] = useState(false);

  const allDone = completedActions.size === 4;

  const handleAction = (id: ActionId) => {
    if (completedActions.has(id)) return;
    // Brief explosion burst on each action
    setExploding(true);
    setTimeout(() => setExploding(false), 1800);
    // Update portfolio incrementally
    setHoldings(prev => applyAction(prev, id));
    setCompletedActions(prev => new Set([...prev, id]));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="terminal-grid"
    >
      {/* ── Row 1: Banner (spans all 3 cols) ─────── */}
      <div
        className="terminal-banner"
        style={{
          background: "#030303",
          borderBottom: "1px solid #1a1a1a",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 18px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{
            fontSize: "10px", fontWeight: "900", letterSpacing: "0.3em",
            color: "#CD061B", textTransform: "uppercase",
            filter: "drop-shadow(0 0 4px rgba(205,6,27,0.55))",
          }}>
            ◆ THE RISK BREAKER
          </span>
          <span style={{ fontSize: "7px", color: "#2a2a2a", letterSpacing: "0.2em" }}>
            v2.4.1 // OBSIDIAN PRO
          </span>
        </div>
        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          {["NSE", "BSE", "MCX"].map(ex => (
            <span key={ex} style={{ fontSize: "7px", color: "#2a2a2a", letterSpacing: "0.15em" }}>{ex}</span>
          ))}
          <div style={{
            width: "5px", height: "5px", borderRadius: "50%",
            background: allDone ? "#22c55e" : "#CD061B",
            boxShadow: allDone ? "0 0 5px #22c55e" : "0 0 5px #CD061B",
          }} />
          <span style={{ fontSize: "7px", color: allDone ? "#22c55e" : "#CD061B", letterSpacing: "0.15em" }}>
            {allDone ? "STABILIZED" : "LIVE"}
          </span>
        </div>
      </div>

      {/* ── Col 1 (rows 1-3): Sidebar ────────────── */}
      <div className="terminal-sidebar">
        <HoldingsSidebar holdings={holdings} rebalanced={allDone} />
      </div>

      {/* ── Row 2 (cols 2-3): NIFTY header ──────── */}
      <TerminalHeader completedActions={completedActions} />

      {/* ── Row 3, Col 2: Diagnostics ────────────── */}
      <AnalysisPanel completedActions={completedActions} />

      {/* ── Rows 2-3, Col 3: Actions ─────────────── */}
      <ActionsPane onAction={handleAction} completedActions={completedActions} />

      {/* Canvas shard explosion on each snap */}
      <RebalanceExplosion active={exploding} onComplete={() => setExploding(false)} />
    </motion.div>
  );
}
