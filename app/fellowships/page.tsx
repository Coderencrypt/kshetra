import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Fellowships",
  description: "Mentored learning pathways across public policy, governance, health and institutional design.",
};

const fellowships = [
  ["Bharat Darshan · Lokniti", "Field and community insight"],
  ["Pt. Deen Dayal Upadhyay", "Rural economy, industry and innovation"],
  ["Nanaji Deshmukh", "Rural transformation and organisations"],
  ["Atal Good Governance", "Public policy and service delivery"],
  ["B. C. Roy Health Leadership", "Public health and patient systems"],
  ["V. R. Krishna Iyer Constitution", "Law, rights and institutions"],
];

export default function FellowshipsPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Learning · research · service</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight text-ink md:text-6xl">Learn by working on institutional problems.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-secondary">Mentored pathways across consulting, data, governance, public policy and design connect study to field context and service delivery.</p>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {fellowships.map(([title, focus]) => <article key={title} className="border border-line bg-white p-6"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">Fellowship pathway</p><h2 className="mt-5 font-serif text-2xl text-ink">{title}</h2><p className="mt-3 text-sm leading-6 text-secondary">{focus}</p></article>)}
        </div>
        <a href="https://www.kshetra.org/fellowships" target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-2 bg-indigo px-5 text-sm font-semibold text-white hover:bg-navy">Fellowship information <ArrowUpRight aria-hidden="true" className="size-4" /></a>
        <p className="mt-4 text-xs text-muted">Programme availability, eligibility and application details should be confirmed with Kshetra directly.</p>
      </section>
    </div>
  );
}
