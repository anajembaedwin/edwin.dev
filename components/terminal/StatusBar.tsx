"use client";

import { usePathname } from "next/navigation";

const PATH_FILES: Record<string, string> = {
  "/": "~/portfolio/index",
  "/projects": "~/projects/ls",
  "/experience": "~/git-log",
  "/blog": "~/blog/tail",
  "/contact": "~/contact.sh",
};

export function StatusBar() {
  const pathname = usePathname();
  const file =
    PATH_FILES[pathname] ??
    (pathname.startsWith("/projects/")
      ? `~/projects${pathname.replace("/projects", "")}/README.md`
      : pathname.startsWith("/blog/")
      ? `~/blog${pathname.replace("/blog", "")}.md`
      : "~/portfolio");

  return (
    <div
      className="flex items-center justify-between px-3 py-0.5 text-xs"
      style={{ backgroundColor: "var(--status-bar)" }}
    >
      <div className="flex items-center gap-3">
        <span className="font-bold text-white bg-white/20 px-2 py-0.5 rounded-sm">
          NORMAL
        </span>
        <span className="text-white/80">{file}</span>
      </div>
      <div className="flex items-center gap-3 text-white/70">
        <span>UTF-8</span>
        <span>UTC+1</span>
        <span>zsh</span>
      </div>
    </div>
  );
}
