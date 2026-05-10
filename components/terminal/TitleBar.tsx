"use client";

import { usePathname } from "next/navigation";

const PATH_LABELS: Record<string, string> = {
  "/": "~/portfolio/index",
  "/projects": "~/portfolio/projects",
  "/experience": "~/portfolio/experience",
  "/blog": "~/portfolio/blog",
  "/contact": "~/portfolio/contact.sh",
};

export function TitleBar() {
  const pathname = usePathname();
  const label =
    PATH_LABELS[pathname] ??
    (pathname.startsWith("/projects/")
      ? `~/portfolio${pathname}`
      : pathname.startsWith("/blog/")
      ? `~/portfolio${pathname}`
      : "~/portfolio");

  return (
    <div
      className="flex items-center px-4 py-2 border-b"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      {/* Traffic lights */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <span
          className="w-3 h-3 rounded-full inline-block"
          style={{ backgroundColor: "#ff5f56" }}
        />
        <span
          className="w-3 h-3 rounded-full inline-block"
          style={{ backgroundColor: "#ffbd2e" }}
        />
        <span
          className="w-3 h-3 rounded-full inline-block"
          style={{ backgroundColor: "#27c93f" }}
        />
      </div>
      {/* Centered filename */}
      <div className="flex-1 text-center">
        <span
          className="text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          {label}
        </span>
      </div>
      {/* Spacer to keep label centered */}
      <div className="w-[52px] flex-shrink-0" />
    </div>
  );
}
