import { hero, prizePool } from "@/lib/content";
import { formatCount, formatRupees } from "@/lib/format";

export default function StatTiles() {
  const tiles = [
    { label: hero.statLabels.prizePool, value: formatRupees(prizePool) },
    { label: hero.statLabels.duration, value: formatCount(hero.durationHours, "", hero.durationSuffix) },
  ];
  return <dl className="mt-12 grid w-full max-w-md grid-cols-2 gap-3">{tiles.map(({ label, value }) => <div key={label} className="flex flex-col-reverse justify-end rounded-md border border-base bg-raised px-3 py-4"><dt className="mt-1 text-xs text-lo">{label}</dt><dd className="font-display text-2xl font-bold tabular-nums">{value}</dd></div>)}</dl>;
}
