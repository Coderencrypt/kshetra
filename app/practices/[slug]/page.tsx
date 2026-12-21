import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { practices } from "@/lib/data";

interface PracticePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return practices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PracticePageProps): Promise<Metadata> {
  const { slug } = await params;
  const practice = practices.find((item) => item.slug === slug);
  return practice ? { title: practice.title, description: practice.introduction } : { title: "Practice not found" };
}

export default async function PracticeDetailPage({ params }: PracticePageProps) {
  const { slug } = await params;
  const practice = practices.find((item) => item.slug === slug);
  if (!practice) notFound();

  return (
    <div className="bg-paper">
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">{practice.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight text-ink md:text-6xl">{practice.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-secondary">{practice.introduction}</p>
          <a href="/#contact" className="mt-8 inline-flex min-h-12 items-center gap-3 bg-indigo px-6 text-sm font-semibold text-white hover:bg-navy">Discuss this practice <ArrowRight aria-hidden="true" className="size-4" /></a>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:px-10 md:py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <section aria-labelledby="method-heading">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Methodology</p>
          <h2 id="method-heading" className="mt-3 font-serif text-3xl text-ink">A disciplined path to execution.</h2>
          <ol className="mt-7 space-y-0 border-y border-line">
            {practice.method.map((step, index) => <li key={step} className="flex gap-4 border-b border-line py-5 last:border-0"><span className="font-serif text-2xl text-indigo">0{index + 1}</span><p className="pt-1 leading-7 text-secondary">{step}</p></li>)}
          </ol>
          <p className="mt-8 border-l-2 border-ochre pl-4 text-sm leading-6 text-secondary">Each engagement is scoped to the institution’s mandate, available evidence and accountable decision owners.</p>
        </section>
        <section aria-labelledby="deliverables-heading">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">What the team receives</p>
          <h2 id="deliverables-heading" className="mt-3 font-serif text-3xl text-ink">Deliverables designed to be used.</h2>
          <div className="mt-7 space-y-4">
            {practice.deliverables.map((item) => <article key={item.title} className="border border-line bg-white p-6"><div className="flex gap-3"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal" /><div><h3 className="font-semibold text-ink">{item.title}</h3><p className="mt-2 text-sm leading-6 text-secondary">{item.description}</p></div></div></article>)}
          </div>
        </section>
        <section className="border border-line bg-navy p-6 text-white md:p-8 lg:col-span-2" aria-labelledby="model-heading">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-200">Engagement model</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
            <div><h2 id="model-heading" className="font-serif text-3xl">{practice.engagement}</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">A defined scope, accountable counterpart and review cadence are agreed before delivery begins.</p></div>
            <Link href="/#contact" className="inline-flex min-h-11 items-center gap-2 bg-white px-5 text-sm font-semibold text-navy hover:bg-paper">Request a blueprint <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </section>
      </div>
    </div>
  );
}
