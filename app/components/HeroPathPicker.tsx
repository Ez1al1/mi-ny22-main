"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

/**
 * Two front doors:
 *   1. Planning ahead → scroll to plot grid
 *   2. Immediate need → dedicated urgent landing route
 *
 * These are completely different emotional states. The page should not make
 * a grieving family browse marketing content to find help.
 */
export default function HeroPathPicker() {
  const { t } = useLanguage();

  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {/* Planning ahead — calm, exploratory */}
      <a
        href="#plots"
        className="group rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 hover:border-emerald-600 hover:shadow-md transition flex flex-col gap-2 text-left"
      >
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4">
              <path
                fill="currentColor"
                d="M12 2L1 9l4 1.5V17h2v-5.7l5 1.8 11-7Zm-7 13c0 2.2 3.1 4 7 4s7-1.8 7-4v-3l-7 2.5L5 12Z"
              />
            </svg>
          </span>
          <div className="font-display text-lg font-semibold text-slate-900">
            {t("hero.planAhead")}
          </div>
        </div>
        <p className="text-[12px] text-slate-600 leading-relaxed">
          {t("hero.planAheadDesc")}
        </p>
        <div className="mt-1 text-[11px] font-medium text-emerald-700 group-hover:underline">
          {t("hero.viewGraves")} →
        </div>
      </a>

      {/* Immediate need — direct, prominent */}
      <Link
        href="/urgent"
        className="group rounded-2xl bg-slate-900 text-white p-4 sm:p-5 hover:bg-slate-800 transition flex flex-col gap-2 text-left relative overflow-hidden"
      >
        {/* subtle decoration */}
        <div
          aria-hidden="true"
          className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-500/20 blur-2xl"
        />
        <div className="flex items-center gap-2 relative">
          <span className="inline-flex h-9 w-9 rounded-full bg-emerald-500/20 text-emerald-300 items-center justify-center">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4">
              <path
                fill="currentColor"
                d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .6 3.6 1 1 0 0 1-.25 1Z"
              />
            </svg>
          </span>
          <div className="font-display text-lg font-semibold">
            {t("hero.immediate")}
          </div>
        </div>
        <p className="text-[12px] text-slate-200 leading-relaxed relative">
          {t("hero.immediateDesc")}
        </p>
        <div className="mt-1 text-[11px] font-medium text-emerald-300 group-hover:underline relative">
          {t("common.callUrgent")} →
        </div>
      </Link>
    </div>
  );
}
