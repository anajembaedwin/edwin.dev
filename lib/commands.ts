export interface OutputLine {
  text: string;
  type?: "error" | "success" | "dir" | "file" | "muted" | "accent";
}

export interface CommandResult {
  output: OutputLine[];
  navigate?: string;
  clear?: boolean;
}

// Only these commands are permitted — all are read-only / navigational.
const ALLOWED_COMMANDS = new Set([
  "ls", "ll", "dir",
  "cd",
  "cat", "open", "xdg-open",
  "pwd",
  "whoami",
  "clear", "cls",
  "help",
]);

export function pathnameToTerminalPath(pathname: string): string {
  if (pathname === "/") return "~/portfolio";
  if (pathname === "/projects") return "~/projects";
  if (pathname.startsWith("/projects/")) return `~/projects/${pathname.slice(10)}`;
  if (pathname === "/experience") return "~/experience";
  if (pathname === "/blog") return "~/blog";
  if (pathname.startsWith("/blog/")) return `~/blog/${pathname.slice(6)}`;
  if (pathname === "/contact") return "~/contact";
  return "~";
}

const DIRECTORY_CONTENTS: Record<string, OutputLine[]> = {
  "/": [
    { text: "drwxr-xr-x  projects/", type: "dir" },
    { text: "drwxr-xr-x  experience/", type: "dir" },
    { text: "drwxr-xr-x  blog/", type: "dir" },
    { text: "-rwxr-xr-x  contact.sh", type: "file" },
    { text: "-rw-r--r--  about.txt", type: "file" },
  ],
  "/projects": [
    { text: "drwxr-xr-x  proof-rail/", type: "dir" },
    { text: "drwxr-xr-x  beezy-chat/", type: "dir" },
    { text: "drwxr-xr-x  beezy-bot/", type: "dir" },
    { text: "drwxr-xr-x  audit-trail/", type: "dir" },
    { text: "-rw-r--r--  verifyrail.md", type: "file" },
  ],
  "/experience": [
    { text: "-rw-r--r--  git-log.txt", type: "file" },
  ],
  "/blog": [
    { text: "(no posts yet)", type: "muted" },
  ],
  "/contact": [
    { text: "-rwxr-xr-x  contact.sh", type: "file" },
  ],
};

function resolveTarget(arg: string, pathname: string): string | null {
  const raw = arg.replace(/^~\/?/, "/").replace(/\/+$/, "") || "/";

  // Explicit absolute-style
  const map: Record<string, string> = {
    "/": "/",
    "/portfolio": "/",
    "": "/",
    "/projects": "/projects",
    "projects": "/projects",
    "/experience": "/experience",
    "experience": "/experience",
    "/blog": "/blog",
    "blog": "/blog",
    "/contact": "/contact",
    "contact": "/contact",
    "contact.sh": "/contact",
    "about.txt": "/",
  };
  if (map[raw] !== undefined) return map[raw];
  if (map[arg] !== undefined) return map[arg];

  // cd .. / cd ../ / cd ../
  if (arg === ".." || arg === "../" || arg === "./..") {
    if (pathname.startsWith("/projects/")) return "/projects";
    if (pathname.startsWith("/blog/")) return "/blog";
    if (pathname !== "/") return "/";
    return null;
  }

  // projects/<slug>
  if (/^projects\/[\w-]+$/.test(arg)) return `/projects/${arg.slice(9)}`;
  if (/^\/projects\/[\w-]+$/.test(raw)) return raw;

  // slug from within /projects
  if (pathname === "/projects" && /^[\w-]+$/.test(arg)) return `/projects/${arg}`;

  // blog/<slug>
  if (/^blog\/[\w-]+$/.test(arg)) return `/blog/${arg.slice(5)}`;
  if (/^\/blog\/[\w-]+$/.test(raw)) return raw;

  // slug from within /blog
  if (pathname === "/blog" && /^[\w-]+$/.test(arg)) return `/blog/${arg}`;

  return null;
}

export function parseCommand(cmd: string, pathname: string): CommandResult {
  const parts = cmd.trim().split(/\s+/);
  const command = parts[0].toLowerCase();
  const args = parts.slice(1);

  if (!ALLOWED_COMMANDS.has(command)) {
    return {
      output: [
        {
          text: `${command}: command not found — type 'help' for available commands`,
          type: "error",
        },
      ],
    };
  }

  switch (command) {
    case "cd": {
      const target = args[0] ?? "~";
      if (target === "~" || target === "") return { output: [], navigate: "/" };
      const dest = resolveTarget(target, pathname);
      if (dest) return { output: [], navigate: dest };
      return {
        output: [{ text: `cd: no such file or directory: ${args[0]}`, type: "error" }],
      };
    }

    case "ls":
    case "ll":
    case "dir": {
      const contents = DIRECTORY_CONTENTS[pathname];
      if (!contents) {
        return { output: [{ text: "README.md  stack.json", type: "file" }] };
      }
      return { output: contents };
    }

    case "cat": {
      const file = args[0];
      if (!file)
        return { output: [{ text: "cat: missing operand", type: "error" }] };
      const dest = resolveTarget(file, pathname);
      if (dest) return { output: [], navigate: dest };
      return {
        output: [{ text: `cat: ${file}: No such file or directory`, type: "error" }],
      };
    }

    case "open":
    case "xdg-open": {
      const dest = args[0] ? resolveTarget(args[0], pathname) : null;
      if (dest) return { output: [], navigate: dest };
      return { output: [{ text: `open: ${args[0] ?? ""}: not found`, type: "error" }] };
    }

    case "pwd": {
      const tp = pathnameToTerminalPath(pathname);
      return { output: [{ text: tp.replace("~", "/home/edwin"), type: "muted" }] };
    }

    case "whoami":
      return {
        output: [
          { text: "edwin anajemba", type: "accent" },
          { text: "full stack engineer · founder @ Buzbit Technology Solutions", type: "muted" },
          { text: "Lagos, Nigeria · UTC+1 · open to remote", type: "muted" },
        ],
      };

    case "clear":
    case "cls":
      return { output: [], clear: true };

    case "help":
      return {
        output: [
          { text: "COMMANDS", type: "accent" },
          { text: "" , type: "muted" },
          { text: "  ls                   list directory contents", type: "muted" },
          { text: "  cd <path>            navigate to a page", type: "muted" },
          { text: "  cat <file>           open a file / page", type: "muted" },
          { text: "  pwd                  print working directory", type: "muted" },
          { text: "  whoami               about me", type: "muted" },
          { text: "  clear                clear terminal output", type: "muted" },
          { text: "" , type: "muted" },
          { text: "PATHS", type: "accent" },
          { text: "" , type: "muted" },
          { text: "  ~  ~/portfolio       home", type: "muted" },
          { text: "  projects             /projects", type: "muted" },
          { text: "  projects/<slug>      project detail", type: "muted" },
          { text: "  experience           /experience", type: "muted" },
          { text: "  blog                 /blog", type: "muted" },
          { text: "  contact              /contact", type: "muted" },
          { text: "  ..                   go up one level", type: "muted" },
          { text: "" , type: "muted" },
          { text: "TIPS", type: "accent" },
          { text: "" , type: "muted" },
          { text: "  ↑ / ↓               command history", type: "muted" },
          { text: "  Ctrl+L              clear screen", type: "muted" },
          { text: "  Ctrl+C              cancel input", type: "muted" },
        ],
      };

    default:
      return { output: [] };
  }
}
