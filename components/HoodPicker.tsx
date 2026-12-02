"use client";

import { useRef, useState } from "react";
import type { Neighbourhood } from "@/lib/types";

/**
 * "Lekki ▾" chip in the header. Tapping opens a bottom sheet listing every neighbourhood.
 * Selection is local for now; Phase 2 wires it to the feed and the user's saved neighbourhoods.
 */
export function HoodPicker({ hoods, initial }: { hoods: Neighbourhood[]; initial?: string }) {
  const [selected, setSelected] = useState(initial ?? hoods[0]?.slug);
  const sheet = useRef<HTMLDialogElement>(null);
  const current = hoods.find((h) => h.slug === selected);

  const choose = (slug: string) => {
    setSelected(slug);
    sheet.current?.close();
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Neighbourhood: ${current?.name ?? "choose"}. Change`}
        onClick={() => sheet.current?.showModal()}
        className="flex min-h-11 flex-none items-center gap-1 rounded-full bg-ink pl-3.5 pr-2.5 text-[13px] font-bold text-yellow"
      >
        {current?.name ?? "Lagos"}
        <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <dialog
        ref={sheet}
        aria-label="Choose your neighbourhood"
        className="sheet"
        // Tapping the dimmed backdrop closes the sheet
        onClick={(e) => e.target === e.currentTarget && sheet.current?.close()}
      >
        <div className="px-4 pb-[calc(16px+env(safe-area-inset-bottom))] pt-3">
          <div aria-hidden className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
          <h2 className="font-display mb-2 text-lg font-bold">Your Lagos</h2>
          <ul className="grid grid-cols-2 gap-2">
            {hoods.map((h) => {
              const active = h.slug === selected;
              return (
                <li key={h.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => choose(h.slug)}
                    className={`flex min-h-12 w-full items-center justify-between rounded-xl border px-4 text-sm font-bold ${
                      active ? "border-ink bg-ink text-yellow" : "border-line bg-card text-ink"
                    }`}
                  >
                    {h.name}
                    {active && (
                      <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5 9-10" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </dialog>
    </>
  );
}
