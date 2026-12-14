import type { ComponentType, SVGProps } from "react";
import {
  CpuIcon,
  LayersIcon,
  LayoutIcon,
  ServerIcon,
  SparklesIcon,
  WrenchIcon,
} from "@/components/ui/icons";
import { TechIcon } from "@/components/ui/tech-icon";
import { skillCategories } from "@/data/skills";

const categoryIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  frontend: LayoutIcon,
  backend: ServerIcon,
  fullstack: LayersIcon,
  tools: WrenchIcon,
  ai: SparklesIcon,
  other: CpuIcon,
};

/**
 * Grouped skill inventory: every item keeps its logo, and the categories make it clear
 * that this is a toolbox rather than a single app.
 */
export function SkillGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {skillCategories.map((category) => {
        const Icon = categoryIcons[category.id] ?? CpuIcon;
        return (
          <section
            key={category.id}
            aria-labelledby={`skill-category-${category.id}`}
            className="border-base-300 bg-base-200/40 hover:border-primary/40 rounded-box border p-5 transition-colors"
          >
            <header className="flex items-center justify-between gap-3">
              <h3
                id={`skill-category-${category.id}`}
                className="flex items-center gap-2.5 font-semibold"
              >
                <span className="border-base-300 bg-base-100 text-primary rounded-field flex size-8 items-center justify-center border">
                  <Icon className="size-4" />
                </span>
                {category.title}
              </h3>
              <span className="text-base-content/50 font-mono text-xs">
                {String(category.skills.length).padStart(2, "0")}
              </span>
            </header>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="border-base-300 bg-base-100 flex items-center gap-2 rounded-full border py-1 pr-3 pl-2 text-sm"
                >
                  <TechIcon icon={skill.icon} size={16} />
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
