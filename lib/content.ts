import { readFile } from "node:fs/promises";
import path from "node:path";
import type { MarkdownBlock } from "@/types";
import { parseSimpleMarkdown } from "@/utils/markdown";

const SLUG_PATTERN = /^[a-z0-9-]+$/;

/**
 * Reads the optional long-form write-up for a project from content/projects/<slug>.md.
 * Returns an empty array when no file exists, so projects without a write-up still render.
 */
export async function getProjectDetails(slug: string): Promise<MarkdownBlock[]> {
  if (!SLUG_PATTERN.test(slug)) return [];

  try {
    const file = path.join(process.cwd(), "content", "projects", `${slug}.md`);
    const raw = await readFile(file, "utf8");
    return parseSimpleMarkdown(raw);
  } catch {
    return [];
  }
}
