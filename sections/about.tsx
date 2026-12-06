import type { ComponentType, SVGProps } from "react";
import {
  CodeIcon,
  CpuIcon,
  FileTextIcon,
  GlobeIcon,
  NetworkIcon,
  SparklesIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { ViewfinderFrame } from "@/components/ui/viewfinder-frame";
import { profile } from "@/data/profile";

const interestIcons: ComponentType<SVGProps<SVGSVGElement>>[] = [GlobeIcon, NetworkIcon, CpuIcon];
const strengthIcons: ComponentType<SVGProps<SVGSVGElement>>[] = [
  SparklesIcon,
  UsersIcon,
  FileTextIcon,
];
const highlightIcons: ComponentType<SVGProps<SVGSVGElement>>[] = [
  SparklesIcon,
  CodeIcon,
  NetworkIcon,
  FileTextIcon,
];

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div className="text-base-content/85 space-y-4">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <div className="grid gap-6 pt-4 sm:grid-cols-2">
            <div>
              <h3 className="text-primary font-mono text-sm tracking-wide uppercase">Interests</h3>
              <ul className="mt-3 space-y-1.5">
                {profile.interests.map((item, index) => {
                  const Icon = interestIcons[index] ?? GlobeIcon;
                  return (
                    <li key={item} className="flex items-center gap-2">
                      <Icon className="text-primary size-4 shrink-0" />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h3 className="text-primary font-mono text-sm tracking-wide uppercase">Strengths</h3>
              <ul className="mt-3 space-y-1.5">
                {profile.strengths.map((item, index) => {
                  const Icon = strengthIcons[index] ?? SparklesIcon;
                  return (
                    <li key={item} className="flex items-center gap-2">
                      <Icon className="text-primary size-4 shrink-0" />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <ViewfinderFrame caption="Highlights" className="self-start">
          <dl className="divide-base-300 bg-base-200/50 divide-y">
            {profile.highlights.map((highlight, index) => {
              const Icon = highlightIcons[index] ?? SparklesIcon;
              return (
                <div key={highlight.title} className="flex gap-3 p-5">
                  <span className="border-base-300 bg-base-100 text-primary rounded-field mt-0.5 flex size-8 shrink-0 items-center justify-center border">
                    <Icon className="size-4" />
                  </span>
                  <div>
                    <dt className="font-semibold">{highlight.title}</dt>
                    <dd className="text-base-content/80 mt-1 text-sm">{highlight.text}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </ViewfinderFrame>
      </div>
    </Section>
  );
}
