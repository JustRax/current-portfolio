import type { ReactNode } from "react";
import type { SectionId } from "@/types";
import { About } from "./about";
import { Certifications } from "./certifications";
import { Contact } from "./contact";
import { Experience } from "./experience";
import { GitHubActivity } from "./github-activity";
import { Hero } from "./hero";
import { Projects } from "./projects";
import { Skills } from "./skills";

type SectionComponent = () => ReactNode | Promise<ReactNode>;

/**
 * Maps each section id to its component. Render order and visibility come from
 * config/sections.ts, so adding a section means: new id in types, new component here,
 * new entry in config/sections.ts.
 */
export const sectionComponents: Record<SectionId, SectionComponent> = {
  hero: Hero,
  about: About,
  skills: Skills,
  experience: Experience,
  certifications: Certifications,
  projects: Projects,
  github: GitHubActivity,
  contact: Contact,
};
