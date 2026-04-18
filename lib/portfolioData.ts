export type RiskLevel = "RED" | "MEDIUM" | "LOW" | "CASH";

export interface Holding {
  ticker: string;
  label: string;
  weight: number;
  value: number;
  risk: RiskLevel;
}

export const TOTAL_PORTFOLIO = 121300;

export const initialHoldings: Holding[] = [
  { ticker: "$ZOMATO",      label: "ZOMATO",      weight: 35, value: 42500,  risk: "RED" },
  { ticker: "$VODAFONE",    label: "VODAFONE",    weight: 15, value: 18200,  risk: "RED" },
  { ticker: "$ADANIPOWER",  label: "ADANIPOWER",  weight: 10, value: 12100,  risk: "RED" },
  { ticker: "$RELIANCE",    label: "RELIANCE",    weight: 8,  value: 9704,   risk: "LOW" },
  { ticker: "$YESBANK",     label: "YESBANK",     weight: 8,  value: 9704,   risk: "MEDIUM" },
  { ticker: "$RVNL",        label: "RVNL",        weight: 6,  value: 7278,   risk: "LOW" },
  { ticker: "$HDFCBANK",    label: "HDFCBANK",    weight: 5,  value: 6065,   risk: "LOW" },
  { ticker: "$SUZLON",      label: "SUZLON",      weight: 5,  value: 6065,   risk: "MEDIUM" },
  { ticker: "$TATAELXSI",   label: "TATAELXSI",   weight: 4,  value: 4852,   risk: "LOW" },
  { ticker: "$CASH",        label: "CASH",        weight: 4,  value: 4852,   risk: "CASH" },
];

export const rebalancedHoldings: Holding[] = [
  { ticker: "$NIFTY_BEES",  label: "NIFTY BeES (ETF)", weight: 40, value: 48520,  risk: "LOW" },
  { ticker: "$HDFCBANK",    label: "HDFCBANK",          weight: 15, value: 18195,  risk: "LOW" },
  { ticker: "$RELIANCE",    label: "RELIANCE",          weight: 12, value: 14556,  risk: "LOW" },
  { ticker: "$TATAELXSI",   label: "TATAELXSI",         weight: 10, value: 12130,  risk: "LOW" },
  { ticker: "$ZOMATO",      label: "ZOMATO",            weight: 10, value: 12130,  risk: "MEDIUM" },
  { ticker: "$RVNL",        label: "RVNL",              weight: 6,  value: 7278,   risk: "LOW" },
  { ticker: "$SUZLON",      label: "SUZLON",            weight: 3,  value: 3639,   risk: "MEDIUM" },
  { ticker: "$VODAFONE",    label: "VODAFONE",          weight: 2,  value: 2426,   risk: "MEDIUM" },
  { ticker: "$YESBANK",     label: "YESBANK",           weight: 1,  value: 1213,   risk: "MEDIUM" },
  { ticker: "$CASH",        label: "CASH",              weight: 1,  value: 1213,   risk: "CASH" },
];

export const diagnosticLines = [
  { id: 1, level: "CRITICAL", text: "35% exposure in $ZOMATO represents a single-point-of-failure.", color: "#CD061B" },
  { id: 2, level: "CRITICAL", text: "$ZOMATO + $VODAFONE + $ADANIPOWER = 60% RED RISK concentration.", color: "#CD061B" },
  { id: 3, level: "WARNING",  text: "$VODAFONE and $YESBANK are compromising capital stability.", color: "#EBB04D" },
  { id: 4, level: "WARNING",  text: "Portfolio lacks ETF exposure — no downside buffer.", color: "#EBB04D" },
  { id: 5, level: "INFO",     text: "Diversification score: 23/100. Immediate rebalancing recommended.", color: "#F3F3F0" },
];
