import type { AnalyticsConfig, SocialLink } from "@/types";

/**
 * Canonical URL resolution:
 * 1. NEXT_PUBLIC_SITE_URL (set to https://marjocatibod.com once the domain is connected)
 * 2. Vercel's production URL
 * 3. localhost for development
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelHost) return `https://${vercelHost}`;

  return "http://localhost:3000";
}

const socials: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/JustRax",
    enabled: true,
    showInFooter: true,
  },
  {
    // The existing source data includes LinkedIn. Set enabled: false to hide it everywhere.
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/marjo-catibod-a236a0393/",
    enabled: true,
    showInFooter: true,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/qtdev404/",
    enabled: true,
    showInFooter: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/rax03_/",
    enabled: true,
    showInFooter: false,
  },
  {
    id: "messenger",
    label: "Messenger",
    href: "https://m.me/qtdev404",
    enabled: true,
    showInFooter: false,
  },
];

const analytics: AnalyticsConfig = {
  // Disabled by default. Flip to true and set NEXT_PUBLIC_ANALYTICS_ID to enable.
  enabled: false,
  provider: "ga4",
  id: process.env.NEXT_PUBLIC_ANALYTICS_ID,
};

export const siteConfig = {
  name: "Marjo Catibod",
  title: "Marjo Catibod | My Portfolio",
  description:
    "Portfolio of Marjo Catibod, a fourth-year BSIT student and aspiring web developer and network engineer open to OJT opportunities.",
  url: resolveSiteUrl(),
  locale: "en_PH",
  email: "marjoguiba029@gmail.com",
  githubUsername: "JustRax",
  githubProfileUrl: "https://github.com/JustRax",
  socials,
  analytics,
  features: {
    /** Subtle desktop-only cursor accent. Never active on touch devices or with reduced motion. */
    customCursor: true,
    backToTop: true,
  },
} as const;

export const enabledSocials = socials.filter((social) => social.enabled);
