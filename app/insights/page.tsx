import type { Metadata } from "next";
import InsightsCatalogue from "@/components/sections/InsightsCatalogue";

export const metadata: Metadata = {
  title: "Insights & policy briefs",
  description: "Action-oriented briefs on data design, institutional governance, spatial models and responsible AI services.",
};

export default function InsightsPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Insights · briefs · field notes</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight text-ink md:text-6xl">Clear thinking for connected institutions.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-secondary">Practical perspectives on shared data conventions, accountable services and the operating choices behind responsible technology.</p>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16" aria-label="Search and filter insights">
        <InsightsCatalogue />
      </section>
    </div>
  );
}
