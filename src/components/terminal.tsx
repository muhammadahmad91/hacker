"use client";

import { useEffect, useRef, useState } from "react";
import { commands } from "@/lib/commands";

type Props = {
  history: string[];
  setHistory: React.Dispatch<React.SetStateAction<string[]>>;
};

export default function Terminal({ history, setHistory }: Props) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const suggestions = ["help", "about", "skills", "projects", "hack"];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const command = cmd.trim().toLowerCase();

    if (command === "clear") {
      setHistory([]);
      return;
    }

    // 🔥 SMART ALIASES SYSTEM
    const aliases: Record<string, string> = {
      "show commands": "help",
      "list commands": "help",
      "commands list": "help",
      "projects list": "projects",
      "about me": "about",
      "my skills": "skills",
      "hack mode": "hack",
    };

    const normalizedCommand = aliases[command] || command;

    const response =
      commands[normalizedCommand] ||
      `Command not found: ${command}`;

    // ✅ SAFE STATE UPDATE
    setHistory((prev) => [
      ...prev,
      `> ${command}`,
      response,
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    handleCommand(input);
    setInput("");
  };

  return (
    <div className="relative z-10 w-full max-w-4xl h-[70vh] overflow-hidden rounded-xl border border-green-500/30 bg-black/80 font-mono text-green-400 shadow-[0_0_40px_rgba(0,255,120,0.2)]">

      {/* scanlines */}
      <div className="pointer-events-none absolute inset-0 scanlines" />

      {/* terminal body */}
      <div className="relative z-10 h-full overflow-y-auto p-5">

        {history.map((line, i) => (
          <pre key={i} className="mb-2 whitespace-pre-wrap">
            {line}
          </pre>
        ))}

        {/* suggestions */}
        <div className="flex gap-2 text-xs text-green-500 opacity-60">
          {suggestions
            .filter((s) => s.startsWith(input.toLowerCase()))
            .map((s) => (
              <span key={s}>{s}</span>
            ))}
        </div>

        {/* input */}
        <form
          onSubmit={handleSubmit}
          className="mt-4 flex items-center gap-2"
        >
          <span>{">"}</span>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-transparent outline-none text-green-400"
            placeholder="type command..."
            autoFocus
          />

          {/* blinking cursor */}
          <span className="h-4 w-2 animate-pulse bg-green-400" />
        </form>

        <div ref={bottomRef} />
      </div>
    </div>
  );
}