import type { MDXComponents as MDXComponentsType } from "mdx/types";

export const MDXComponents: MDXComponentsType = {
  h1: ({ children }) => (
    <h1
      className="text-md font-bold mb-3 mt-4"
      style={{ color: "var(--text-primary)" }}
    >
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2
      className="text-sm font-bold mb-2 mt-4"
      style={{ color: "var(--text-primary)" }}
    >
      # {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3
      className="text-sm font-bold mb-2 mt-3"
      style={{ color: "var(--text-muted)" }}
    >
      ## {children}
    </h3>
  ),
  p: ({ children }) => (
    <p
      className="text-sm mb-3 leading-relaxed"
      style={{ color: "var(--text-muted)" }}
    >
      {children}
    </p>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="underline"
      style={{ color: "var(--accent-blue)" }}
    >
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code
      className="text-xs px-1.5 py-0.5 rounded-sm"
      style={{
        backgroundColor: "var(--bg-surface)",
        color: "var(--accent-yellow)",
        border: "1px solid var(--border)",
      }}
    >
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre
      className="text-xs p-3 rounded-sm overflow-x-auto mb-3 border"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border)",
        color: "var(--text-primary)",
      }}
    >
      {children}
    </pre>
  ),
  ul: ({ children }) => (
    <ul className="text-sm mb-3 space-y-1 ml-4">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="text-sm mb-3 space-y-1 ml-4 list-decimal">{children}</ol>
  ),
  li: ({ children }) => (
    <li style={{ color: "var(--text-muted)" }}>
      <span style={{ color: "var(--accent-green)" }}>-</span> {children}
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote
      className="border-l-2 pl-3 my-3 text-sm"
      style={{
        borderColor: "var(--accent-blue)",
        color: "var(--text-muted)",
      }}
    >
      {children}
    </blockquote>
  ),
  hr: () => (
    <hr
      className="my-4"
      style={{ borderColor: "var(--border)" }}
    />
  ),
};
