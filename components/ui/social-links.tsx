import type { ComponentType, SVGProps } from "react";
import { enabledSocials } from "@/config/site";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MessengerIcon,
} from "@/components/ui/icons";
import type { SocialId } from "@/types";
import { cn } from "@/utils/cn";

const iconMap: Record<SocialId, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  messenger: MessengerIcon,
};

export function SocialLinks({
  footerOnly = false,
  className,
}: {
  footerOnly?: boolean;
  className?: string;
}) {
  const links = enabledSocials.filter((social) => !footerOnly || social.showInFooter);

  return (
    <ul className={cn("flex flex-wrap items-center gap-1", className)}>
      {links.map((social) => {
        const Icon = iconMap[social.id];
        return (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-square btn-sm"
            >
              <Icon className="size-5" />
              <span className="sr-only">{social.label} (opens in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
