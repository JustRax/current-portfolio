import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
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
      className="scroll-mt-20 border-t border-base-300 py-16 md:py-24"
    >
      <Container>
        <header className="mb-10 max-w-2xl">
          <p className="font-mono text-sm tracking-wide text-primary uppercase">{eyebrow}</p>
          <h2 id={headingId} className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {description ? <p className="mt-3 text-base-content/75">{description}</p> : null}
        </header>
        {children}
      </Container>
    </section>
  );
}
