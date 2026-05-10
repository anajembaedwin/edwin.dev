import { notFound } from "next/navigation";
import { getBlogPostBySlug, getAllBlogSlugs } from "@/lib/blog";
import { PromptLine } from "@/components/terminal/PromptLine";
import { OutputBlock } from "@/components/terminal/OutputBlock";
import { BackLink } from "@/components/terminal/BackLink";
import { MDXComponents } from "@/components/mdx/MDXComponents";
import { MDXRemote } from "next-mdx-remote/rsc";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <div className="py-4">
      <PromptLine
        host="edwin@fullstack"
        path="~/blog"
        command={`cat ${params.slug}.md`}
      />
      <OutputBlock>
        <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
          {post.frontmatter.date} ·{" "}
          {post.frontmatter.tags?.map((t: string) => `#${t}`).join(" ")}
        </p>
        <MDXRemote source={post.content} components={MDXComponents} />
      </OutputBlock>
      <BackLink host="edwin@fullstack" path="~/blog" href="/blog" />
    </div>
  );
}
