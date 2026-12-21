"use client";

import { useId, useRef, useState } from "react";
import { stakeholderViews } from "@/lib/data";

type ViewName = keyof typeof stakeholderViews;
const views = Object.keys(stakeholderViews) as ViewName[];

export default function StakeholderMatrix() {
  const [active, setActive] = useState<ViewName>(views[0]);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();

  function moveTab(current: number, direction: -1 | 1) {
    const next = (current + direction + views.length) % views.length;
    setActive(views[next]);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="border border-line bg-surface">
      <div role="tablist" aria-label="LLM service context" className="flex flex-wrap border-b border-line bg-mist p-2">
        {views.map((view, index) => (
          <button
            key={view}
            ref={(element) => { tabRefs.current[index] = element; }}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={active === view}
            aria-controls={`${id}-panel`}
            tabIndex={active === view ? 0 : -1}
            onClick={() => setActive(view)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") { event.preventDefault(); moveTab(index, 1); }
              if (event.key === "ArrowLeft") { event.preventDefault(); moveTab(index, -1); }
            }}
            className={`min-h-11 px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-indigo ${active === view ? "bg-navy text-white" : "text-secondary hover:bg-white"}`}
          >
            {view}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${views.indexOf(active)}`} className="grid gap-0 md:grid-cols-4">
        {stakeholderViews[active].map((item, index) => (
          <div className={`p-5 md:p-6 ${index > 0 ? "border-t border-line md:border-l md:border-t-0" : ""}`} key={item.label}>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">{item.label}</p>
            <p className="mt-3 text-sm leading-6 text-secondary">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
