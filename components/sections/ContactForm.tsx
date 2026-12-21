"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const body = Array.from(values.entries())
      .filter(([key]) => key !== "consent")
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");
    const subject = encodeURIComponent("Data Value Blueprint enquiry");
    window.location.href = `mailto:hr@kshetra.org?subject=${subject}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  const inputClass = "mt-2 min-h-12 w-full border border-line bg-surface px-4 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-indigo";
  const selectClass = `${inputClass} pr-8`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="grid gap-10 bg-navy p-6 text-white md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:p-14">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">Start with the decision</p>
        <h2 id="contact-title" className="mt-4 max-w-md font-serif text-4xl leading-tight text-white md:text-5xl">Scope a data value blueprint.</h2>
        <p className="mt-5 max-w-md text-sm leading-6 text-slate-300">Share the service or operating outcome you are working toward. We will use the details only to respond to your enquiry.</p>
        <p className="mt-8 border-l-2 border-ochre pl-4 text-xs leading-5 text-slate-300">Submitting opens your email application. This prototype does not transmit or store form data.</p>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
        <label className="text-sm font-medium">Name
          <input className={inputClass} name="Name" autoComplete="name" required />
        </label>
        <label className="text-sm font-medium">Work email
          <input className={inputClass} name="Email" type="email" autoComplete="email" required />
        </label>
        <label className="text-sm font-medium">Organisation type
          <select className={selectClass} name="Organisation type" defaultValue="" required>
            <option value="" disabled>Select an organisation type</option>
            <option>Government or public institution</option>
            <option>Enterprise</option>
            <option>Non-profit or research institution</option>
            <option>Startup or product team</option>
            <option>Other</option>
          </select>
        </label>
        <label className="text-sm font-medium">Sector
          <select className={selectClass} name="Sector" defaultValue="" required>
            <option value="" disabled>Select a sector</option>
            <option>Healthcare</option><option>Government & public sector</option><option>E-commerce</option>
            <option>Political communications</option><option>Household surveys</option>
            <option>Market communications</option><option>Consumer analytics</option><option>AI & cloud operations</option>
          </select>
        </label>
        <label className="text-sm font-medium">Primary operational pillar
          <select className={selectClass} name="Primary operational pillar" defaultValue="" required>
            <option value="" disabled>Select a pillar</option>
            <option>Consulting</option><option>Business development & services</option>
            <option>Product engineering</option><option>Governance structures</option><option>Compliance audits</option>
          </select>
        </label>
        <label className="text-sm font-medium">Data maturity
          <select className={selectClass} name="Data maturity" defaultValue="" required>
            <option value="" disabled>Select a maturity level</option>
            <option>Scattered across teams</option><option>Partly connected</option><option>Connected, needs governance</option><option>Established and scaling</option>
          </select>
        </label>
        <label className="text-sm font-medium">Target outcome
          <select className={selectClass} name="Target outcome" defaultValue="" required>
            <option value="" disabled>Select a target outcome</option>
            <option>Operational efficiency</option><option>LLM service automation</option><option>Spatial or predictive modelling</option><option>Governance and audit readiness</option>
          </select>
        </label>
        <label className="text-sm font-medium">Timeline
          <select className={selectClass} name="Timeline" defaultValue="" required>
            <option value="" disabled>Select a timeline</option>
            <option>Within 1 month</option><option>1–3 months</option><option>3–6 months</option><option>Exploring options</option>
          </select>
        </label>
        <label className="text-sm font-medium md:col-span-2">What decision or service should improve?
          <textarea className={`${inputClass} min-h-28 resize-y py-3`} name="Target outcome detail" rows={4} maxLength={1200} placeholder="A short context is enough; please do not include personal or sensitive data." />
        </label>
        <label className="flex items-start gap-3 text-xs leading-5 text-slate-200 md:col-span-2">
          <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-teal-600" />
          <span>I agree that Kshetra may use these details to respond to this enquiry. I will not include personal or sensitive case data.</span>
        </label>
        <div className="flex flex-wrap items-center gap-4 md:col-span-2">
          <button type="submit" className="inline-flex min-h-12 items-center gap-3 bg-white px-5 text-sm font-semibold text-navy hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre">
            Request a blueprint <ArrowUpRight aria-hidden="true" className="size-4" />
          </button>
          {submitted ? <p role="status" className="text-xs text-slate-200">Your email application should open with the enquiry details.</p> : null}
        </div>
      </form>
    </section>
  );
}
