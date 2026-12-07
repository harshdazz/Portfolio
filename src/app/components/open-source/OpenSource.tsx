import { mergedContributions } from "@/../utils/Data/open-source-data";
import { MoveUpRight } from "lucide-react";
import Link from "next/link";
import ContributionCard from "./ContributionCard";
import OpenSourceStats from "./OpenSourceStats";

/** Home-page teaser: headline numbers plus the latest merged PRs. */
const OpenSource = () => {
  const latestMerged = mergedContributions.slice(0, 6);

  return (
    <section
      id="open-source"
      className="relative z-10 py-16 lg:py-24 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="flex justify-center mb-12 lg:mb-16">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-gradient-to-r from-transparent to-red-600" />
          <span className="bg-[#030014] border border-red-600/30 w-fit text-white p-3 px-8 text-2xl font-bold rounded-full shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            Open Source
          </span>
          <span className="w-24 h-[2px] bg-gradient-to-l from-transparent to-red-600" />
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col items-center gap-12">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tighter">
              Shipping fixes to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">
                tools I use
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-slate-400 text-lg leading-relaxed font-medium mx-auto">
              Bugs I hit, tracked down and fixed upstream — reviewed and merged
              by the maintainers of projects used by thousands of developers.
            </p>
          </div>

          <OpenSourceStats />

          <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestMerged.map((contribution) => (
              <ContributionCard
                key={`${contribution.repo}#${contribution.number}`}
                contribution={contribution}
              />
            ))}
          </div>

          <Link
            href="/open-source"
            className="group relative mt-4 px-10 py-4 rounded-2xl bg-gradient-to-r from-red-600 to-red-900 text-white font-bold uppercase tracking-widest text-sm transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(220,38,38,0.3)] flex items-center gap-2 overflow-hidden"
          >
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative flex items-center gap-2">
              All Contributions <MoveUpRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OpenSource;
