import type { AuditDeliverable } from "@/lib/data";
import { Plus } from "lucide-react";

interface InteractiveAccordionProps {
  items: AuditDeliverable[];
  label: string;
}

export default function InteractiveAccordion({ items, label }: InteractiveAccordionProps) {
  return (
    <div className="divide-y divide-line border-y border-line" aria-label={label}>
      {items.map((item) => (
        <details key={item.title} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-semibold text-ink focus-visible:outline-2 focus-visible:outline-indigo [&::-webkit-details-marker]:hidden">
            {item.title}
            <Plus aria-hidden="true" className="size-5 shrink-0 text-teal transition-transform group-open:rotate-45" />
          </summary>
          <p className="max-w-3xl pb-6 pr-10 text-sm leading-6 text-secondary">{item.description}</p>
        </details>
      ))}
    </div>
  );
}
