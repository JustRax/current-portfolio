import type { ArchiveCollection, Project } from "@/types";
import projectsJson from "./projects.json";

/**
 * Featured projects live in data/projects.json so they are easy to edit and extend.
 * Longer write-ups go in content/projects/<slug>.md and are picked up automatically.
 */
// JSON imports widen literals (e.g. layout becomes `string`), so the cast goes through `unknown`.
export const projects = projectsJson as unknown as Project[];

/** Beginner project collections, kept separate from the featured projects. */
export const projectArchives: ArchiveCollection[] = [
  {
    id: "html",
    title: "Basic HTML Projects",
    description: "Beginner HTML exercises and small pages.",
    href: "https://github.com/JustRax/Basic-HTML-Projects",
  },
  {
    id: "cpp",
    title: "Basic C++ Projects",
    description: "Beginner C++ programs and practice problems.",
    href: "https://github.com/JustRax/Basic-CPP-Projects",
  },
  {
    id: "python",
    title: "Basic Python Projects",
    description: "Beginner Python scripts and practice problems.",
    href: "https://github.com/JustRax/Basic-Python-Projects",
  },
];
