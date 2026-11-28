import { ContributionCalendar } from "@/components/github/contribution-calendar";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { getContributions } from "@/lib/github";

export async function GitHubActivity() {
  const data = await getContributions();

  return (
    <Section
      id="github"
      eyebrow="GitHub Activity"
      title="Contribution calendar"
      description="My public GitHub activity over the last year."
    >
      {data ? (
        <ContributionCalendar data={data} />
      ) : (
        // Fallback when the external data source is unavailable.
        <div className="rounded-box border border-dashed border-base-300 p-8 text-center">
          <p className="text-base-content/80">
            The contribution calendar can&apos;t be loaded right now.
          </p>
        </div>
      )}

      <a
        href={siteConfig.githubProfileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline btn-sm mt-6"
      >
        View @{siteConfig.githubUsername} on GitHub
        <ArrowUpRightIcon className="size-4" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Section>
  );
}
