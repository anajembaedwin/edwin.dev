"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "~/ home", href: "/" },
  { label: "projects/", href: "/projects" },
  { label: "experience/", href: "/experience" },
  { label: "blog/", href: "/blog" },
  { label: "contact.sh", href: "/contact" },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div
      className="flex items-center border-t overflow-x-auto"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      {NAV_ITEMS.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className="px-4 py-2 text-xs border-r whitespace-nowrap transition-colors duration-200"
            style={{
              borderColor: "var(--border)",
              color: isActive ? "var(--accent-green)" : "var(--text-muted)",
              borderTop: isActive
                ? "2px solid var(--accent-green)"
                : "2px solid transparent",
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
