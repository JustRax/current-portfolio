import { GridProject, ShowcaseProject } from "@/components/projects/project-card";
import { ArrowUpRightIcon, FolderIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { projectArchives, projects } from "@/data/projects";
import { getProjectDetails } from "@/lib/content";

export async function Projects() {
  const withDetails = await Promise.all(
    projects.map(async (project) => ({ project, details: await getProjectDetails(project.slug) })),
  );

  const showcase = withDetails.filter(({ project }) => project.layout === "showcase");
  const grid = withDetails.filter(({ project }) => project.layout === "grid");

  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Selected work"
      description="Academic and personal projects. Screenshots will replace the placeholders as they become available."
    >
      <div className="space-y-16">
        {showcase.map(({ project, details }, index) => (
          <ShowcaseProject
            key={project.slug}
            project={project}
            details={details}
            reversed={index % 2 === 1}
          />
        ))}
      </div>

      {grid.length > 0 ? (
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
          {grid.map(({ project, details }) => (
            <li key={project.slug}>
              <GridProject project={project} details={details} />
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-16 border-t border-base-300 pt-10">
        <h3 className="flex items-center gap-2 font-semibold">
          <FolderIcon className="size-5 text-primary" />
          Beginner project archives
        </h3>
        <p className="mt-1 text-sm text-base-content/75">
          Early practice projects, kept separate from the featured work above.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {projectArchives.map((archive) => (
            <li key={archive.id}>
              <a
                href={archive.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-start justify-between gap-3 rounded-box border border-base-300 p-4 transition-colors hover:border-primary/60"
              >
                <span>
                  <span className="block font-medium">{archive.title}</span>
                  <span className="mt-1 block text-sm text-base-content/75">
                    {archive.description}
                  </span>
                </span>
                <ArrowUpRightIcon className="mt-1 size-4 shrink-0" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
