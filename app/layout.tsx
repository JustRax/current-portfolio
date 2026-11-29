import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@/components/layout/analytics";
import { BackToTop } from "@/components/layout/back-to-top";
import { CustomCursor } from "@/components/layout/custom-cursor";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/layout/json-ld";
import { Navbar } from "@/components/layout/navbar";
import { ThemeScript } from "@/components/layout/theme-script";
import { siteConfig } from "@/config/site";
import "./globals.css";

const sans = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk",
    display: "swap"
});

const mono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains-mono",
    display: "swap"
});

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.url),
    title: siteConfig.title,
    description: siteConfig.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    alternates: { canonical: "/" },

    // Browser tab icon
    icons: {
        icon: "/icon.png",
        shortcut: "/icon.png",
        apple: "/icon.png"
    },

    openGraph: {
        type: "website",
        url: "/",
        title: siteConfig.title,
        description: siteConfig.description,
        siteName: siteConfig.name,
        locale: siteConfig.locale
    },
    twitter: {
        card: "summary_large_image",
        title: siteConfig.title,
        description: siteConfig.description
    },
    robots: { index: true, follow: true }
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#090909" }
    ]
};

export default function RootLayout({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="en"
            className={`${sans.variable} ${mono.variable}`}
            suppressHydrationWarning
        >
            <head>
                <ThemeScript />
            </head>
            <body className="min-h-dvh font-sans">
                <a
                    href="#main"
                    className="btn btn-primary btn-sm sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
                >
                    Skip to content
                </a>
                <div id="top" />
                <Navbar />
                <div className="md:pl-72">
                    <main id="main" tabIndex={-1} className="outline-none">
                        {children}
                    </main>
                    <Footer />
                </div>
                {siteConfig.features.backToTop ? <BackToTop /> : null}
                {siteConfig.features.customCursor ? <CustomCursor /> : null}
                <JsonLd />
                <Analytics />
            </body>
        </html>
    );
}
