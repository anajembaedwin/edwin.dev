import { PromptLine } from "@/components/terminal/PromptLine";
import { OutputBlock } from "@/components/terminal/OutputBlock";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { getAllProjects } from "@/lib/projects";

const ASCII_ART = `  ___ _____      _____ _  _     _   _  _   _     _ ___ __  __ ___   _
 | __|   \\ \\    / /_ _| \\| |   /_\\ | \\| | /_\\ _ | | __|  \\/  | _ ) /_\\
 | _|| |) \\ \\/\\/ / | || .\` |  / _ \\| .\` |/ _ \\ || | _|| |\\/| | _ \\/ _ \\
 |___|___/ \\_/\\_/ |___|_|\\_| /_/ \\_\\_|\\_/_/ \\_\\__/|___|_|  |_|___/_/ \\_\\`;

export default async function HomePage() {
  const featured = (await getAllProjects()).filter((p) => p.frontmatter.featured);
  return (
    <div className="py-4">
      {/* cat about.txt */}
      <PromptLine
        host="edwin@fullstack"
        path="~/portfolio"
        command="cat about.txt"
      />
      <OutputBlock>
        <pre className="text-accent-blue mb-4 text-sm leading-tight">
          {ASCII_ART}
        </pre>
        <p className="text-text-muted mb-1">
          <span className="text-accent-green">$</span>{" "}
          full stack engineer | TypeScript · Python · NestJS · Django · React
        </p>
        <p className="text-text-muted mb-1">
          <span className="text-accent-green">&gt;</span> systems that scale,
          end to end
        </p>
        <p className="text-text-muted mb-1">
          <span className="text-accent-green">&gt;</span> Lagos, Nigeria · UTC+1
          · open to remote
        </p>
        <p className="text-text-muted">
          <span className="text-accent-green">&gt;</span> founder @{" "}
          <span className="text-accent-blue">Buzbit Technology Solutions</span>
        </p>
      </OutputBlock>

      {/* systemctl status */}
      <PromptLine
        host="edwin@fullstack"
        path="~/portfolio"
        command="systemctl status engineer"
      />
      <OutputBlock>
        <p className="mb-1">
          <span className="text-accent-green">●</span>{" "}
          <span className="text-text-primary font-bold">
            engineer.service
          </span>{" "}
          <span className="text-text-muted">— Full Stack Systems</span>
        </p>
        <p className="text-text-muted ml-4 mb-1">
          Loaded: polyglot · multi-framework · cloud native
        </p>
        <p className="text-text-muted ml-4 mb-1">
          Active:{" "}
          <span className="text-accent-green">running</span> since 2019
        </p>
        <p className="text-text-muted ml-4 mb-1">
          Uptime: 5+ years, no critical failures
        </p>
        <p className="text-text-muted ml-4">
          Focus:{" "}
          <span className="text-text-primary">
            predictable · observable · hard to accidentally destroy
          </span>
        </p>
      </OutputBlock>

      {/* ls quick-links */}
      <PromptLine
        host="edwin@fullstack"
        path="~/portfolio"
        command="ls -la quick-links/"
      />
      <OutputBlock>
        <div className="grid grid-cols-1 gap-3 mt-2">
          {featured.map((p) => (
            <ProjectCard
              key={p.slug}
              name={p.slug}
              description={p.frontmatter.description}
              stack={p.frontmatter.stack}
              accent={p.frontmatter.accent}
              href={`/projects/${p.slug}`}
              github={p.frontmatter.github}
              demo={p.frontmatter.demo}
              stars={p.github?.stars}
              language={p.github?.language}
            />
          ))}
        </div>
      </OutputBlock>

    </div>
  );
}
