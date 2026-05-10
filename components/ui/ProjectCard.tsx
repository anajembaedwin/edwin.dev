import Link from "next/link";
import { SkillTag } from "./SkillTag";

type Accent = "blue" | "green" | "red" | "purple";

const ACCENT_BORDER: Record<Accent, string> = {
  blue:   "border-l-[3px] border-l-accent-blue",
  green:  "border-l-[3px] border-l-accent-green",
  red:    "border-l-[3px] border-l-accent-red",
  purple: "border-l-[3px] border-l-accent-purple",
};

const ACCENT_TEXT: Record<Accent, string> = {
  blue:   "text-accent-blue",
  green:  "text-accent-green",
  red:    "text-accent-red",
  purple: "text-accent-purple",
};

interface ProjectCardProps {
  name: string;
  description: string;
  stack: string[];
  accent: Accent;
  href: string;
  github?: string;
  demo?: string;
  stars?: number;
  language?: string | null;
}

export function ProjectCard({
  name,
  description,
  stack,
  accent,
  href,
  github,
  demo,
  stars,
  language,
}: ProjectCardProps) {
  return (
    <div className={`border rounded-sm overflow-hidden bg-bg-surface border-border-strong ${ACCENT_BORDER[accent]}`}>
      <Link href={href} className="block group no-underline">
        <div className="p-3 group-hover:bg-bg-hover transition-colors duration-200">
          {/* Header row: name + metadata */}
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <p className="text-sm font-bold text-text-primary">{name}</p>
            <div className="flex items-center gap-3 flex-shrink-0">
              {language && (
                <span className="text-xs text-text-dim">{language}</span>
              )}
              {typeof stars === "number" && (
                <span className="text-xs text-text-dim">★ {stars}</span>
              )}
            </div>
          </div>

          <p className="text-xs mb-2 leading-relaxed text-text-muted">
            {description}
          </p>

          <p className={`text-xs mb-2 ${ACCENT_TEXT[accent]}`}>
            &gt; {stack.join(" · ")}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <SkillTag key={s} label={s} />
            ))}
          </div>
        </div>
      </Link>

      {/* External links — outside the main Link to avoid nesting <a> tags */}
      {(github || demo) && (
        <div className="flex items-center gap-4 px-3 py-1.5 border-t border-border">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-text-muted no-underline hover:underline transition-colors duration-150"
            >
              ↗ github
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-accent-green no-underline hover:underline transition-colors duration-150"
            >
              ↗ live demo
            </a>
          )}
        </div>
      )}
    </div>
  );
}
