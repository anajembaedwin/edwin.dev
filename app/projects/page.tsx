import { getAllProjects } from "@/lib/projects";
import { fetchPublicRepos } from "@/lib/github";
import { PromptLine } from "@/components/terminal/PromptLine";
import { OutputBlock } from "@/components/terminal/OutputBlock";
import { FileRow } from "@/components/ui/FileRow";

const GITHUB_USERNAME = "anajembaedwin";

export default async function ProjectsPage() {
  const [mdxProjects, githubRepos] = await Promise.all([
    getAllProjects(),
    fetchPublicRepos(GITHUB_USERNAME),
  ]);

  // Slugs that have a full MDX write-up
  const mdxSlugs = new Set(mdxProjects.map((p) => p.slug));

  // GitHub repos that don't have an MDX counterpart
  const extraRepos = githubRepos.filter((r) => !mdxSlugs.has(r.name));

  return (
    <div className="py-4">
      <PromptLine
        host="edwin@fullstack"
        path="~/projects"
        command="ls -la"
      />
      <OutputBlock>
        <table className="border-separate table-file-list w-full">
          <tbody>
            {/* MDX projects — detailed write-up available */}
            {mdxProjects.map((p) => (
              <FileRow
                key={p.slug}
                permissions="drwxr-xr-x"
                name={p.slug}
                description={p.frontmatter.description}
                href={`/projects/${p.slug}`}
                isDirectory
                stars={p.github?.stars}
                language={p.github?.language}
              />
            ))}

            {/* Extra public GitHub repos */}
            {extraRepos.map((r) => (
              <FileRow
                key={r.name}
                permissions="-rw-r--r--"
                name={r.name}
                description={r.description ?? ""}
                href={r.html_url}
                isDirectory={false}
                external
                stars={r.stars}
                language={r.language}
              />
            ))}
          </tbody>
        </table>
      </OutputBlock>
    </div>
  );
}
