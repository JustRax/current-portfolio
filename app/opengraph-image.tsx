import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { profile } from "@/data/profile";

export const alt = `${siteConfig.name} | ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview image, generated at build time from site config. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0b",
          color: "#fafafa",
          padding: 72,
          borderLeft: "16px solid #fbbf24",
        }}
      >
        <div style={{ fontSize: 28, color: "#fbbf24", letterSpacing: 2 }}>PORTFOLIO</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 36, color: "#a1a1aa" }}>{profile.title}</div>
        </div>
        <div style={{ fontSize: 28, color: "#e4e4e7" }}>{profile.availability}</div>
      </div>
    ),
    size,
  );
}
