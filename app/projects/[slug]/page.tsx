import { notFound } from "next/navigation";
import { getProjectBySlug, getAllProjectSlugs } from "@/lib/projects";
import { PromptLine } from "@/components/terminal/PromptLine";
import { OutputBlock } from "@/components/terminal/OutputBlock";
import { BackLink } from "@/components/terminal/BackLink";
import { SkillTag } from "@/components/ui/SkillTag";
import { MDXComponents } from "@/components/mdx/MDXComponents";
import { MDXRemote } from "next-mdx-remote/rsc";

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = await getProjectBySlug(params.slug);
  if (!project) notFound();

  return (
    <div className="py-4">
      <PromptLine
        host="edwin@fullstack"
        path={`~/projects/${params.slug}`}
        command="cat README.md"
      />
      <OutputBlock>
        <MDXRemote source={project.content} components={MDXComponents} />
      </OutputBlock>

      <PromptLine
        host="edwin@fullstack"
        path={`~/projects/${params.slug}`}
        command="cat stack.json | jq '.'"
        noAnimation
      />
      <OutputBlock>
        <div className="flex flex-wrap gap-2 mb-3">
          {project.frontmatter.stack.map((s: string) => (
            <SkillTag key={s} label={s} />
          ))}
        </div>

        {/* GitHub + demo links */}
        {(project.frontmatter.github || project.frontmatter.demo) && (
          <div className="flex items-center gap-4 mt-1">
            {project.frontmatter.github && (
              <a
                href={project.frontmatter.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-text-muted hover:underline"
              >
                ↗ github
              </a>
            )}
            {project.frontmatter.demo && (
              <a
                href={project.frontmatter.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-accent-green hover:underline"
              >
                ↗ live demo
              </a>
            )}
            {project.github && (
              <span className="text-xs text-text-dim">
                ★ {project.github.stars}
                {project.github.language && ` · ${project.github.language}`}
              </span>
            )}
          </div>
        )}
      </OutputBlock>

      {(project.frontmatter.milestones?.length ?? 0) > 0 && (
        <>
          <PromptLine
            host="edwin@fullstack"
            path={`~/projects/${params.slug}`}
            command="git log --oneline"
            noAnimation
          />
          <OutputBlock>
            {(project.frontmatter.milestones ?? []).map(
              (m: { hash: string; message: string }) => (
                <p key={m.hash} className="text-sm mb-0.5">
                  <span className="text-accent-yellow">{m.hash}</span>{" "}
                  <span className="text-text-muted">{m.message}</span>
                </p>
              )
            )}
          </OutputBlock>
        </>
      )}

      <BackLink
        host="edwin@fullstack"
        path={`~/projects/${params.slug}`}
        href="/projects"
      />
    </div>
  );
}
