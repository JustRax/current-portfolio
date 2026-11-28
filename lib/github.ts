import { siteConfig } from "@/config/site";
import type { ContributionData, ContributionDay } from "@/types";

const REVALIDATE_SECONDS = 60 * 60;
const TIMEOUT_MS = 8000;

function toLevel(count: number, max: number): ContributionDay["level"] {
  if (count <= 0 || max <= 0) return 0;
  return Math.min(4, Math.max(1, Math.ceil((count / max) * 4))) as ContributionDay["level"];
}

function sumCounts(days: ContributionDay[]): number {
  return days.reduce((total, day) => total + day.count, 0);
}

/** Official GitHub GraphQL API. Requires GITHUB_TOKEN (read-only is enough). */
async function fetchFromGraphQL(username: string, token: string): Promise<ContributionData | null> {
  const query = `
    query ($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks { contributionDays { date contributionCount } }
          }
        }
      }
    }`;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login: username } }),
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) return null;

  const json = (await response.json()) as {
    data?: {
      user?: {
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions: number;
            weeks: Array<{ contributionDays: Array<{ date: string; contributionCount: number }> }>;
          };
        };
      };
    };
  };

  const calendar = json.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar || !Array.isArray(calendar.weeks)) return null;

  const raw = calendar.weeks.flatMap((week) => week.contributionDays);
  const max = Math.max(0, ...raw.map((day) => day.contributionCount));
  const days = raw.map((day) => ({
    date: day.date,
    count: day.contributionCount,
    level: toLevel(day.contributionCount, max),
  }));

  return { total: calendar.totalContributions, days };
}

/** Public third-party endpoint used when no token is configured. */
async function fetchFromPublicApi(username: string): Promise<ContributionData | null> {
  const response = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    { next: { revalidate: REVALIDATE_SECONDS }, signal: AbortSignal.timeout(TIMEOUT_MS) },
  );
  if (!response.ok) return null;

  const json = (await response.json()) as {
    contributions?: Array<{ date: string; count: number; level: number }>;
  };
  if (!Array.isArray(json.contributions) || json.contributions.length === 0) return null;

  const days = json.contributions.map((day) => ({
    date: day.date,
    count: day.count,
    level: Math.min(4, Math.max(0, day.level)) as ContributionDay["level"],
  }));

  return { total: sumCounts(days), days };
}

/**
 * Returns contribution data, or null if no source is available.
 * Callers must render a fallback for null (see sections/github-activity.tsx).
 */
export async function getContributions(): Promise<ContributionData | null> {
  const username = siteConfig.githubUsername;
  const token = process.env.GITHUB_TOKEN?.trim();

  try {
    if (token) {
      const official = await fetchFromGraphQL(username, token);
      if (official) return official;
    }
    return await fetchFromPublicApi(username);
  } catch {
    return null;
  }
}
