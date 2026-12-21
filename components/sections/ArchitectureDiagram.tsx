"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, Database, Network } from "lucide-react";
import { wiredPillars } from "@/lib/data";

export default function ArchitectureDiagram() {
  const [activeSlug, setActiveSlug] = useState(wiredPillars[0].slug);
  const active = wiredPillars.find((pillar) => pillar.slug === activeSlug) ?? wiredPillars[0];
  const nodeY = [50, 115, 180, 245, 310];

  function activateFromKey(event: React.KeyboardEvent<SVGGElement>, slug: string) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActiveSlug(slug);
    }
  }

  return (
    <div className="border border-line bg-surface p-4 md:p-8">
      <div className="hidden md:block">
        <svg viewBox="0 0 900 360" role="img" aria-labelledby="architecture-title architecture-description" className="h-auto w-full">
          <title id="architecture-title">Kshetra wired data network</title>
          <desc id="architecture-description">Operational systems connect to a governed data backbone, which supplies five Kshetra practice pillars.</desc>
          <defs>
            <linearGradient id="network-line" x1="0" x2="1">
              <stop offset="0" stopColor="#9CA3AF" />
              <stop offset="1" stopColor="#0F766E" />
            </linearGradient>
          </defs>
          <text x="34" y="24" fill="#626B78" fontSize="12" fontFamily="IBM Plex Sans">SOURCE SYSTEMS</text>
          <text x="350" y="24" fill="#626B78" fontSize="12" fontFamily="IBM Plex Sans">GOVERNED BACKBONE</text>
          <text x="654" y="24" fill="#626B78" fontSize="12" fontFamily="IBM Plex Sans">SERVICE PILLARS</text>
          <rect x="34" y="142" width="145" height="76" rx="2" fill="#F1F3F5" stroke="#D7DCE2" />
          <text x="106" y="174" textAnchor="middle" fill="#111827" fontSize="15" fontWeight="600" fontFamily="IBM Plex Sans">Systems & events</text>
          <text x="106" y="194" textAnchor="middle" fill="#4B5563" fontSize="12" fontFamily="IBM Plex Sans">APIs · schemas · pipelines</text>
          <path d="M179 180 H292" stroke="#9CA3AF" strokeWidth="2" />
          <path d="M278 172 L292 180 L278 188" fill="none" stroke="#9CA3AF" strokeWidth="2" />
          <rect x="296" y="130" width="180" height="100" rx="2" fill="#0F172A" />
          <text x="386" y="169" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="600" fontFamily="IBM Plex Sans">Shared data</text>
          <text x="386" y="191" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="600" fontFamily="IBM Plex Sans">backbone</text>
          <text x="386" y="212" textAnchor="middle" fill="#D1D5DB" fontSize="11" fontFamily="IBM Plex Sans">quality · access · lineage</text>
          {wiredPillars.map((pillar, index) => {
            const y = nodeY[index];
            const isActive = pillar.slug === activeSlug;
            return <path key={`line-${pillar.slug}`} d={`M476 180 C540 180 560 ${y + 22} 625 ${y + 22}`} fill="none" stroke={isActive ? "#0F766E" : "url(#network-line)"} strokeWidth={isActive ? 3 : 1.5} pointerEvents="none" />;
          })}
          {wiredPillars.map((pillar, index) => {
            const y = nodeY[index];
            const isActive = pillar.slug === activeSlug;
            return (
              <g
                key={pillar.slug}
                role="button"
                tabIndex={0}
                aria-label={`${pillar.name}: ${pillar.description}`}
                aria-pressed={isActive}
                onClick={() => setActiveSlug(pillar.slug)}
                onKeyDown={(event) => activateFromKey(event, pillar.slug)}
                className="cursor-pointer outline-none"
              >
                <rect x="625" y={y} width="236" height="44" rx="2" fill={isActive ? "#E6F3F1" : "#FFFFFF"} stroke={isActive ? "#0F766E" : "#D7DCE2"} strokeWidth={isActive ? 2 : 1} />
                <circle cx="647" cy={y + 22} r="5" fill={isActive ? "#0F766E" : "#9CA3AF"} />
                <text x="663" y={y + 27} fill="#111827" fontSize="14" fontWeight={isActive ? "600" : "500"} fontFamily="IBM Plex Sans">{pillar.shortName}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="space-y-4 md:hidden">
        <div className="flex items-center gap-3 bg-mist p-4">
          <Database aria-hidden="true" className="size-5 shrink-0 text-indigo" />
          <div><p className="font-semibold text-ink">Operational systems</p><p className="text-xs text-secondary">APIs · schemas · event pipelines</p></div>
        </div>
        <div className="flex justify-center text-teal"><ArrowDown aria-hidden="true" className="size-5" /></div>
        <div className="flex items-center gap-3 bg-navy p-4 text-white">
          <Network aria-hidden="true" className="size-5 shrink-0" />
          <div><p className="font-semibold">Shared data backbone</p><p className="text-xs text-slate-200">Quality · access · lineage</p></div>
        </div>
        <div className="flex justify-center text-teal"><ArrowDown aria-hidden="true" className="size-5" /></div>
        <div className="grid gap-2">
          {wiredPillars.map((pillar) => (
            <button type="button" key={pillar.slug} aria-pressed={activeSlug === pillar.slug} onClick={() => setActiveSlug(pillar.slug)} className={`flex min-h-12 items-center justify-between border px-4 text-left text-sm font-medium ${activeSlug === pillar.slug ? "border-teal bg-[#E6F3F1] text-ink" : "border-line bg-surface text-secondary"}`}>
              {pillar.shortName}<ArrowRight aria-hidden="true" className="size-4 text-teal" />
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="mt-6 border-t border-line pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.13em] text-teal">{active.name}</p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-secondary">{active.description}</p>
        <p className="mt-3 text-xs leading-5 text-muted"><span className="font-semibold text-secondary">Value:</span> {active.value}</p>
      </div>
    </div>
  );
}
