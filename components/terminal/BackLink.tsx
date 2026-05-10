import Link from "next/link";

interface BackLinkProps {
  host: string;
  path: string;
  href: string;
}

export function BackLink({ host, path, href }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-0 px-4 py-1 font-mono text-sm group no-underline"
    >
      <span style={{ color: "var(--accent-blue)" }}>{host}</span>
      <span style={{ color: "var(--text-muted)" }}>:</span>
      <span style={{ color: "var(--accent-green)" }}>{path}</span>
      <span style={{ color: "var(--text-primary)" }}>$ </span>
      <span
        className="ml-1 transition-colors duration-150 group-hover:underline"
        style={{ color: "var(--text-muted)" }}
      >
        cd ..
      </span>
    </Link>
  );
}
