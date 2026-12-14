import { Section } from "@/components/ui/section";
import { SkillGrid } from "@/components/ui/skill-grid";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Toolkit"
      title="Skills & tools"
      description="Languages, frameworks, tools, and AI coding assistants I've used across coursework and personal projects, grouped by where they fit."
    >
      <SkillGrid />
    </Section>
  );
}
