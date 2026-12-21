"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies, policyBriefs } from "@/lib/data";
import PublicationFilterBar, { type PublicationFilters } from "@/components/ui/PublicationFilterBar";
import KpiMetricCard from "@/components/ui/KpiMetricCard";

interface WorkRecord {
  slug: string;
  kind: "Case study" | "Policy brief";
  label: string;
  title: string;
  summary: string;
  sector: string;
  geography: string;
  outcomeMetric: string;
  readingTime: string;
  href: string;
  metrics?: Array<{ label: string; value: string; context: string }>;
}

const workRecords: WorkRecord[] = [
  ...caseStudies.map((item) => ({
    slug: item.slug,
    kind: "Case study" as const,
    label: item.label,
    title: item.title,
    summary: item.summary,
    sector: item.sector,
    geography: item.geography,
    outcomeMetric: item.outcomeMetric,
    readingTime: item.readingTime,
    href: `/work/${item.slug}`,
    metrics: item.metrics,
  })),
  ...policyBriefs.map((item) => ({
    slug: item.slug,
    kind: "Policy brief" as const,
    label: item.tag,
    title: item.title,
    summary: item.summary,
    sector: item.sector,
    geography: item.geography,
    outcomeMetric: item.outcomeMetric,
    readingTime: item.readingTime,
    href: `/insights#${item.slug}`,
  })),
];

const initialFilters: PublicationFilters = { search: "", sector: "", geography: "", pillar: "" };

export default function WorkCatalogue() {
  const [filters, setFilters] = useState(initialFilters);
  const sectors = Array.from(new Set(workRecords.map((item) => item.sector)));
  const geographies = Array.from(new Set(workRecords.map((item) => item.geography)));
  const outcomes = Array.from(new Set(workRecords.map((item) => item.outcomeMetric)));
  const filtered = useMemo(() => workRecords.filter((item) => {
    const query = filters.search.trim().toLowerCase();
    const matchesText = !query || `${item.title} ${item.summary} ${item.sector}`.toLowerCase().includes(query);
    return matchesText
      && (!filters.sector || item.sector === filters.sector)
      && (!filters.geography || item.geography === filters.geography)
      && (!filters.pillar || item.outcomeMetric === filters.pillar);
  }), [filters]);

  return (
    <>
      <PublicationFilterBar
        filters={filters}
        onChange={setFilters}
        sectors={sectors}
        geographies={geographies}
        pillars={outcomes}
        thirdFilterLabel="outcome metric"
      />
      <p className="mt-4 text-sm text-muted" aria-live="polite">{filtered.length} {filtered.length === 1 ? "item" : "items"}</p>
      {filtered.length ? (
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {filtered.map((item) => (
            <article key={`${item.kind}-${item.slug}`} className="flex flex-col border border-line bg-surface p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-teal">
                <span>{item.kind}</span><span aria-hidden="true">·</span><span>{item.label}</span><span aria-hidden="true">·</span><span>{item.sector}</span>
              </div>
              <h2 className="mt-5 max-w-2xl font-serif text-3xl leading-tight text-ink">{item.title}</h2>
              <p className="mt-4 max-w-2xl leading-7 text-secondary">{item.summary}</p>
              {item.metrics ? (
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {item.metrics.map((metric) => <KpiMetricCard key={metric.label} title={metric.label} value={metric.value} source={metric.context} />)}
                </div>
              ) : (
                <div className="mt-7 border-l-2 border-teal bg-mist p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">Outcome lens</p>
                  <p className="mt-2 text-sm font-medium text-ink">{item.outcomeMetric}</p>
                </div>
              )}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                <p className="text-xs text-muted">{item.geography} · {item.readingTime}</p>
                <Link href={item.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo hover:underline">
                  Read {item.kind.toLowerCase()} <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : <p className="mt-8 border border-dashed border-line bg-surface p-8 text-secondary">No work matches those filters. Clear a filter to broaden the view.</p>}
      <p className="mt-6 text-xs leading-5 text-muted">Examples marked illustrative are proposed delivery patterns, not completed client engagements or measured outcomes.</p>
    </>
  );
}
