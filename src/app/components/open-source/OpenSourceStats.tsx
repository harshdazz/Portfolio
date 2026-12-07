import { formatStars, openSourceStats } from "@/../utils/Data/open-source-data";

const OpenSourceStats = () => {
  const stats = [
    { value: openSourceStats.merged, label: "PRs merged" },
    { value: openSourceStats.repos, label: "Projects contributed to" },
    {
      value: `${formatStars(openSourceStats.combinedStars)}+`,
      label: "Combined GitHub stars",
    },
    { value: openSourceStats.inReview, label: "In review now" },
  ];

  return (
    <dl className="grid w-full grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-6 text-center"
        >
          <dt className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            {stat.label}
          </dt>
          <dd className="mt-2 text-3xl font-black tracking-tight text-white lg:text-4xl">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default OpenSourceStats;
