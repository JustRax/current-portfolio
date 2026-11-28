import type { SectionConfig } from "@/types";

/**
 * Homepage sections, in render order. Order matches the finalized spec:
 * Hero, About, Skills, Education & Experience, Certifications, Featured Projects,
 * GitHub Activity, Contact.
 *
 * To hide a section: set `enabled: false`.
 * To add a section: add its id to `SectionId` in types/index.ts, build the component in
 * sections/, register it in sections/index.ts, then add an entry here.
 */
export const sectionsConfig: SectionConfig[] = [
  { id: "hero", label: "Home", enabled: true, showInNav: false },
  { id: "about", label: "About", enabled: true, showInNav: true },
  { id: "skills", label: "Skills", enabled: true, showInNav: true },
  { id: "experience", label: "Experience", enabled: true, showInNav: true },
  { id: "certifications", label: "Certifications", enabled: true, showInNav: true },
  { id: "projects", label: "Projects", enabled: true, showInNav: true },
  { id: "github", label: "Activity", enabled: true, showInNav: true },
  { id: "contact", label: "Contact", enabled: true, showInNav: true },
];

export const enabledSections = sectionsConfig.filter((section) => section.enabled);
export const navSections = enabledSections.filter((section) => section.showInNav);
