import { Section } from "@/components/ui/section";
import { ViewfinderFrame } from "@/components/ui/viewfinder-frame";
import { profile } from "@/data/profile";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div className="space-y-4 text-base-content/85">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <div className="grid gap-6 pt-4 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-sm tracking-wide text-primary uppercase">Interests</h3>
              <ul className="mt-3 space-y-1.5">
                {profile.interests.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-sm tracking-wide text-primary uppercase">Strengths</h3>
              <ul className="mt-3 space-y-1.5">
                {profile.strengths.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <ViewfinderFrame caption="Highlights" className="self-start">
          <dl className="divide-y divide-base-300 bg-base-200/50">
            {profile.highlights.map((highlight) => (
              <div key={highlight.title} className="p-5">
                <dt className="font-semibold">{highlight.title}</dt>
                <dd className="mt-1 text-sm text-base-content/80">{highlight.text}</dd>
              </div>
            ))}
          </dl>
        </ViewfinderFrame>
      </div>
    </Section>
  );
}
