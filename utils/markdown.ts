import type { MarkdownBlock } from "@/types";

/**
 * Minimal Markdown parser for project write-ups: paragraphs and "- " bullet lists only.
 * Output is rendered as plain text by React (no raw HTML), so it is safe by construction.
 * If richer content is needed later, swap this for MDX without touching the section layout.
 */
export function parseSimpleMarkdown(source: string): MarkdownBlock[] {
  return source
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): MarkdownBlock => {
      const lines = chunk.split("\n").map((line) => line.trim());
      if (lines.every((line) => line.startsWith("- "))) {
        return { type: "ul", items: lines.map((line) => line.slice(2).trim()) };
      }
      return { type: "p", text: lines.join(" ") };
    });
}
