import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { caseStudies } from "@/lib/data";
import KpiMetricCard from "@/components/ui/KpiMetricCard";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return { title: "Case study not found" };
  return { title: study.title, description: study.summary };
}

export default async function CaseStudyPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  return (
    <article className="bg-paper">
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
          <Link href="/work" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo hover:underline"><ArrowLeft aria-hidden="true" className="size-4" /> All work</Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
            <span>{study.label}</span><span aria-hidden="true">·</span><span>{study.sector}</span>
          </div>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.05] text-ink md:text-6xl">{study.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-secondary">{study.summary}</p>
          <p className="mt-6 text-xs font-medium text-muted">{study.geography} · {study.readingTime}</p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        {study.illustrative ? <p className="mb-8 border-l-4 border-ochre bg-[#FFF7E8] p-4 text-sm leading-6 text-ochre"><strong>Illustrative scenario:</strong> This page describes a proposed delivery pattern. It is not a completed engagement and contains no claimed client results.</p> : null}
        <section aria-label="Outcome measures" className="grid gap-4 md:grid-cols-3">
          {study.metrics.map((metric) => <KpiMetricCard key={metric.label} title={metric.label} value={metric.value} source={metric.context} />)}
        </section>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <section aria-labelledby="problem-heading">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">01 · The institutional problem</p>
              <h2 id="problem-heading" className="mt-3 font-serif text-3xl text-ink">Make the case journey visible.</h2>
              <p className="mt-5 max-w-3xl text-base leading-7 text-secondary">{study.challenge}</p>
            </section>

            <section aria-labelledby="architecture-heading" className="mt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">02 · From data to service architecture</p>
              <h2 id="architecture-heading" className="mt-3 font-serif text-3xl text-ink">Build a reviewable path from source to action.</h2>
              <ol className="mt-6 space-y-4">
                {study.architecture.map((step, index) => <li key={step} className="flex gap-4 border-t border-line py-4"><span className="font-serif text-xl text-indigo">0{index + 1}</span><p className="max-w-3xl leading-7 text-secondary">{step}</p></li>)}
              </ol>
            </section>

            <section aria-labelledby="governance-heading" className="mt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ochre">03 · Governance by design</p>
              <h2 id="governance-heading" className="mt-3 font-serif text-3xl text-ink">Keep the process accountable.</h2>
              <ul className="mt-6 space-y-4">
                {study.governance.map((item) => <li key={item} className="flex gap-3 leading-7 text-secondary"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal" />{item}</li>)}
              </ul>
              <div className="mt-8 border border-line bg-white p-5">
                <div className="flex gap-3"><ShieldCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-teal" /><p className="text-sm leading-6 text-secondary">{study.source}</p></div>
                <a className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo hover:underline" href="https://www.meity.gov.in/data-protection-framework" target="_blank" rel="noreferrer">Data protection framework <ArrowUpRight aria-hidden="true" className="size-4" /></a>
              </div>
            </section>
          </div>

          <aside className="h-fit border border-line bg-white p-6 lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">What to measure</p>
            <p className="mt-3 font-serif text-2xl text-ink">{study.outcomeMetric}</p>
            <p className="mt-3 text-sm leading-6 text-secondary">Agree a baseline, definition and owner before rollout. Report process measures alongside service outcomes so changes can be interpreted responsibly.</p>
            <a href="/#contact" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo hover:underline">Scope a similar blueprint <ArrowUpRight aria-hidden="true" className="size-4" /></a>
          </aside>
        </div>
      </div>
    </article>
  );
}
