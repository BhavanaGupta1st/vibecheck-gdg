"use client";
import { motion, AnimatePresence } from "framer-motion";
import type { Holding } from "@/lib/portfolioData";

interface HoldingsSidebarProps {
  holdings: Holding[];
  rebalanced: boolean;
}

const riskColors: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  RED: {
    bg: "rgba(205,6,27,0.06)",
    border: "rgba(205,6,27,0.7)",
    text: "#CD061B",
    glow: "0 0 8px rgba(205,6,27,0.5), inset 0 0 8px rgba(205,6,27,0.05)",
  },
  MEDIUM: {
    bg: "rgba(235,176,77,0.05)",
    border: "rgba(235,176,77,0.3)",
    text: "#EBB04D",
    glow: "none",
  },
  LOW: {
    bg: "transparent",
    border: "#1e1e1e",
    text: "#888",
    glow: "none",
  },
  CASH: {
    bg: "rgba(243,243,240,0.03)",
    border: "#2a2a2a",
    text: "#666",
    glow: "none",
  },
};

function formatValue(v: number) {
  return "₹" + v.toLocaleString("en-IN");
}

export default function HoldingsSidebar({ holdings, rebalanced }: HoldingsSidebarProps) {
  return (
    <aside style={{
      borderRight: "1px solid #1a1a1a",
      background: "#050505",
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      position: "sticky",
      top: 0,
      overflow: "hidden",
    }}>
      {/* Sidebar Header */}
      <div style={{
        padding: "16px 18px 14px",
        borderBottom: "1px solid #1a1a1a",
        background: "#070707",
      }}>
        <div style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#555", marginBottom: "4px" }}>
          PORTFOLIO HOLDINGS
        </div>
        <div style={{ fontSize: "13px", fontWeight: "700", color: "#F3F3F0", letterSpacing: "0.05em" }}>
          {rebalanced ? "REBALANCED" : "AUDIT MODE"}
        </div>
        <div style={{ fontSize: "10px", color: "#333", marginTop: "2px" }}>
          Total: <span style={{ color: "#EBB04D" }}>₹1,21,300</span>
        </div>
      </div>

      {/* Column Headers */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 36px 72px",
        gap: "8px",
        padding: "8px 18px",
        borderBottom: "1px solid #111",
        fontSize: "8px",
        letterSpacing: "0.2em",
        color: "#333",
        textTransform: "uppercase",
      }}>
        <span>TICKER</span>
        <span style={{ textAlign: "right" }}>WT%</span>
        <span style={{ textAlign: "right" }}>VALUE</span>
      </div>

      {/* Holdings List */}
      <div style={{ flex: 1, overflowY: "auto", padding: "6px 10px" }}>
        <AnimatePresence mode="popLayout">
          {holdings.map((h, i) => {
            const style = riskColors[h.risk];
            return (
              <motion.div
                key={h.ticker}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                transition={{
                  delay: rebalanced ? i * 0.06 : i * 0.08,
                  duration: 0.4,
                  layout: { type: "spring", stiffness: 300, damping: 30 },
                }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 36px 72px",
                  gap: "8px",
                  alignItems: "center",
                  padding: "9px 8px",
                  marginBottom: "3px",
                  borderRadius: "4px",
                  border: `1px solid ${style.border}`,
                  background: style.bg,
                  boxShadow: style.glow,
                  cursor: "default",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Red risk left accent bar */}
                {h.risk === "RED" && (
                  <motion.div
                    layoutId={`accent-${h.ticker}`}
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: "2px",
                      background: "#CD061B",
                      boxShadow: "0 0 6px rgba(205,6,27,0.8)",
                    }}
                  />
                )}

                {/* Ticker */}
                <div style={{
                  fontSize: "11px",
                  fontWeight: "700",
                  color: h.risk === "RED" ? "#F3F3F0" : h.risk === "MEDIUM" ? "#c4c4c0" : "#999",
                  letterSpacing: "0.04em",
                  paddingLeft: h.risk === "RED" ? "6px" : "2px",
                }}>
                  ${h.label}
                  {h.risk === "RED" && (
                    <span style={{
                      marginLeft: "4px",
                      fontSize: "8px",
                      color: "#CD061B",
                      fontWeight: "900",
                    }}>⚠</span>
                  )}
                </div>

                {/* Weight */}
                <div style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  color: style.text,
                  textAlign: "right",
                  fontVariantNumeric: "tabular-nums",
                }}>
                  {h.weight}%
                </div>

                {/* Value */}
                <div style={{
                  fontSize: "9px",
                  color: "#444",
                  textAlign: "right",
                  fontVariantNumeric: "tabular-nums",
                  letterSpacing: "0.02em",
                }}>
                  {formatValue(h.value)}
                </div>

                {/* Weight bar */}
                <div style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "1px",
                  background: "#111",
                }}>
                  <motion.div
                    animate={{ width: `${h.weight}%` }}
                    transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
                    style={{
                      height: "100%",
                      background: h.risk === "RED" ? "#CD061B" : h.risk === "MEDIUM" ? "#EBB04D" : "#333",
                      opacity: 0.7,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Risk Legend */}
      <div style={{
        padding: "12px 18px",
        borderTop: "1px solid #111",
        background: "#050505",
      }}>
        <div style={{ fontSize: "8px", letterSpacing: "0.2em", color: "#333", marginBottom: "8px" }}>
          RISK LEGEND
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {[
            { color: "#CD061B", label: "HIGH RISK" },
            { color: "#EBB04D", label: "MEDIUM RISK" },
            { color: "#444",    label: "LOW RISK" },
            { color: "#2a2a2a", label: "CASH" },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: color, flexShrink: 0 }} />
              <span style={{ fontSize: "9px", color: "#444", letterSpacing: "0.1em" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
