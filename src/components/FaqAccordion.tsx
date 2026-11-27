"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export interface FaqEntry {
  question: string;
  answer: string;
  category?: string;
}

export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="px-5 py-4 sm:px-6 sm:py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-4 text-left"
            >
              <span className="font-display text-base font-semibold text-ink-950 sm:text-[17px]">
                {item.question}
              </span>
              <ChevronDown
                className={`mt-1 h-5 w-5 shrink-0 text-brand-700 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <p className="mt-3 pr-6 text-sm leading-relaxed text-ink-600 sm:text-[15px]">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
