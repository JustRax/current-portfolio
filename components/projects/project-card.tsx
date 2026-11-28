import { ArrowUpRightIcon } from "@/components/ui/icons";
import { ProjectImage } from "@/components/projects/project-image";
import type { MarkdownBlock, Project } from "@/types";
import { cn } from "@/utils/cn";

function ProjectLinks({ project }: { project: Project }) {
  const { live, repo } = project.links;
  if (!live && !repo) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {live ? (
        <li>
          <a href={live} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            Live demo
            <ArrowUpRightIcon className="size-4" />
            <span className="sr-only">for {project.title} (opens in a new tab)</span>
          </a>
        </li>
      ) : null}
      {repo ? (
        <li>
          <a href={repo} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            Source code
            <ArrowUpRightIcon className="size-4" />
            <span className="sr-only">for {project.title} (opens in a new tab)</span>
          </a>
        </li>
      ) : null}
    </ul>
  );
}

function Tags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className="badge badge-outline font-mono text-xs">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Details({ blocks }: { blocks: MarkdownBlock[] }) {
  return (
    <div className="space-y-3 text-sm text-base-content/80">
      {blocks.map((block, index) =>
        block.type === "p" ? (
          <p key={index}>{block.text}</p>
        ) : (
          <ul key={index} className="list-disc space-y-1 ps-5">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}

/** Large row layout for the selected showcase projects. */
export function ShowcaseProject({
  project,
  details,
  reversed,
}: {
  project: Project;
  details: MarkdownBlock[];
  reversed: boolean;
}) {
  return (
    <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <div className={cn(reversed && "lg:order-2")}>
        <ProjectImage src={project.image} alt={project.imageAlt} title={project.title} />
      </div>
      <div className="space-y-4">
        <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
        {project.role ? (
          <p className="font-mono text-sm text-primary">Role: {project.role}</p>
        ) : null}
        {details.length > 0 ? <Details blocks={details} /> : <p>{project.summary}</p>}
        <Tags tags={project.tags} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

/** Compact card for the remaining featured projects. */
export function GridProject({ project, details }: { project: Project; details: MarkdownBlock[] }) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-box border border-base-300 bg-base-200/40 p-4 transition-colors hover:border-primary/60">
      <ProjectImage src={project.image} alt={project.imageAlt} title={project.title} />
      <div className="flex flex-1 flex-col gap-3">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        {project.role ? <p className="font-mono text-xs text-primary">Role: {project.role}</p> : null}
        <p className="text-sm text-base-content/80">{project.summary}</p>
        {details.length > 0 ? (
          <details className="text-sm">
            <summary className="cursor-pointer font-medium">More details</summary>
            <div className="mt-2">
              <Details blocks={details} />
            </div>
          </details>
        ) : null}
        <Tags tags={project.tags} />
        <div className="mt-auto pt-1">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
