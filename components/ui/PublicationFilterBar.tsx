"use client";

import type { ChangeEvent } from "react";
import { Search } from "lucide-react";

export interface PublicationFilters {
  search: string;
  sector: string;
  geography: string;
  pillar: string;
}

interface PublicationFilterBarProps {
  filters: PublicationFilters;
  onChange: (filters: PublicationFilters) => void;
  sectors: string[];
  geographies: string[];
  pillars: string[];
  thirdFilterLabel?: string;
}

interface FilterPillGroupProps {
  label: string;
  options: string[];
  selected: string;
  allLabel: string;
  onSelect: (value: string) => void;
}

function FilterPillGroup({ label, options, selected, allLabel, onSelect }: FilterPillGroupProps) {
  const choices = [{ value: "", label: allLabel }, ...options.map((option) => ({ value: option, label: option }))];
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-secondary">{label}</legend>
      <div role="group" aria-label={`Filter by ${label.toLowerCase()}`} className="flex flex-wrap gap-2">
        {choices.map((choice) => (
          <button
            key={choice.label}
            type="button"
            aria-pressed={selected === choice.value}
            onClick={() => onSelect(choice.value)}
            className={`min-h-9 rounded-full border px-4 text-xs font-medium focus-visible:outline-2 focus-visible:outline-indigo ${selected === choice.value ? "border-indigo bg-indigo text-white" : "border-line bg-surface text-secondary hover:border-indigo hover:text-ink"}`}
          >
            {choice.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function PublicationFilterBar({ filters, onChange, sectors, geographies, pillars, thirdFilterLabel = "practice" }: PublicationFilterBarProps) {
  const updateSearch = (event: ChangeEvent<HTMLInputElement>) => onChange({ ...filters, search: event.target.value });

  return (
    <form className="border border-line bg-mist p-4 md:p-6" role="search" onSubmit={(event) => event.preventDefault()}>
      <label className="relative block max-w-xl">
        <span className="sr-only">Search publications</span>
        <Search aria-hidden="true" className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <input className="min-h-12 w-full border border-line bg-surface pl-11 pr-4 text-sm text-ink focus-visible:outline-2 focus-visible:outline-indigo" type="search" value={filters.search} onChange={updateSearch} placeholder="Search briefs and case studies" />
      </label>
      <div className="mt-5 grid gap-5">
        <FilterPillGroup
          label="Sector"
          allLabel="All sectors"
          options={sectors}
          selected={filters.sector}
          onSelect={(sector) => onChange({ ...filters, sector })}
        />
        <FilterPillGroup
          label="Geography"
          allLabel="All geographies"
          options={geographies}
          selected={filters.geography}
          onSelect={(geography) => onChange({ ...filters, geography })}
        />
        <FilterPillGroup
          label={thirdFilterLabel}
          allLabel={`All ${thirdFilterLabel}s`}
          options={pillars}
          selected={filters.pillar}
          onSelect={(pillar) => onChange({ ...filters, pillar })}
        />
      </div>
    </form>
  );
}
