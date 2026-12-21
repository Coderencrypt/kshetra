import { ArrowRight, Check, CircleDot, GitBranch, Layers3 } from "lucide-react";

const stages = [
  { title: "Siloed data", detail: "Teams hold separate records, definitions and service events.", icon: CircleDot },
  { title: "Shared conventions", detail: "Common IDs, time, metadata and geographic references.", icon: Check },
  { title: "Integrated backbone", detail: "APIs, schema mapping and event pipelines with ownership.", icon: GitBranch },
  { title: "Business & policy value", detail: "Faster service, lower avoidable cost and reviewable decisions.", icon: Layers3 },
];

export default function ValueFlow() {
  return (
    <div className="grid gap-px border border-line bg-line md:grid-cols-4">
      {stages.map(({ title, detail, icon: Icon }, index) => (
        <article className="relative min-h-52 bg-surface p-6" key={title}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-[0.15em] text-muted">0{index + 1}</span>
            <Icon aria-hidden="true" className={`size-5 ${index === 3 ? "text-teal" : "text-indigo"}`} />
          </div>
          <h3 className="mt-8 font-serif text-2xl text-ink">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-secondary">{detail}</p>
          {index < stages.length - 1 ? <ArrowRight aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden size-6 -translate-y-1/2 bg-paper p-1 text-teal md:block" /> : null}
        </article>
      ))}
    </div>
  );
}
