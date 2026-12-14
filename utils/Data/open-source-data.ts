/**
 * Pull requests to other people's open-source projects.
 *
 * Sourced from GitHub (author:harshdazz is:pr -user:harshdazz). Closed-unmerged
 * PRs are left out. `stars` is the repo's star count when last synced and
 * `date` is the merge date for merged PRs, the open date otherwise.
 * When an open PR merges, flip its status and update the date.
 */

export type ContributionStatus = "merged" | "open";

export interface Contribution {
  repo: string;
  number: number;
  title: string;
  status: ContributionStatus;
  date: string; // ISO date (YYYY-MM-DD)
  stars: number;
  language: "TypeScript" | "Python";
}

export const OPEN_SOURCE_LAST_SYNCED = "2026-12-14";

export const OPEN_SOURCE_GITHUB_SEARCH =
  "https://github.com/search?q=author%3Aharshdazz+is%3Apr+-user%3Aharshdazz&type=pullrequests";

export const contributions: Contribution[] = [
  // Merged
  {
    repo: "doobidoo/mcp-memory-service",
    number: 2230,
    title:
      "fix(cli): escape what a cp1252 stdout cannot encode instead of exiting 1",
    status: "merged",
    date: "2026-12-13",
    stars: 2207,
    language: "Python",
  },
  {
    repo: "openai/codex-security",
    number: 2822,
    title:
      "fix(windows): identify the failing path during workbench output creation",
    status: "merged",
    date: "2026-12-07",
    stars: 14715,
    language: "TypeScript",
  },
  {
    repo: "github/spec-kit",
    number: 5606,
    title: "fix(git): keep double quotes in commit messages on PowerShell 5.1",
    status: "merged",
    date: "2026-12-01",
    stars: 155470,
    language: "Python",
  },
  {
    repo: "assistant-ui/assistant-ui",
    number: 10833,
    title: "fix(cli): keep a file's line endings when a codemod rewrites it",
    status: "merged",
    date: "2026-11-25",
    stars: 13637,
    language: "TypeScript",
  },
  {
    repo: "The-PR-Agent/pr-agent",
    number: 4930,
    title: "fix(help_docs): use forward slashes in doc source links on Windows",
    status: "merged",
    date: "2026-11-16",
    stars: 17049,
    language: "Python",
  },
  {
    repo: "HKUDS/DeepTutor",
    number: 2510,
    title: "fix(mastery): stop tutoring-memory retries from growing every turn",
    status: "merged",
    date: "2026-11-15",
    stars: 67300,
    language: "Python",
  },
  {
    repo: "lfnovo/open-notebook",
    number: 1491,
    title: "fix(providers): Azure credentials from the UI work for model calls",
    status: "merged",
    date: "2026-11-13",
    stars: 42848,
    language: "TypeScript",
  },
  {
    repo: "lfnovo/open-notebook",
    number: 1490,
    title: "fix(chat): keep the typed message on failed send and in a new chat",
    status: "merged",
    date: "2026-11-13",
    stars: 42848,
    language: "TypeScript",
  },
  {
    repo: "lfnovo/open-notebook",
    number: 1481,
    title: "fix(sources): stop offering archive files in the upload picker",
    status: "merged",
    date: "2026-11-13",
    stars: 42848,
    language: "TypeScript",
  },
  {
    repo: "AgriciDaniel/claude-seo",
    number: 383,
    title:
      "fix(runtime): retry venv swaps denied while Windows releases handles",
    status: "merged",
    date: "2026-11-10",
    stars: 35746,
    language: "Python",
  },
  {
    repo: "HKUDS/DeepTutor",
    number: 2187,
    title:
      "fix(llm): leave temperature out for gpt-5 and o-series agentic calls",
    status: "merged",
    date: "2026-10-31",
    stars: 67300,
    language: "Python",
  },

  // In review
  {
    repo: "huggingface/huggingface.js",
    number: 2958,
    title: "fix(jinja): treat none in a list or dict as a membership test",
    status: "open",
    date: "2026-11-27",
    stars: 2640,
    language: "TypeScript",
  },
  {
    repo: "docling-project/docling-core",
    number: 1038,
    title: "fix(types): read local images referenced by a Windows path",
    status: "open",
    date: "2026-11-14",
    stars: 308,
    language: "Python",
  },
  {
    repo: "langchain-ai/langchainjs",
    number: 11882,
    title: "fix(core): stop nesting lc_kwargs in outputVersion v1 messages",
    status: "open",
    date: "2026-10-07",
    stars: 18396,
    language: "TypeScript",
  },
];

export const contributionUrl = (c: Contribution) =>
  `https://github.com/${c.repo}/pull/${c.number}`;

const byDateDesc = (a: Contribution, b: Contribution) =>
  b.date.localeCompare(a.date);

export const mergedContributions = contributions
  .filter((c) => c.status === "merged")
  .sort(byDateDesc);

export const openContributions = contributions
  .filter((c) => c.status === "open")
  .sort(byDateDesc);

/** Headline numbers. Stars are counted once per repo, merged repos only. */
export const openSourceStats = (() => {
  const mergedRepos = new Map(
    mergedContributions.map((c) => [c.repo, c.stars]),
  );
  const orgs = new Set(contributions.map((c) => c.repo.split("/")[0]));
  return {
    merged: mergedContributions.length,
    inReview: openContributions.length,
    repos: mergedRepos.size,
    orgs: orgs.size,
    combinedStars: [...mergedRepos.values()].reduce((sum, s) => sum + s, 0),
  };
})();

export const formatStars = (stars: number) =>
  stars >= 1000
    ? `${(stars / 1000).toFixed(stars >= 100_000 ? 0 : 1).replace(/\.0$/, "")}k`
    : String(stars);
