"use client";

import { useMemo, useState } from "react";
import { Download, FileText } from "lucide-react";
import { policyBriefs } from "@/lib/data";
import PublicationFilterBar, { type PublicationFilters } from "@/components/ui/PublicationFilterBar";
import PolicyBriefCard from "@/components/ui/PolicyBriefCard";

const initialFilters: PublicationFilters = { search: "", sector: "", geography: "", pillar: "" };

function downloadUrl(briefSlug: string) {
  const brief = policyBriefs.find((item) => item.slug === briefSlug);
  if (!brief) return "#";
  const summary = [
    brief.title,
    "",
    brief.summary,
    "",
    `Sector: ${brief.sector}`,
    `Geography: ${brief.geography}`,
    `Practice: ${brief.pillar}`,
    `Published: ${brief.date}`,
    "",
    "Prepared by Kshetra Consulting. For discussion; not legal or financial advice.",
  ].join("\n");
  return `data:text/plain;charset=utf-8,${encodeURIComponent(summary)}`;
}

export default function InsightsCatalogue() {
  const [filters, setFilters] = useState(initialFilters);
  const sectors = Array.from(new Set(policyBriefs.map((item) => item.sector)));
  const geographies = Array.from(new Set(policyBriefs.map((item) => item.geography)));
  const pillars = Array.from(new Set(policyBriefs.map((item) => item.pillar)));
  const filtered = useMemo(() => policyBriefs.filter((item) => {
    const query = filters.search.trim().toLowerCase();
    const matchesText = !query || `${item.title} ${item.summary} ${item.tag}`.toLowerCase().includes(query);
    return matchesText
      && (!filters.sector || item.sector === filters.sector)
      && (!filters.geography || item.geography === filters.geography)
      && (!filters.pillar || item.pillar === filters.pillar);
  }), [filters]);

  return (
    <>
      <PublicationFilterBar filters={filters} onChange={setFilters} sectors={sectors} geographies={geographies} pillars={pillars} />
      <p className="mt-4 text-sm text-muted" aria-live="polite">{filtered.length} {filtered.length === 1 ? "brief" : "briefs"}</p>
      {filtered.length ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((brief) => (
            <div className="flex flex-col" key={brief.slug}>
              <div id={brief.slug} className="h-full"><PolicyBriefCard brief={brief} /></div>
              <a
                href={downloadUrl(brief.slug)}
                download={`${brief.slug}-executive-summary.txt`}
                className="inline-flex min-h-12 items-center gap-2 border border-t-0 border-line bg-mist px-6 text-sm font-semibold text-indigo hover:bg-white focus-visible:outline-2 focus-visible:outline-indigo"
              >
                <Download aria-hidden="true" className="size-4" /> Download executive summary
              </a>
            </div>
          ))}
        </div>
      ) : <p className="mt-8 border border-dashed border-line bg-surface p-8 text-secondary">No briefs match those filters. Adjust the search or clear a filter.</p>}
      <div className="mt-12 border-t border-line pt-8">
        <div className="flex items-start gap-4">
          <FileText aria-hidden="true" className="mt-1 size-5 text-teal" />
          <div><h2 className="font-serif text-2xl text-ink">Editorial notes</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-secondary">Briefs are written to support institutional decisions with clear assumptions and practical next steps. Any illustrative examples are identified as such; they do not represent client results.</p></div>
        </div>
      </div>
    </>
  );
}
