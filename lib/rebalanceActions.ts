import type { Holding } from "./portfolioData";

export type ActionId = "cut-zomato" | "exit-vodafone" | "add-etf" | "flush-yesbank";

export interface RebalanceAction {
  id: ActionId;
  label: string;
  sublabel: string;
  description: string;
  impact: string;
  stat: string;
  accentColor: string;
}

export const rebalanceActions: RebalanceAction[] = [
  {
    id: "cut-zomato",
    label: "CUT ZOMATO EXPOSURE",
    sublabel: "$ZOMATO  35% → 10%",
    description: "Eliminate single-point-of-failure. Reduce over-concentration in food-delivery.",
    impact: "Frees ₹30,570",
    stat: "Risk ↓ 42 pts",
    accentColor: "#CD061B",
  },
  {
    id: "exit-vodafone",
    label: "EXIT VODAFONE",
    sublabel: "$VODAFONE  15% → 5%",
    description: "Stop telecom capital drain. Partial exit preserves liquidity while cutting exposure.",
    impact: "Saves ₹12,130",
    stat: "Risk ↓ 18 pts",
    accentColor: "#EBB04D",
  },
  {
    id: "add-etf",
    label: "ADD NIFTY BeES ETF",
    sublabel: "0% → 40% allocation",
    description: "Deploy freed capital into an index safety net. Instant NIFTY 50 diversification.",
    impact: "Buffer +₹48,520",
    stat: "Diversity ↑ 38 pts",
    accentColor: "#22c55e",
  },
  {
    id: "flush-yesbank",
    label: "REDUCE YESBANK",
    sublabel: "$YESBANK  8% → 1%",
    description: "Remove banking instability risk. Rotate into stable blue-chips and cash.",
    impact: "Recovers ₹8,491",
    stat: "Stability ↑ 11 pts",
    accentColor: "#EBB04D",
  },
];

// Apply one action at a time to the holdings
export function applyAction(holdings: Holding[], actionId: ActionId): Holding[] {
  const cloned = holdings.map(h => ({ ...h }));

  switch (actionId) {
    case "cut-zomato": {
      const z = cloned.find(h => h.ticker === "$ZOMATO");
      if (z) { z.weight = 10; z.value = 12130; z.risk = "MEDIUM"; }
      return cloned;
    }
    case "exit-vodafone": {
      const v = cloned.find(h => h.ticker === "$VODAFONE");
      if (v) { v.weight = 5; v.value = 6065; v.risk = "MEDIUM"; }
      return cloned;
    }
    case "add-etf": {
      const hasETF = cloned.find(h => h.ticker === "$NIFTY_BEES");
      if (!hasETF) {
        cloned.unshift({ ticker: "$NIFTY_BEES", label: "NIFTY BeES (ETF)", weight: 40, value: 48520, risk: "LOW" });
      }
      return cloned;
    }
    case "flush-yesbank": {
      const y = cloned.find(h => h.ticker === "$YESBANK");
      if (y) { y.weight = 1; y.value = 1213; y.risk = "MEDIUM"; }
      return cloned;
    }
    default:
      return cloned;
  }
}
