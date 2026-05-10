interface SkillTagProps {
  label: string;
}

export function SkillTag({ label }: SkillTagProps) {
  return (
    <span
      className="inline-block text-xs px-2.5 py-0.5 rounded-sm border"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-strong)",
        color: "var(--accent-blue)",
        fontSize: "11px",
      }}
    >
      {label}
    </span>
  );
}
