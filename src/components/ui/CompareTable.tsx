"use client";

import { useState } from "react";
import type { ComparisonRow } from "@/content/site";
import { cn } from "@/lib/utils";
import { Plus } from "./Icons";

const cell = "border-b border-gold/15 px-4 py-3 text-left align-top";

/** "–" means "not listed in this package", so screen readers hear words instead of a dash. */
function Value({ children }: { children: string }) {
  if (children !== "–") return children;
  return (
    <>
      <span aria-hidden="true">–</span>
      <span className="sr-only">Not listed</span>
    </>
  );
}

export function CompareTable({ rows }: { rows: ComparisonRow[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-12">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="compare-features"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 border-y border-gold/15 py-6 text-left font-display text-[clamp(20px,2vw,28px)] font-semibold tracking-[-0.02em] transition-colors duration-hover hover:text-gold-light"
      >
        Compare all features
        <span className="grid size-[44px] shrink-0 place-items-center rounded-pill border border-gold/25 text-[20px]">
          <Plus className={cn("transition-transform duration-hover ease-out", open && "rotate-45")} />
        </span>
      </button>

      <div id="compare-features" hidden={!open}>
        <div
          role="region"
          aria-label="Package comparison"
          tabIndex={0}
          className="animate-rise overflow-x-auto outline-offset-0"
        >
          <table className="w-full min-w-[720px] border-separate border-spacing-0 text-[16px]">
            <thead>
              <tr className="font-display">
                <th scope="col" className={cn(cell, "sticky left-0 z-10 w-[26%] bg-ink pl-0 font-semibold")}>
                  Feature
                </th>
                <th scope="col" className={cn(cell, "font-semibold")}>
                  RISE
                </th>
                <th scope="col" className={cn(cell, "bg-ink-2 font-semibold text-gold")}>
                  REIGN
                </th>
                <th scope="col" className={cn(cell, "font-semibold")}>
                  CRAFT
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature}>
                  <th scope="row" className={cn(cell, "sticky left-0 z-10 bg-ink pl-0 font-medium text-muted")}>
                    {row.feature}
                  </th>
                  <td className={cell}>
                    <Value>{row.rise}</Value>
                  </td>
                  <td className={cn(cell, "bg-ink-2")}>
                    <Value>{row.reign}</Value>
                  </td>
                  <td className={cn(cell, "text-muted")}>
                    <Value>{row.craft}</Value>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
