"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/lib/content";

// Minimal accordion: all collapsed by default, one answer open at a time.
// Each question is a full-width <button> (keyboard operable, aria-expanded)
// controlling a labelled answer region.
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="border-b border-line">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;

        return (
          <div key={item.question} className="border-t border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left text-body font-semibold text-ink"
              >
                <span>{item.question}</span>
                <span aria-hidden="true" className="w-4 shrink-0 text-center text-[22px] font-light leading-none text-accent">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p className="pb-6 pr-10 text-body text-ink-soft">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
