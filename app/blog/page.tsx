import Link from "next/link";
import { getAllBlogPosts } from "@/lib/blog";
import { PromptLine } from "@/components/terminal/PromptLine";
import { OutputBlock } from "@/components/terminal/OutputBlock";

export const revalidate = 3600;

export default async function BlogPage() {
  const posts = await getAllBlogPosts();

  return (
    <div className="py-4">
      <PromptLine
        host="edwin@fullstack"
        path="~/blog"
        command="tail -f logs/writing.log"
      />
      <OutputBlock>
        {posts.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }} className="text-sm">
            No entries yet. Check back soon.
          </p>
        ) : (
          <div className="space-y-1">
            {posts.map((post) => (
              <div
                key={post.slug}
                className="flex items-baseline gap-3 text-sm"
              >
                <span
                  className="text-xs flex-shrink-0"
                  style={{ color: "var(--text-muted)" }}
                >
                  [{post.date}]
                </span>
                <span style={{ color: "var(--text-primary)" }} className="flex-1">
                  &quot;{post.title}&quot;
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs flex-shrink-0 no-underline hover:underline"
                  style={{ color: "var(--accent-blue)" }}
                >
                  → read →
                </Link>
              </div>
            ))}
          </div>
        )}
      </OutputBlock>
    </div>
  );
}
