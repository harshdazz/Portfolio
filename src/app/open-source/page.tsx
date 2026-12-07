import {
  type Contribution,
  mergedContributions,
  OPEN_SOURCE_GITHUB_SEARCH,
  OPEN_SOURCE_LAST_SYNCED,
  openContributions,
} from "@/../utils/Data/open-source-data";
import ContributionCard from "@/app/components/open-source/ContributionCard";
import OpenSourceStats from "@/app/components/open-source/OpenSourceStats";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Source Contributions | Harsh Dubey",
  description:
    "Pull requests by Harsh Dubey to open-source projects such as GitHub Spec Kit, assistant-ui, PR-Agent, DeepTutor and Open Notebook — merged and in review.",
  alternates: { canonical: "/open-source" },
};

const ContributionGroup = ({
  title,
  items,
}: {
  title: string;
  items: Contribution[];
}) => (
  <section className="w-full" aria-labelledby={`${title}-heading`}>
    <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
      <h2
        id={`${title}-heading`}
        className="text-2xl font-bold text-white lg:text-3xl"
      >
        {title}
      </h2>
      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-0.5 font-mono text-sm text-slate-400">
        {items.length}
      </span>
    </div>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((contribution) => (
        <ContributionCard
          key={`${contribution.repo}#${contribution.number}`}
          contribution={contribution}
        />
      ))}
    </div>
  </section>
);

const OpenSourcePage = () => {
  const syncedOn = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(OPEN_SOURCE_LAST_SYNCED));

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10 mx-auto flex flex-col items-center gap-16 px-4 py-24 sm:px-8">
        <header className="flex max-w-3xl flex-col gap-6 text-center">
          <p className="text-red-500 text-sm font-bold uppercase tracking-[0.4em]">
            Open Source
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter">
            Upstream{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">
              Contributions
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-medium">
            Pull requests to the projects I use — each one a real bug I ran
            into, reproduced, and fixed with tests. Merged and in flight.
          </p>
        </header>

        <OpenSourceStats />

        <ContributionGroup title="Merged" items={mergedContributions} />
        <ContributionGroup title="In review" items={openContributions} />

        <p className="text-center text-sm text-slate-500">
          Last synced {syncedOn}.{" "}
          <a
            href={OPEN_SOURCE_GITHUB_SEARCH}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 underline decoration-red-600/60 underline-offset-4 hover:text-white"
          >
            See everything on GitHub
          </a>
        </p>
      </div>
    </div>
  );
};

export default OpenSourcePage;
