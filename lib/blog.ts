import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface BlogFrontmatter {
  title: string;
  date: string;
  tags?: string[];
  excerpt?: string;
}

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export async function getAllBlogSlugs(): Promise<string[]> {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function getAllBlogPosts() {
  const slugs = await getAllBlogSlugs();
  const posts = slugs.flatMap((slug) => {
    try {
      const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf8");
      const { data } = matter(raw);
      const date = data.date instanceof Date
        ? data.date.toISOString().split("T")[0]
        : String(data.date ?? "");
      return [{ slug, title: data.title as string, date }];
    } catch {
      return [];
    }
  });

  return posts.sort((a, b) =>
    new Date(b.date) > new Date(a.date) ? 1 : -1
  );
}

export async function getBlogPostBySlug(slug: string) {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);

  let raw: string;
  try {
    raw = fs.readFileSync(filePath, "utf8");
  } catch {
    return null;
  }

  const { data, content } = matter(raw);
  const frontmatter: BlogFrontmatter = {
    ...(data as BlogFrontmatter),
    date: data.date instanceof Date
      ? data.date.toISOString().split("T")[0]
      : String(data.date ?? ""),
  };
  return { frontmatter, content, slug };
}
