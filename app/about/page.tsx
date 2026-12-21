import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Landmark, Scale, UsersRound } from "lucide-react";
import ProfileCard from "@/components/ui/ProfileCard";
import { leadershipProfile } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Kshetra",
  description: "Kshetra's institutional mandate, governance ethos, leadership and ecosystem.",
};

const principles = [
  { title: "Mandate before mechanism", text: "Start from an institution's purpose and service obligations; select technology only when it advances that mandate.", icon: Compass },
  { title: "Accountability by design", text: "Make decision rights, stewardship and escalation paths explicit across the people and systems involved.", icon: Landmark },
  { title: "Evidence with context", text: "Preserve definitions, sources, uncertainty and limitations so evidence can be scrutinised, not just displayed.", icon: Scale },
  { title: "Build institutional capability", text: "Design with the teams who operate the service, and leave behind practices that can be sustained.", icon: UsersRound },
];

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">About · mandate · governance</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight text-ink md:text-6xl">Build institutions that can act on evidence—and answer for it.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-secondary">Kshetra Consulting brings strategy, data design, engineering and governance together to help organisations improve the decisions and services they are accountable for.</p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20" aria-labelledby="mandate-heading">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Institutional mandate</p><h2 id="mandate-heading" className="mt-4 font-serif text-4xl leading-tight text-ink">A connected operating system for the work of change.</h2></div>
          <div className="max-w-3xl space-y-5 leading-7 text-secondary">
            <p>Data is not valuable because it is centralised. It is valuable when people can use it for a legitimate purpose, understand its limitations and act through accountable processes.</p>
            <p>Our Data Design Integrator approach connects institutional priorities to data conventions, product and service engineering, and governance structures. The objective is durable capability—not a disconnected dashboard or pilot.</p>
            <p>Engagements are scoped to the client's authority, operating context and legal obligations. We work with institutional teams so decisions, risks and results remain visible to the people responsible for them.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="governance-ethos" className="bg-mist">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
          <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-ochre">Governance ethos</p><h2 id="governance-ethos" className="mt-4 font-serif text-4xl leading-tight text-ink">The constitution of the work is as important as the technology.</h2><p className="mt-5 leading-7 text-secondary">We design with clear purpose, stewardship and oversight. Governance is treated as an operating capability informed by an organisation's governing documents, applicable law and decision rights—not as a substitute for them.</p></div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {principles.map(({ title, text, icon: Icon }) => <article key={title} className="border border-line bg-white p-6"><Icon aria-hidden="true" className="size-6 text-teal" /><h3 className="mt-6 font-serif text-2xl text-ink">{title}</h3><p className="mt-3 text-sm leading-6 text-secondary">{text}</p></article>)}
          </div>
          <p className="mt-6 text-xs leading-5 text-muted">MOA/AOA and board-governance alignment is assessed with the relevant legal and institutional authorities for each engagement.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20" aria-labelledby="leadership-heading">
        <div className="mb-8"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Leadership</p><h2 id="leadership-heading" className="mt-4 font-serif text-4xl text-ink">Institutional responsibility, made visible.</h2></div>
        <ProfileCard profile={leadershipProfile} />
        <p className="mt-4 max-w-3xl text-xs leading-5 text-muted">This profile states Kshetra's leadership context and focus areas; it does not assert unverified credentials or employment history.</p>
      </section>

      <section id="ecosystem" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:px-10 md:py-20 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Gurukul & ecosystem</p><h2 className="mt-4 font-serif text-4xl text-ink">Learning rooted in real institutional problems.</h2><p className="mt-4 max-w-2xl leading-7 text-secondary">Kshetra's fellowship pathways connect research, public service, governance and design. A Gurukul-style learning ecosystem can link mentorship to field context and practical delivery.</p></div>
          <div className="flex flex-wrap gap-3">
            <Link href="/fellowships" className="inline-flex min-h-12 items-center gap-2 border border-line px-5 text-sm font-semibold text-indigo hover:bg-mist">Explore fellowships <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
            <a href="https://www.kshetra.org/" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 bg-indigo px-5 text-sm font-semibold text-white hover:bg-navy">Kshetra ecosystem <ArrowUpRight aria-hidden="true" className="size-4" /></a>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <div className="flex flex-col gap-6 border border-line bg-paper p-6 md:flex-row md:items-center md:justify-between md:p-10">
          <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Start a conversation</p><h2 className="mt-3 font-serif text-3xl text-ink">Bring the decision you need to make.</h2></div>
          <Link href="/#contact" className="inline-flex min-h-12 items-center gap-2 bg-indigo px-6 text-sm font-semibold text-white hover:bg-navy">Request a Data Value Blueprint <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </section>
    </div>
  );
}
