"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { rebalanceActions, type ActionId } from "@/lib/rebalanceActions";
import MiniKitKatSnap from "./MiniKitKatSnap";

interface ActionsPaneProps {
  onAction: (id: ActionId) => void;
  completedActions: Set<ActionId>;
}

type CardStatus = "idle" | "snapping" | "done";

function ActionCard({
  action,
  status,
  index,
  onExecute,
}: {
  action: (typeof rebalanceActions)[0];
  status: CardStatus;
  index: number;
  onExecute: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const isDone = status === "done";
  const isSnapping = status === "snapping";
  const isIdle = status === "idle";

  return (
    <motion.div
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 4.0 + index * 0.14, duration: 0.4 }}
      onHoverStart={() => !isDone && setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => isIdle && onExecute()}
      id={`action-card-${action.id}`}
      style={{
        position: "relative",
        padding: "11px 14px",
        border: isDone
          ? `1px solid ${action.accentColor}4a`
          : hovered
          ? `1px solid ${action.accentColor}88`
          : `1px solid ${action.accentColor}28`,
        borderRadius: "5px",
        background: isDone
          ? `${action.accentColor}0c`
          : hovered
          ? `${action.accentColor}08`
          : "#060606",
        cursor: isIdle ? "pointer" : "default",
        transition: "border-color 0.18s, background 0.18s, box-shadow 0.18s",
        boxShadow: isDone
          ? `0 0 14px ${action.accentColor}20`
          : hovered && isIdle
          ? `0 0 10px ${action.accentColor}14`
          : "none",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        overflow: "hidden",
      }}
    >
      {/* Left accent line */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: "2px",
        background: isDone ? action.accentColor : `${action.accentColor}38`,
        boxShadow: isDone ? `0 0 6px ${action.accentColor}` : "none",
        transition: "background 0.3s, box-shadow 0.3s",
      }} />

      {/* Mini KitKat or checkmark */}
      <div style={{ flexShrink: 0, width: 110, height: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <AnimatePresence mode="wait">
          {!isDone ? (
            <motion.div key="bar" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
              <MiniKitKatSnap trigger={isSnapping} accentColor={action.accentColor} />
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              style={{
                width: 30, height: 30, borderRadius: "50%",
                background: `${action.accentColor}1e`,
                border: `1.5px solid ${action.accentColor}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: action.accentColor, fontSize: "14px",
                boxShadow: `0 0 10px ${action.accentColor}40`,
              }}
            >
              ✓
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "2px", flexWrap: "wrap" }}>
          <span style={{
            fontSize: "10px", fontWeight: "800",
            color: isDone ? action.accentColor : "#F3F3F0",
            letterSpacing: "0.08em", textTransform: "uppercase",
          }}>
            {action.label}
          </span>
          {isDone && (
            <motion.span
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              style={{
                fontSize: "7px", color: action.accentColor,
                border: `1px solid ${action.accentColor}`,
                padding: "0 4px", borderRadius: "2px", letterSpacing: "0.15em",
              }}
            >
              DONE
            </motion.span>
          )}
        </div>
        <div style={{ fontSize: "9px", color: action.accentColor, opacity: 0.8, letterSpacing: "0.06em", marginBottom: "3px" }}>
          {action.sublabel}
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <span style={{ fontSize: "8px", color: isDone ? action.accentColor : "#2e2e2e", fontWeight: "700" }}>
            {action.impact}
          </span>
          <span style={{ fontSize: "8px", color: "#1e1e1e" }}>·</span>
          <span style={{ fontSize: "8px", color: isDone ? action.accentColor : "#2e2e2e" }}>
            {action.stat}
          </span>
        </div>
      </div>

      {/* CTA tag */}
      <AnimatePresence mode="wait">
        {isIdle && (
          <motion.div
            key="cta"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{
              flexShrink: 0, padding: "6px 10px",
              border: `1px solid ${action.accentColor}44`,
              borderRadius: "3px", fontSize: "8px",
              letterSpacing: "0.12em",
              color: hovered ? action.accentColor : "#3a3a3a",
              background: hovered ? `${action.accentColor}0e` : "transparent",
              transition: "color 0.18s, background 0.18s",
              whiteSpace: "nowrap", textTransform: "uppercase", fontWeight: "700",
            }}
          >
            SNAP ›
          </motion.div>
        )}
        {isSnapping && (
          <motion.div
            key="snapping"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.5, 1] }} exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ flexShrink: 0, fontSize: "8px", letterSpacing: "0.1em", color: action.accentColor }}
          >
            EXEC...
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ActionsPane({ onAction, completedActions }: ActionsPaneProps) {
  const [cardStatuses, setCardStatuses] = useState<Record<ActionId, CardStatus>>({
    "cut-zomato": "idle",
    "exit-vodafone": "idle",
    "add-etf": "idle",
    "flush-yesbank": "idle",
  });

  const allDone = rebalanceActions.every(a => completedActions.has(a.id));
  const completedCount = completedActions.size;

  const handleExecute = (id: ActionId) => {
    if (cardStatuses[id] !== "idle") return;
    setCardStatuses(prev => ({ ...prev, [id]: "snapping" }));
    setTimeout(() => {
      setCardStatuses(prev => ({ ...prev, [id]: "done" }));
      onAction(id);
    }, 520);
  };

  return (
    <div
      className="terminal-actions"
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "#020202",
      }}
    >
      {/* Pane header */}
      <div style={{
        padding: "12px 16px 10px",
        borderBottom: "1px solid #111",
        flexShrink: 0,
      }}>
        <div style={{ fontSize: "7px", letterSpacing: "0.3em", color: "#444", marginBottom: "3px" }}>
          RECOMMENDED ACTIONS
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: "11px", fontWeight: "800", color: allDone ? "#22c55e" : "#F3F3F0", letterSpacing: "0.06em" }}>
            {allDone ? "ALL STEPS EXECUTED" : "SNAP TO EXECUTE"}
          </div>
          <div style={{
            fontSize: "8px",
            color: allDone ? "#22c55e" : "#EBB04D",
            fontWeight: "700",
            letterSpacing: "0.1em",
          }}>
            {completedCount}/4
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ marginTop: "8px", height: "1.5px", background: "#111", borderRadius: "1px", overflow: "hidden" }}>
          <motion.div
            animate={{ width: `${completedCount * 25}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              height: "100%",
              background: allDone
                ? "linear-gradient(90deg, #22c55e, #EBB04D)"
                : "linear-gradient(90deg, #EBB04D, #CD061B)",
              boxShadow: "0 0 4px rgba(235,176,77,0.5)",
            }}
          />
        </div>
      </div>

      {/* Action cards */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: "8px",
        padding: "12px 14px",
        overflow: "hidden",
      }}>
        {rebalanceActions.map((action, i) => (
          <ActionCard
            key={action.id}
            action={action}
            status={cardStatuses[action.id]}
            index={i}
            onExecute={() => handleExecute(action.id)}
          />
        ))}
      </div>

      {/* Success message */}
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 220 }}
            style={{
              margin: "0 14px 14px",
              padding: "14px 16px",
              border: "1px solid rgba(34,197,94,0.25)",
              borderRadius: "5px",
              background: "rgba(34,197,94,0.04)",
              textAlign: "center",
              boxShadow: "0 0 20px rgba(34,197,94,0.08)",
              flexShrink: 0,
            }}
          >
            <div style={{ fontSize: "18px", marginBottom: "6px" }}>✓</div>
            <div style={{ fontSize: "11px", fontWeight: "900", color: "#22c55e", letterSpacing: "0.1em", marginBottom: "4px" }}>
              PORTFOLIO STABILIZED
            </div>
            <div style={{ fontSize: "11px", color: "#F3F3F0", marginBottom: "3px" }}>
              Diversity Score:{" "}
              <span style={{ color: "#EBB04D", fontWeight: "800" }}>94/100</span>
            </div>
            <div style={{ fontSize: "8px", color: "#444", letterSpacing: "0.1em", lineHeight: 1.6 }}>
              NIFTY BeES ADDED · RED RISK → 2%
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
