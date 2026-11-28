import Script from "next/script";
import { siteConfig } from "@/config/site";

const SAFE_ID = /^[A-Za-z0-9._-]+$/;

/**
 * Renders nothing unless analytics is explicitly enabled in config/site.ts AND an id is set.
 * No analytics script is loaded by default.
 */
export function Analytics() {
  const { enabled, provider, id } = siteConfig.analytics;
  if (!enabled || !id || !SAFE_ID.test(id)) return null;

  if (provider === "ga4") {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
        </Script>
      </>
    );
  }

  // Plausible: `id` is the site domain.
  return <Script defer data-domain={id} src="https://plausible.io/js/script.js" strategy="afterInteractive" />;
}
