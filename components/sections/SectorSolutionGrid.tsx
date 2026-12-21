"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { sectors } from "@/lib/data";

const categories = ["All", "Public systems", "Markets", "Research & communications"] as const;
type SectorFilter = typeof categories[number];

export default function SectorSolutionGrid() {
  const [category, setCategory] = useState<SectorFilter>("All");
  const filtered = useMemo(() => category === "All" ? sectors : sectors.filter((sector) => sector.category === category), [category]);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter sectors">
        {categories.map((item) => (
          <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)} className={`min-h-11 border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-indigo ${item === category ? "border-navy bg-navy text-white" : "border-line bg-surface text-secondary hover:border-indigo"}`}>
            {item}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {filtered.map((sector, index) => (
          <article key={sector.slug} className="flex min-h-[330px] flex-col border border-line bg-surface p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">0{index + 1} · {sector.category}</span>
              <ArrowUpRight aria-hidden="true" className="size-4 text-muted" />
            </div>
            <h3 className="mt-5 font-serif text-2xl leading-tight text-ink">{sector.name}</h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div><dt className="font-semibold text-secondary">Core bottleneck</dt><dd className="mt-1 leading-5 text-muted">{sector.bottleneck}</dd></div>
              <div><dt className="font-semibold text-secondary">Data design intervention</dt><dd className="mt-1 leading-5 text-muted">{sector.intervention}</dd></div>
            </dl>
            <div className="mt-auto border-t border-line pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">Measure</p>
              <p className="mt-1 font-semibold text-ink">{sector.outcome}</p>
              <p className="mt-1 text-xs text-muted">{sector.outcomeContext}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-5 text-xs leading-5 text-muted">Measures are tailored to each engagement; examples are not represented as achieved client results.</p>
      <Link href="/work" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo hover:underline">
        See an illustrative delivery pattern <ArrowUpRight aria-hidden="true" className="size-4" />
      </Link>
    </>
  );
}
