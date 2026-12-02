"use client";

import { useState } from "react";
import type { Neighbourhood } from "@/lib/types";

/**
 * Neighbourhood pills in the header. Selection is local for now;
 * Phase 2 wires it to the feed and the user's saved neighbourhoods.
 */
export function HoodSwitcher({ hoods, initial }: { hoods: Neighbourhood[]; initial?: string }) {
  const [selected, setSelected] = useState(initial ?? hoods[0]?.slug);

  return (
    <div role="group" aria-label="Neighbourhood" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
      {hoods.map((h) => {
        const active = h.slug === selected;
        return (
          <button
            key={h.id}
            type="button"
            aria-pressed={active}
            onClick={() => setSelected(h.slug)}
            className={`flex min-h-11 flex-none items-center rounded-full px-3.5 text-[13px] font-bold ${
              active ? "bg-ink text-yellow" : "bg-black/8 text-ink"
            }`}
          >
            {h.name}
          </button>
        );
      })}
    </div>
  );
}
