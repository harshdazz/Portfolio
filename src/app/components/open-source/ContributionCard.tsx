import {
  type Contribution,
  contributionUrl,
  formatStars,
} from "@/../utils/Data/open-source-data";
import { GitMerge, GitPullRequestArrow, Star } from "lucide-react";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const LANGUAGE_DOT: Record<Contribution["language"], string> = {
  TypeScript: "bg-sky-400",
  Python: "bg-amber-400",
};

const ContributionCard = ({ contribution }: { contribution: Contribution }) => {
  const isMerged = contribution.status === "merged";
  const [owner, name] = contribution.repo.split("/");

  return (
    <a
      href={contributionUrl(contribution)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${contribution.repo} pull request #${contribution.number}: ${contribution.title} (${isMerged ? "merged" : "in review"})`}
      className="group relative flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-red-600/40 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
    >
      <header className="flex items-start justify-between gap-3">
        <p className="min-w-0 font-mono text-sm leading-snug text-slate-300">
          <span className="text-slate-500">{owner}/</span>
          <span className="font-semibold text-white">{name}</span>{" "}
          <span className="text-slate-500">#{contribution.number}</span>
        </p>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
            isMerged
              ? "border-violet-500/40 bg-violet-500/15 text-violet-300"
              : "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
          }`}
        >
          {isMerged ? (
            <GitMerge className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <GitPullRequestArrow className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {isMerged ? "Merged" : "In review"}
        </span>
      </header>

      <h3 className="text-base font-semibold leading-relaxed text-slate-100 transition-colors group-hover:text-white lg:text-lg">
        {contribution.title}
      </h3>

      <footer className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-slate-400">
        <span className="inline-flex items-center gap-1 text-amber-400">
          <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          {formatStars(contribution.stars)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`h-2 w-2 rounded-full ${LANGUAGE_DOT[contribution.language]}`}
            aria-hidden="true"
          />
          {contribution.language}
        </span>
        <time dateTime={contribution.date}>
          {isMerged ? "Merged" : "Opened"}{" "}
          {dateFormat.format(new Date(contribution.date))}
        </time>
      </footer>
    </a>
  );
};

export default ContributionCard;
