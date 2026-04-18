"use client";
import { useState } from "react";
import dynamic from "next/dynamic";

const SplashScreen = dynamic(() => import("@/components/SplashScreen"), { ssr: false });
const AuditTerminal = dynamic(() => import("@/components/AuditTerminal"), { ssr: false });

export default function Home() {
  const [stage, setStage] = useState<"splash" | "terminal">("splash");

  return (
    <>
      {stage === "splash" && (
        <SplashScreen onComplete={() => setStage("terminal")} />
      )}
      {stage === "terminal" && (
        <AuditTerminal />
      )}
    </>
  );
}
