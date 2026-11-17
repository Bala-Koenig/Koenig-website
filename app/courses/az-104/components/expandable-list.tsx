"use client";

import { useState } from "react";

interface ExpandableListProps {
  items: string[];
  visibleCount?: number;
}

export function ExpandableList({ items, visibleCount = 3 }: ExpandableListProps) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? items : items.slice(0, visibleCount);

  return (
    <>
      <ul className="space-y-2">
        {shown.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-koenig-gray">
            <span className="mt-[7px] h-1 w-1 flex-shrink-0 rounded-full bg-koenig-muted" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {items.length > visibleCount && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="mt-3 inline-flex items-center gap-1 rounded-full border border-koenig-blue/20 px-3 py-1 cursor-pointer text-sm font-semibold text-koenig-blue transition hover:border-koenig-blue/40 hover:text-koenig-accent"
        >
          {expanded ? "Show less" : `Show all ${items.length}`}
          <svg
            width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className={`transition-transform ${expanded ? "rotate-180" : ""}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      )}
    </>
  );
}
