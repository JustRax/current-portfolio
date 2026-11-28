import type { Certification, CertificationCategory } from "@/types";

/** Display order of certification groups. */
export const certificationCategories: CertificationCategory[] = [
  { id: "web", title: "Web Development" },
  { id: "programming", title: "Programming and Databases" },
  { id: "systems-networking", title: "Computer Systems and Networking" },
  { id: "ai", title: "Artificial Intelligence" },
];

/**
 * Credential IDs and verification URLs are copied from the finalized spec.
 * Only set `verifyUrl` when a real public link exists. Never construct one.
 *
 * Certificate pictures live in public/images/. File names are case-sensitive on Vercel,
 * so keep each path exactly the same as the file name (e.g. "Python_Essentials.jpg").
 * If a file is missing, the picture is simply not shown.
 */
export const certifications: Certification[] = [
  // Web Development
  {
    id: "sololearn-html",
    title: "Introduction to HTML",
    issuer: "SoloLearn",
    year: 2024,
    categoryId: "web",
    credentialId: "CC-B77T3R69",
    image: "/images/html.png",
  },
  {
    id: "sololearn-css",
    title: "Introduction to CSS",
    issuer: "SoloLearn",
    year: 2024,
    categoryId: "web",
    credentialId: "CC-CZ7ZUTAN",
    image: "/images/css.png",
  },
  {
    id: "sololearn-js",
    title: "Introduction to JavaScript",
    issuer: "SoloLearn",
    year: 2024,
    categoryId: "web",
    credentialId: "CC-YUNGETNE",
    image: "/images/js.png",
  },
  {
    id: "sololearn-web-dev",
    title: "Web Development",
    issuer: "SoloLearn",
    year: 2024,
    categoryId: "web",
    credentialId: "CC-K8RDXPEM",
    image: "/images/web.png",
  },
  {
    id: "vercel-nextjs-app-router",
    title: "Next.js App Router Fundamentals",
    issuer: "Vercel",
    year: 2026,
    categoryId: "web",
    image: "/images/nextjs.png",
  },

  // Programming and Databases
  {
    id: "sololearn-sql",
    title: "Introduction to SQL",
    issuer: "SoloLearn",
    year: 2024,
    categoryId: "programming",
    credentialId: "CC-NQAMBIZR",
    image: "/images/sql.png",
  },
  {
    id: "sololearn-cpp",
    title: "Introduction to C++",
    issuer: "SoloLearn",
    year: 2024,
    categoryId: "programming",
    credentialId: "CC-LCY9AXRZ",
    image: "/images/cpp.png",
  },
  {
    id: "cisco-python-essentials-1",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    year: 2026,
    categoryId: "programming",
    verifyUrl: "https://www.credly.com/badges/f816ea2d-48c6-4eae-bb55-d707eeb6b5ba/public_url",
    image: "/images/Python_Essentials.jpg",
  },

  // Computer Systems and Networking
  {
    id: "tesda-installing-configuring",
    title: "Installing and Configuring Computer Systems",
    issuer: "TESDA Online Program",
    year: 2023,
    categoryId: "systems-networking",
    credentialId: "WSgirY7ADV",
    image: "/images/installing_and_configuring.png",
  },
  {
    id: "tesda-intro-css",
    title: "Introduction to Computer System Servicing",
    issuer: "TESDA Online Program",
    year: 2023,
    categoryId: "systems-networking",
    credentialId: "s2Jrtdlpmf",
    image: "/images/intro_to_css.png",
  },
  {
    id: "tesda-networks",
    title: "Setting Up Computer Networks",
    issuer: "TESDA Online Program",
    year: 2023,
    categoryId: "systems-networking",
    credentialId: "MoTMebolc4",
    image: "/images/setting_up.png",
  },
  {
    id: "cisco-packet-tracer",
    title: "Getting Started with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    year: 2026,
    categoryId: "systems-networking",
    note: "No public Credly badge.",
    image: "/images/cisco.jpg",
  },

  // Artificial Intelligence
  {
    id: "cisco-find-insights-ai",
    title: "Find Insights with AI",
    issuer: "Cisco Networking Academy",
    year: 2026,
    categoryId: "ai",
    verifyUrl: "https://www.credly.com/badges/145c82b5-2c23-4faa-aa8c-3b6cdb9ad133/public_url",
  },
];
