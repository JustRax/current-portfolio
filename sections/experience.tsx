import type { ComponentType, SVGProps } from "react";
import { BriefcaseIcon, FlagIcon, GraduationCapIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { timeline } from "@/data/timeline";
import type { TimelineType } from "@/types";

const TYPE_META: Record<
  TimelineType,
  { label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }
> = {
  education: { label: "Education", Icon: GraduationCapIcon },
  experience: { label: "Experience", Icon: BriefcaseIcon },
  milestone: { label: "Milestone", Icon: FlagIcon },
};

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Education & Experience"
      title="My journey so far"
      description="Education, work experience, and milestones, newest first."
    >
      <ol className="ms-4 border-s border-base-300">
        {timeline.map((entry) => {
          const { label, Icon } = TYPE_META[entry.type];
          return (
            <li key={entry.id} className="relative ps-10 pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute start-0 top-0 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border border-base-300 bg-base-100 text-primary"
              >
                <Icon className="size-4" />
              </span>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="badge badge-outline badge-sm">{label}</span>
                <span className="font-mono text-sm text-base-content/75">{entry.period}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold">{entry.title}</h3>
              {entry.organization ? (
                <p className="text-base-content/80">{entry.organization}</p>
              ) : null}
              {entry.description ? (
                <p className="mt-2 max-w-2xl text-sm text-base-content/80">{entry.description}</p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
