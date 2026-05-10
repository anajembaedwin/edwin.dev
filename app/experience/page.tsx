"use client";

import { useState } from "react";
import { PromptLine } from "@/components/terminal/PromptLine";
import { OutputBlock } from "@/components/terminal/OutputBlock";
import { SkillTag } from "@/components/ui/SkillTag";
import experienceData from "@/data/experience.json";

interface ExperienceEntry {
  hash: string;
  company: string;
  role: string;
  period: string;
  stack: string[];
  highlights: string[];
}

export default function ExperiencePage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="py-4">
      <PromptLine
        host="edwin@fullstack"
        path="~"
        command='git log --format="%h %ad | %s" --date=short'
      />
      <OutputBlock>
        <div className="space-y-1">
          {(experienceData as ExperienceEntry[]).map((entry) => (
            <div key={entry.hash}>
              <button
                onClick={() =>
                  setExpanded(expanded === entry.hash ? null : entry.hash)
                }
                className="w-full text-left flex items-baseline gap-3 group py-0.5 hover:bg-[var(--bg-hover)] px-1 rounded-sm transition-colors"
              >
                <span
                  className="text-xs font-mono flex-shrink-0"
                  style={{ color: "var(--accent-yellow)" }}
                >
                  {entry.hash}
                </span>
                <span
                  className="text-xs font-mono flex-shrink-0"
                  style={{ color: "var(--text-dim)" }}
                >
                  {entry.period}
                </span>
                <span
                  className="text-sm font-mono"
                  style={{ color: "var(--text-primary)" }}
                >
                  | {entry.role} @ {entry.company}
                </span>
              </button>

              {expanded === entry.hash && (
                <div
                  className="ml-8 mt-1 mb-2 p-3 border-l-2 text-sm"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg-surface)",
                  }}
                >
                  <p
                    className="text-xs mb-2"
                    style={{ color: "var(--text-muted)" }}
                  >
                    git show {entry.hash}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {entry.stack.map((s) => (
                      <SkillTag key={s} label={s} />
                    ))}
                  </div>
                  <ul className="space-y-1">
                    {entry.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <span style={{ color: "var(--accent-green)" }}>+</span>{" "}
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </OutputBlock>
    </div>
  );
}
