import { Container } from "@/components/ui/container";
import { ArrowUpIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/ui/social-links";
import { navSections } from "@/config/sections";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-base-300 py-10">
      <Container className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-mono text-sm font-semibold">
            <span aria-hidden="true" className="text-primary">
              /{" "}
            </span>
            {siteConfig.name}
          </p>
          <p className="mt-2 max-w-xs text-sm text-base-content/75">
            IT student and aspiring web developer and network engineer.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {navSections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="link link-hover">
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3 md:items-end">
          <SocialLinks footerOnly />
          <a href="#top" className="btn btn-outline btn-sm">
            <ArrowUpIcon className="size-4" />
            Back to top
          </a>
        </div>
      </Container>

      <Container className="mt-8 border-t border-base-300 pt-6">
        <p className="text-sm text-base-content/70">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
