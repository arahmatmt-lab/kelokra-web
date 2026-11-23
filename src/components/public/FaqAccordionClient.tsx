"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types/promo";

export function FaqAccordionClient({ items }: { items: FaqItem[] }) {
  const visible = items
    .filter((f) => f.visible)
    .sort((a, b) => a.order - b.order);

  const [openId, setOpenId] = useState<string | null>(visible[0]?.id || null);

  return (
    <div className="space-y-3">
      {visible.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
            >
              <div>
                <span className="text-[11px] font-bold text-emerald-600 block mb-0.5">
                  {item.category}
                </span>
                <span className="text-sm sm:text-base font-extrabold text-[#0F2933] dark:text-white">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                  isOpen ? "rotate-180 text-emerald-500" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/80 pt-3">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
