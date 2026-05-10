import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { fetchRepoMeta, type GitHubMeta } from "./github";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export interface ProjectFrontmatter {
  title: string;
  description: string;
  stack: string[];
  accent: "blue" | "green" | "red" | "purple";
  status: "active" | "archived" | "wip";
  date: string;
  featured: boolean;
  github?: string;
  demo?: string;
  milestones?: { hash: string; message: string }[];
}

export interface Project {
  slug: string;
  frontmatter: ProjectFrontmatter;
  github: GitHubMeta | null;
  content: string;
}

export async function getAllProjectSlugs(): Promise<string[]> {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.mdx?$/, ""));
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);

  let raw: string;
  try {
    raw = fs.readFileSync(filePath, "utf8");
  } catch {
    return null;
  }
  const { data, content } = matter(raw);
  const frontmatter = data as ProjectFrontmatter;

  const github = frontmatter.github
    ? await fetchRepoMeta(frontmatter.github)
    : null;

  return { slug, frontmatter, github, content };
}

export async function getAllProjects(): Promise<Project[]> {
  const slugs = await getAllProjectSlugs();
  const projects = await Promise.all(slugs.map(getProjectBySlug));
  return (projects.filter(Boolean) as Project[]).sort((a, b) =>
    a.frontmatter.date > b.frontmatter.date ? -1 : 1
  );
}
