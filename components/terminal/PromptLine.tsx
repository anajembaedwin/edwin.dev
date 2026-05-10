"use client";

import { useEffect, useRef, useState } from "react";

interface PromptLineProps {
  host: string;
  path: string;
  command: string;
  noAnimation?: boolean;
}

export function PromptLine({
  host,
  path,
  command,
  noAnimation = false,
}: PromptLineProps) {
  const [displayed, setDisplayed] = useState(noAnimation ? command : "");
  const [done, setDone] = useState(noAnimation);
  const prefersReduced = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      prefersReduced.current = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
    }
    if (noAnimation || prefersReduced.current) {
      setDisplayed(command);
      setDone(true);
      return;
    }

    setDisplayed("");
    setDone(false);

    let i = 0;
    let rafId: number;
    let lastTime: number;

    const DELAY_MS = 40;

    const tick = (now: number) => {
      if (!lastTime) lastTime = now;
      if (now - lastTime >= DELAY_MS) {
        lastTime = now;
        i++;
        setDisplayed(command.slice(0, i));
        if (i >= command.length) {
          setDone(true);
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const startId = setTimeout(() => {
      rafId = requestAnimationFrame(tick);
    }, 200);

    return () => {
      clearTimeout(startId);
      cancelAnimationFrame(rafId);
    };
  }, [command, noAnimation]);

  return (
    <div className="flex items-center gap-0 px-4 py-1 font-mono text-sm">
      <span style={{ color: "var(--accent-blue)" }}>{host}</span>
      <span style={{ color: "var(--text-muted)" }}>:</span>
      <span style={{ color: "var(--accent-green)" }}>{path}</span>
      <span style={{ color: "var(--text-primary)" }}>$ </span>
      <span style={{ color: "var(--text-primary)" }} className="ml-1">
        {displayed}
      </span>
      {!done && (
        <span
          className="inline-block ml-0.5 cursor-blink"
          style={{
            width: "8px",
            height: "14px",
            backgroundColor: "var(--accent-blue)",
            verticalAlign: "text-bottom",
          }}
        />
      )}
    </div>
  );
}
