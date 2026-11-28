import { Section } from "@/components/ui/section";
import { TechStackCarousel } from "@/components/ui/tech-stack-carousel";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tech stack"
      description="Languages, frameworks, and tools I've used in coursework and personal projects."
    >
      <TechStackCarousel />
    </Section>
  );
}
