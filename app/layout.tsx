import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE RISK BREAKER — Retail Trading Risk Assistant",
  description:
    "AI-powered portfolio risk audit for Indian retail traders. Break your risks, not your bank.",
  keywords: ["risk management", "Indian stock market", "NIFTY", "portfolio rebalance", "AI trading"],
  openGraph: {
    title: "THE RISK BREAKER",
    description: "Break your risks, not your bank. Let us do the work!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="scanlines" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
