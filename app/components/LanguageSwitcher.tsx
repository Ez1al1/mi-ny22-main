"use client";

import { useState } from "react";
import { LOCALES, type Locale } from "@/lib/i18n/dictionaries";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Change language"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 text-[11px] font-medium text-slate-700 hover:border-emerald-500 hover:text-emerald-700 bg-white"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-3.5 h-3.5">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm6.93 8h-3a14 14 0 0 0-1.18-4.34A8 8 0 0 1 18.93 10ZM12 4a12.2 12.2 0 0 1 1.83 6h-3.66A12.2 12.2 0 0 1 12 4ZM4.07 14a8.06 8.06 0 0 1 0-4h3.18a13.5 13.5 0 0 0 0 4Zm.81 2h3a14 14 0 0 0 1.18 4.34A8 8 0 0 1 4.88 16ZM12 20a12.2 12.2 0 0 1-1.83-6h3.66A12.2 12.2 0 0 1 12 20Zm2.81-.66A14 14 0 0 0 16 16h3a8 8 0 0 1-4.19 3.34ZM19.93 14h-3.18a13.5 13.5 0 0 0 0-4h3.18a8.06 8.06 0 0 1 0 4Z"
          />
        </svg>
        <span>{current.label}</span>
        <span aria-hidden="true" className="text-slate-400">▾</span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 mt-1 w-40 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-50 text-xs"
        >
          {LOCALES.map((l) => (
            <li key={l.code}>
              <button
                role="option"
                aria-selected={l.code === locale}
                onClick={() => {
                  setLocale(l.code as Locale);
                  setOpen(false);
                }}
                className={
                  "w-full text-left px-3 py-1.5 hover:bg-emerald-50 " +
                  (l.code === locale
                    ? "text-emerald-700 font-medium"
                    : "text-slate-700")
                }
              >
                {l.label}
                {l.dir === "rtl" && (
                  <span className="ml-1 text-[10px] text-slate-400">RTL</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
