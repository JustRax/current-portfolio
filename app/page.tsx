import { enabledSections } from "@/config/sections";
import { sectionComponents } from "@/sections";

// Re-generate hourly so the GitHub contribution calendar and copyright year stay fresh.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      {enabledSections.map(({ id }) => {
        const SectionComponent = sectionComponents[id];
        return <SectionComponent key={id} />;
      })}
    </>
  );
}
