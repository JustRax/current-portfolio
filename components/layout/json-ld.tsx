import { enabledSocials, siteConfig } from "@/config/site";
import { profile } from "@/data/profile";

/** Structured data (schema.org) for search engines. Mirrors content already shown on the page. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.title,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        url: siteConfig.url,
        jobTitle: "IT Student",
        address: {
          "@type": "PostalAddress",
          addressLocality: "General Trias",
          addressRegion: "Cavite",
          addressCountry: "PH",
        },
        description: profile.tagline,
        sameAs: enabledSocials
          .filter((social) => social.id !== "messenger")
          .map((social) => social.href),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // `<` is escaped so the JSON can never close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
