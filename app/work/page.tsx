import type { Metadata } from "next";
import WorkCatalogue from "@/components/sections/WorkCatalogue";

export const metadata: Metadata = {
  title: "Work & case studies",
  description: "Explore Kshetra's approach to data design through transparent, illustrative case studies and outcome measures.",
};

export default function WorkPage() {
  return (
    <div className="bg-paper">
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Selected work · delivery patterns</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight text-ink md:text-6xl">Make the route from operational friction to evidence visible.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-secondary">These case formats show how a service problem can be translated into shared conventions, a connected architecture and accountable measures. Illustrative scenarios are clearly labelled.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16" aria-label="Filterable case studies">
        <WorkCatalogue />
      </section>
    </div>
  );
}
