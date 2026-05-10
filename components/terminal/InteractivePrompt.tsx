"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { parseCommand, pathnameToTerminalPath, type OutputLine } from "@/lib/commands";

interface HistoryEntry {
  terminalPath: string;
  command: string;
  output: OutputLine[];
}

const OUTPUT_TYPE_CLASS: Record<NonNullable<OutputLine["type"]>, string> = {
  error: "output-error",
  success: "output-success",
  dir: "output-dir",
  file: "output-file",
  muted: "output-muted",
  accent: "output-accent",
};

export function InteractivePrompt() {
  const router = useRouter();
  const pathname = usePathname();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdHistoryIdx, setCmdHistoryIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const prevPathname = useRef(pathname);

  const terminalPath = pathnameToTerminalPath(pathname);

  // Clear command output history on page navigation
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      setHistory([]);
      setInput("");
    }
  }, [pathname]);

  // Focus input on any keypress not targeting another input
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll into view when history grows
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;

    const result = parseCommand(cmd, pathname);

    if (result.navigate) {
      // Clear immediately so nothing lingers on the incoming page
      setHistory([]);
      setInput("");
      setCmdHistory((prev) => [cmd, ...prev]);
      setCmdHistoryIdx(-1);
      router.push(result.navigate);
      return;
    }

    if (result.clear) {
      setHistory([]);
    } else {
      setHistory((prev) => [
        ...prev,
        { terminalPath, command: cmd, output: result.output },
      ]);
    }

    setCmdHistory((prev) => [cmd, ...prev]);
    setCmdHistoryIdx(-1);
    setInput("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(cmdHistoryIdx + 1, cmdHistory.length - 1);
      setCmdHistoryIdx(next);
      setInput(cmdHistory[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(cmdHistoryIdx - 1, -1);
      setCmdHistoryIdx(next);
      setInput(next === -1 ? "" : cmdHistory[next]);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    } else if (e.key === "c" && e.ctrlKey) {
      e.preventDefault();
      setInput("");
    }
  };

  return (
    <div className="px-4 pb-4 font-mono text-sm">
      {/* Command history output */}
      {history.map((entry, i) => (
        <div key={i} className="mb-1">
          <PromptRow path={entry.terminalPath} command={entry.command} />
          {entry.output.map((line, j) => (
            <span
              key={j}
              className={`block text-xs whitespace-pre ${line.type ? OUTPUT_TYPE_CLASS[line.type] : "output-muted"}`}
            >
              {line.text}
            </span>
          ))}
        </div>
      ))}

      {/* Live input prompt */}
      <form onSubmit={submit} className="flex items-center gap-0">
        <span style={{ color: "var(--accent-blue)" }}>edwin@fullstack</span>
        <span style={{ color: "var(--text-muted)" }}>:</span>
        <span style={{ color: "var(--accent-green)" }}>{terminalPath}</span>
        <span style={{ color: "var(--text-primary)" }}>$&nbsp;</span>

        {/* Visible text + blinking block cursor; hidden real input captures keystrokes */}
        <div
          className="relative flex-1 flex items-center cursor-text"
          onClick={() => inputRef.current?.focus()}
        >
          <span className="text-text-primary">{input}</span>
          <span className="cursor-blink inline-block flex-shrink-0 w-2 h-1em bg-accent-blue align-text-bottom ml-px" />
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            className="absolute inset-0 w-full bg-transparent outline-none text-sm opacity-0 [caret-color:transparent]"
            aria-label="terminal input"
            title="terminal input"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </div>
      </form>
      <div ref={bottomRef} />
    </div>
  );
}

function PromptRow({ path, command }: { path: string; command: string }) {
  return (
    <div className="flex items-center gap-0">
      <span style={{ color: "var(--accent-blue)" }}>edwin@fullstack</span>
      <span style={{ color: "var(--text-muted)" }}>:</span>
      <span style={{ color: "var(--accent-green)" }}>{path}</span>
      <span style={{ color: "var(--text-primary)" }}>$&nbsp;</span>
      <span style={{ color: "var(--text-muted)" }}>{command}</span>
    </div>
  );
}
