import type { ReactNode } from "react";

interface KpiMetricCardProps {
  title: string;
  value: string;
  unit?: string;
  delta?: string;
  source: string;
  icon?: ReactNode;
}

export default function KpiMetricCard({ title, value, unit, delta, source, icon }: KpiMetricCardProps) {
  return (
    <article className="flex h-full flex-col border border-line bg-surface p-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-secondary">{title}</p>
        {icon ? <span className="text-teal" aria-hidden="true">{icon}</span> : null}
      </div>
      <p className="mt-8 font-serif text-4xl leading-none tracking-tight text-ink md:text-5xl">
        {value}
        {unit ? <span className="ml-2 font-sans text-base font-medium text-secondary">{unit}</span> : null}
      </p>
      {delta ? <p className="mt-3 text-sm font-semibold text-teal">{delta}</p> : null}
      <p className="mt-auto pt-8 text-xs leading-5 text-muted">{source}</p>
    </article>
  );
}
