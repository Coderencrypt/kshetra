"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

const menuGroups = [
  {
    label: "Practices",
    links: [
      ["Business consulting", "/practices/business-consulting"],
      ["Value services", "/practices/value-services"],
      ["Operational strategy", "/practices/operational-strategy"],
    ],
  },
  {
    label: "Verticals",
    links: [
      ["Public systems", "/#sectors"],
      ["Markets & enterprise", "/#sectors"],
      ["Research & communications", "/#sectors"],
    ],
  },
  {
    label: "Work",
    links: [
      ["Case studies", "/work"],
      ["District welfare systems", "/work/district-welfare"],
    ],
  },
  {
    label: "Insights",
    links: [
      ["Policy briefs", "/insights"],
      ["Data design notes", "/insights"],
    ],
  },
  {
    label: "About",
    links: [
      ["Mandate & leadership", "/about"],
      ["Fellowships & ecosystem", "/fellowships"],
    ],
  },
];

export default function MegaMenuNav() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeMenusOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;

      headerRef.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((details) => {
        if (!details.contains(target)) details.open = false;
      });
    };

    document.addEventListener("pointerdown", closeMenusOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeMenusOnOutsidePointer);
  }, []);

  return (
    <header ref={headerRef} className="relative z-30 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-6 py-5 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Kshetra Consulting home">
          <span className="grid size-10 place-items-center border border-indigo font-serif text-2xl leading-none text-indigo">K</span>
          <span className="leading-tight">
            <span className="block font-serif text-xl font-semibold text-ink">Kshetra</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">Consulting</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="ml-auto hidden items-center gap-1 lg:flex">
          {menuGroups.map((group) => (
            <details className="group relative" key={group.label} name="desktop-navigation">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-sm px-4 py-3 text-sm font-medium text-secondary hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre [&::-webkit-details-marker]:hidden">
                {group.label}
                <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="absolute right-0 top-full mt-2 w-72 border border-line bg-surface p-3 shadow-xl">
                <p className="px-3 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted">{group.label}</p>
                {group.links.map(([label, href]) => (
                  <Link key={`${group.label}-${label}`} href={href} className="flex items-center justify-between px-3 py-3 text-sm text-ink hover:bg-mist focus-visible:outline-2 focus-visible:outline-indigo">
                    {label}
                    <ArrowUpRight aria-hidden="true" className="size-4 text-muted" />
                  </Link>
                ))}
              </div>
            </details>
          ))}
          <Link href="/#contact" className="ml-3 inline-flex min-h-11 items-center gap-2 bg-indigo px-5 text-sm font-semibold text-white hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre">
            Contact
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </nav>

        <details className="group relative ml-auto lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 border border-line px-4 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-indigo [&::-webkit-details-marker]:hidden">
            Menu
            <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <nav aria-label="Mobile navigation" className="absolute right-0 top-full mt-2 w-[min(90vw,360px)] border border-line bg-surface p-3 shadow-xl">
            {menuGroups.flatMap((group) => group.links.map(([label, href]) => ({ label, href, group: group.label }))).map(({ label, href, group }) => (
              <Link key={`${group}-${label}`} href={href} className="block border-b border-line px-3 py-4 text-sm font-medium text-ink last:border-0 hover:bg-mist focus-visible:outline-2 focus-visible:outline-indigo">
                {label}
              </Link>
            ))}
            <Link href="/#contact" className="mt-3 block bg-indigo px-3 py-4 text-sm font-semibold text-white">Contact Kshetra</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
