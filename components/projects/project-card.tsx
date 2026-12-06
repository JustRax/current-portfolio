import { ArrowUpRightIcon, CodeIcon } from "@/components/ui/icons";
import { TechIcon } from "@/components/ui/tech-icon";
import { ProjectImage } from "@/components/projects/project-image";
import type { MarkdownBlock, Project } from "@/types";
import { cn } from "@/utils/cn";

const tagIcons: Record<string, string> = {
  Python: "/icons/tech/python.svg",
  Arduino: "/icons/tech/arduino.svg",
  "Next.js": "/icons/tech/nextdotjs.svg",
  JavaScript: "/icons/tech/javascript.svg",
  Laravel: "/icons/tech/laravel.svg",
  PHP: "/icons/tech/php.svg",
  MySQL: "/icons/tech/mysql.svg",
  "Tailwind CSS": "/icons/tech/tailwindcss.svg",
  "C++": "/icons/tech/cplusplus.svg",
  Flutter: "/icons/tech/flutter.svg",
  Dart: "/icons/tech/dart.svg",
};

function ProjectLinks({ project }: { project: Project }) {
  const { live, repo } = project.links;
  if (!live && !repo) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {live ? (
        <li>
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            Live demo
            <ArrowUpRightIcon className="size-4" />
            <span className="sr-only">for {project.title} (opens in a new tab)</span>
          </a>
        </li>
      ) : null}
      {repo ? (
        <li>
          <a
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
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
        <li key={tag} className="badge badge-outline gap-1.5 py-2.5 font-mono text-xs">
          {tagIcons[tag] ? (
            <TechIcon icon={tagIcons[tag]} size={12} />
          ) : (
            <CodeIcon aria-hidden="true" className="size-3" />
          )}
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Details({ blocks }: { blocks: MarkdownBlock[] }) {
  return (
    <div className="text-base-content/80 space-y-3 text-sm">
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
          <p className="text-primary font-mono text-sm">Role: {project.role}</p>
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
    <article className="rounded-box border-base-300 bg-base-200/40 hover:border-primary/40 flex h-full flex-col gap-4 border p-4 transition-colors">
      <ProjectImage src={project.image} alt={project.imageAlt} title={project.title} />
      <div className="flex flex-1 flex-col gap-3">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        {project.role ? (
          <p className="text-primary font-mono text-xs">Role: {project.role}</p>
        ) : null}
        <p className="text-base-content/80 text-sm">{project.summary}</p>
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
