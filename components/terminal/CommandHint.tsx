"use client";

import { useState } from "react";

const HINTS = [
  { cmd: "ls", desc: "list files" },
  { cmd: "cd <path>", desc: "navigate" },
  { cmd: "cd ..", desc: "go back" },
  { cmd: "cat <file>", desc: "open file" },
  { cmd: "help", desc: "all commands" },
  { cmd: "clear", desc: "clear output" },
];

export function CommandHint() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className="fixed top-20 right-3 z-50 font-mono text-xs border rounded-sm"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-strong)",
        minWidth: "160px",
      }}
    >
      {/* Header */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="w-full flex items-center justify-between px-2 py-1 border-b text-left"
        style={{
          borderColor: "var(--border)",
          color: "var(--text-dim)",
        }}
      >
        <span>terminal hints</span>
        <span style={{ color: "var(--accent-blue)" }}>
          {collapsed ? "+" : "−"}
        </span>
      </button>

      {!collapsed && (
        <ul className="px-2 py-1.5 space-y-1">
          {HINTS.map(({ cmd, desc }) => (
            <li key={cmd} className="flex items-baseline gap-2">
              <span style={{ color: "var(--accent-green)" }}>{cmd}</span>
              <span style={{ color: "var(--text-dim)" }}>{desc}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
