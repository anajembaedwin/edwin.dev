import Link from "next/link";

interface FileRowProps {
  permissions: string;
  name: string;
  description: string;
  href: string;
  isDirectory?: boolean;
  external?: boolean;
  stars?: number;
  language?: string | null;
}

export function FileRow({
  permissions,
  name,
  description,
  href,
  isDirectory = true,
  external = false,
  stars,
  language,
}: FileRowProps) {
  const nameClass = `font-mono text-sm transition-colors duration-150 no-underline hover:underline ${
    isDirectory ? "text-accent-blue" : "text-text-muted"
  }`;

  return (
    <tr className="group">
      <td className="py-0.5 pr-4 font-mono text-xs whitespace-nowrap text-text-dim align-top">
        {permissions}
      </td>
      <td className="py-0.5 pr-4 align-top">
        {external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className={nameClass}>
            {name}
          </a>
        ) : (
          <Link href={href} className={nameClass}>
            {name}
            {isDirectory ? "/" : ""}
          </Link>
        )}
      </td>
      <td className="py-0.5 font-mono text-xs text-text-muted align-top">
        <span className={isDirectory ? "text-text-muted" : "text-text-dim"}>
          {description}
        </span>
        {(language || typeof stars === "number") && (
          <span className="ml-3 text-text-dim">
            {language && <span>{language}</span>}
            {language && typeof stars === "number" && <span> · </span>}
            {typeof stars === "number" && <span>★ {stars}</span>}
          </span>
        )}
      </td>
    </tr>
  );
}
