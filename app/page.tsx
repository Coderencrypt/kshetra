import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Clock3, ShieldCheck } from "lucide-react";
import ArchitectureDiagram from "@/components/sections/ArchitectureDiagram";
import ContactForm from "@/components/sections/ContactForm";
import SectorSolutionGrid from "@/components/sections/SectorSolutionGrid";
import ValueFlow from "@/components/sections/ValueFlow";
import InteractiveAccordion from "@/components/ui/InteractiveAccordion";
import KpiMetricCard from "@/components/ui/KpiMetricCard";
import PolicyBriefCard from "@/components/ui/PolicyBriefCard";
import StakeholderMatrix from "@/components/ui/StakeholderMatrix";
import { auditDeliverables, engagements, llmServices, policyBriefs, spatialMethods, wiredPillars } from "@/lib/data";

const practices = [
  { title: "Institutional strategy", description: "Define the decision, service outcome and operating baseline before specifying a platform." },
  { title: "Data & product engineering", description: "Connect APIs, event streams and tools to make reliable information useful at the point of work." },
  { title: "Governance & assurance", description: "Set stewardship, consent, access and audit mechanisms into the operating model." },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
              <span className="h-px w-8 bg-teal" /> Data design · institutional advisory
            </p>
            <h1 className="max-w-4xl font-serif text-5xl leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Wire your data to the decisions that move institutions forward.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-secondary">
              Kshetra connects strategy, systems and governance into one working data backbone—so teams can improve services, act on evidence and account for every decision.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" className="inline-flex min-h-12 items-center gap-3 bg-indigo px-6 text-sm font-semibold text-white hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre">
                Request a Data Value Blueprint <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a href="#architecture" className="inline-flex min-h-12 items-center gap-2 border border-line px-5 text-sm font-semibold text-ink hover:border-indigo">
                Explore architecture <ArrowDownRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
          <aside className="border-l-2 border-ochre pl-6 md:ml-8 lg:mb-2">
            <p className="font-serif text-2xl leading-snug text-ink">An integrated backbone is not an IT diagram. It is the operating agreement between the people, data and decisions that deliver value.</p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-muted">A practical mandate for connected institutions</p>
          </aside>
        </div>
      </section>

      <section aria-labelledby="thesis-title" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">From fragmented records to measurable outcomes</p><h2 id="thesis-title" className="mt-4 max-w-lg font-serif text-4xl leading-tight text-ink">The value is in the connection.</h2></div>
            <p className="max-w-2xl leading-7 text-secondary">Standardised conventions make separate systems comparable. A governed backbone makes them useful across a service journey. The result is a clearer route to lower cost-to-serve, faster turnaround, leakage prevention and audit readiness—measured against a baseline, not promised in advance.</p>
          </div>
          <div className="mt-10"><ValueFlow /></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <KpiMetricCard title="Cost to serve" value="Measure" delta="Identify avoidable effort" source="Compare unit cost before and after a defined workflow change." />
            <KpiMetricCard title="Service turnaround" value="Track" delta="Follow each case stage" source="Use timestamped events and agreed service-level definitions." />
            <KpiMetricCard title="Leakage & exceptions" value="Review" delta="Prioritise human checks" source="Reconcile records with transparent rules and documented outcomes." />
            <KpiMetricCard title="Audit readiness" value="Trace" delta="Evidence by design" source="Capture ownership, lineage, access and material changes." />
          </div>
        </div>
      </section>

      <section id="architecture" aria-labelledby="architecture-heading" className="bg-mist">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">One shared backbone · five connected capabilities</p><h2 id="architecture-heading" className="mt-4 font-serif text-4xl leading-tight text-ink">A wired network, designed around the work.</h2></div>
            <p className="max-w-2xl leading-7 text-secondary">Systems connect through APIs, shared schemas and event pipelines. Governance travels with each connection; each pillar turns the same trusted foundation into a different institutional service.</p>
          </div>
          <div className="mt-10"><ArchitectureDiagram /></div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {wiredPillars.map((pillar) => <div key={pillar.slug} className="border-t-2 border-teal pt-4"><p className="font-semibold text-ink">{pillar.shortName}</p><p className="mt-2 text-xs leading-5 text-secondary">{pillar.value}</p></div>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="llm-heading" className="bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Applied AI · bounded services</p><h2 id="llm-heading" className="mt-4 font-serif text-4xl leading-tight text-ink">LLMs do defined work, inside defined boundaries.</h2><p className="mt-5 leading-7 text-secondary">A language model becomes a service provider only when its sources, permissions, service level and human escalation path are designed with it.</p></div>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {llmServices.map((service, index) => (
              <article key={service.title} className="border border-line bg-surface p-6 md:p-8">
                <div className="flex items-start gap-4"><span className="grid size-10 shrink-0 place-items-center border border-line font-serif text-lg text-indigo">0{index + 1}</span><div><h3 className="font-serif text-2xl text-ink">{service.title}</h3><div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Inputs</p><p className="mt-2 text-sm leading-6 text-secondary">{service.input}</p></div>
                  <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Governed engine</p><p className="mt-2 text-sm leading-6 text-secondary">{service.engine}</p></div>
                  <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Service output</p><p className="mt-2 text-sm leading-6 text-secondary">{service.output}</p></div>
                  <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-ochre">Human & audit guardrail</p><p className="mt-2 text-sm leading-6 text-secondary">{service.guardrail}</p></div>
                </div></div></div>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Stakeholder operating view</p>
            <StakeholderMatrix />
          </div>
        </div>
      </section>

      <section aria-labelledby="conventions-heading" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Data conventions & mathematical modelling</p><h2 id="conventions-heading" className="mt-4 font-serif text-4xl leading-tight text-ink">Make the data comparable before making it predictive.</h2><p className="mt-5 leading-7 text-secondary">Consistent identifiers and place references are a prerequisite for useful models. The conventions below make the analytical assumptions inspectable and repeatable.</p></div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="border border-line bg-paper p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo">01 · Standardise the source</p>
              <div className="mt-6 divide-y divide-line">
                {[
                  ["Primary keys", "Stable record IDs, documented joins and duplicate rules"],
                  ["Temporal data", "ISO timestamps, time zones and explicit event definitions"],
                  ["Metadata & terms", "Named stewards, versioned schemas and controlled vocabularies"],
                  ["Geographic hierarchy", "WGS84 + maintained District → Block → Ward/Village crosswalks"],
                ].map(([label, detail]) => <div key={label} className="grid gap-2 py-4 sm:grid-cols-[150px_1fr]"><p className="text-sm font-semibold text-ink">{label}</p><p className="text-sm leading-6 text-secondary">{detail}</p></div>)}
              </div>
            </div>
            <div className="border border-line bg-navy p-6 text-white md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-200">02 · Model the question</p>
              <div className="mt-6 space-y-5">
                {spatialMethods.map((method, index) => <article key={method.title} className="border-b border-slate-700 pb-5 last:border-0"><div className="flex gap-4"><span className="text-sm font-semibold text-teal-200">0{index + 1}</span><div><h3 className="font-serif text-xl">{method.title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{method.description}</p></div></div></article>)}
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-300">Predictive forecasting and cohort models follow the same discipline: define the population, baseline, uncertainty and decision owner first.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="sectors" aria-labelledby="sectors-heading" className="bg-mist">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Sector solutions</p><h2 id="sectors-heading" className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-ink">Start with the bottleneck. Design the connection around it.</h2></div>
            <p className="max-w-md text-sm leading-6 text-secondary">Each engagement establishes an outcome baseline with the client. The measures shown here are examples—not claims of achieved results.</p>
          </div>
          <SectorSolutionGrid />
        </div>
      </section>

      <section aria-labelledby="engagement-heading" className="bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Engagement models</p><h2 id="engagement-heading" className="mt-4 font-serif text-4xl leading-tight text-ink">Move from a clear diagnosis to a governed service.</h2></div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {engagements.map((engagement, index) => (
              <article key={engagement.number} className={`flex flex-col border p-6 md:p-8 ${index === 1 ? "border-indigo bg-white" : "border-line bg-surface"}`}>
                <div className="flex items-center justify-between"><span className="font-serif text-4xl text-indigo">{engagement.number}</span><span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-secondary"><Clock3 aria-hidden="true" className="size-4" />{engagement.duration}</span></div>
                <h3 className="mt-8 font-serif text-2xl text-ink">{engagement.title}</h3>
                <p className="mt-3 text-sm leading-6 text-secondary">{engagement.summary}</p>
                <ul className="mt-6 space-y-3 border-t border-line pt-5">
                  {engagement.deliverables.map((item) => <li key={item} className="flex gap-3 text-sm text-secondary"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-teal" />{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/practices/business-consulting" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo hover:underline">Explore practice methodology <ArrowRight aria-hidden="true" className="size-4" /></Link>
            <span className="text-line">|</span>
            <Link href="/work" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo hover:underline">Review an illustrative case <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="trust-heading" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ochre">Governance · trust · compliance</p>
            <h2 id="trust-heading" className="mt-4 font-serif text-4xl leading-tight text-ink">Trust is an operating design choice.</h2>
            <p className="mt-5 leading-7 text-secondary">Privacy, consent, sovereignty and auditability are addressed at the point where data is collected, connected and used—not added as a final checklist.</p>
            <a href="https://www.meity.gov.in/data-protection-framework" target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo hover:underline">
              India’s data protection framework <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
          <div>
            <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Security", "Least privilege"],
                ["Privacy", "Purpose limitation"],
                ["Consent", "Evidence & scope"],
                ["Sovereignty", "Data residency choices"],
              ].map(([title, detail]) => <div className="border border-line p-4" key={title}><ShieldCheck aria-hidden="true" className="size-5 text-teal" /><p className="mt-4 text-sm font-semibold text-ink">{title}</p><p className="mt-1 text-xs leading-5 text-muted">{detail}</p></div>)}
            </div>
            <InteractiveAccordion items={auditDeliverables} label="Governance and audit controls" />
            <p className="mt-4 text-xs leading-5 text-muted">The Digital Personal Data Protection Act, 2023 and applicable rules require context-specific legal assessment. This overview is not legal advice.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="insights-heading" className="bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Field notes & perspectives</p><h2 id="insights-heading" className="mt-4 font-serif text-4xl text-ink">Useful thinking for the work ahead.</h2></div>
            <Link href="/insights" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo hover:underline">All insights <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {policyBriefs.slice(0, 4).map((brief) => <PolicyBriefCard key={brief.slug} brief={brief} />)}
          </div>
        </div>
      </section>

      <div className="bg-paper px-6 pb-16 md:px-10 md:pb-20"><div className="mx-auto max-w-7xl"><ContactForm /></div></div>
    </>
  );
}
