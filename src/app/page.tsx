"use client";

import { useEffect, useState } from "react";

import BootScreen from "@/components/boot-screen";
import MatrixBg from "@/components/matrix-bg";
import Terminal from "@/components/terminal";

export default function Page() {
  const [booted, setBooted] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    setTimeout(() => {
      setBooted(true);

      setHistory([
        "SYSTEM ONLINE...",
        "ACCESSING CORE MODULES...",
        "TYPE 'help' TO BEGIN",
      ]);
    }, 2500);
  }, []);

  if (!booted) return <BootScreen />;

  return (
    <main className="relative flex h-screen items-center justify-center bg-black p-4">
      <MatrixBg />
      <Terminal history={history} setHistory={setHistory} />
    </main>
  );
}