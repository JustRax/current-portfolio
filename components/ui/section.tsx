import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import type { SectionId } from "@/types";

interface SectionProps {
  id: SectionId;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}

/** Shared wrapper so every homepage section has the same landmark, heading, and spacing. */
export function Section({ id, eyebrow, title, description, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-base-300 scroll-mt-0 border-t py-16 md:py-24"
    >
      <Container>
        <Reveal>
          <header className="mb-10 max-w-2xl">
            <p className="text-primary font-mono text-sm tracking-wide uppercase">{eyebrow}</p>
            <h2 id={headingId} className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {title}
            </h2>
            {description ? <p className="text-base-content/75 mt-3">{description}</p> : null}
          </header>
        </Reveal>
        <Reveal delay={80}>{children}</Reveal>
      </Container>
    </section>
  );
}
