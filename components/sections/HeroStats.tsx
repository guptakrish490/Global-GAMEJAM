import { hero, prizePool } from "@/lib/content";
import { formatCount } from "@/lib/format";

export default function HeroStats() {
  const items = [
    { label: hero.statLabels.prizePool, value: formatCount(prizePool, "₹") },
    { label: hero.statLabels.duration, value: formatCount(hero.durationHours, "", hero.durationSuffix) },
  ];
  return <dl className="grid w-full max-w-md grid-cols-2 gap-3">{items.map(({ label, value }) => <div key={label} data-hero="stat" data-reveal className="flex flex-col-reverse rounded-md border border-base bg-raised px-3 py-4"><dt className="mt-1 text-xs text-lo">{label}</dt><dd className="font-display text-2xl font-bold tabular-nums">{value}</dd></div>)}</dl>;
}
