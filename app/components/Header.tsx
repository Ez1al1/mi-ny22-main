"use client";

import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

interface HeaderProps {
  /** If true, render a simplified back-to-home header (used on sub-routes). */
  variant?: "home" | "sub";
}

export default function Header({ variant = "home" }: HeaderProps) {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-3 gap-3">
        <Link href="/" className="flex items-center gap-3" aria-label="MI-NY home">
          <div
            aria-hidden="true"
            className="h-9 w-9 rounded-full bg-emerald-700 flex items-center justify-center text-white font-display font-semibold text-sm"
          >
            MI
          </div>
          <div className="leading-tight">
            <div className="font-semibold tracking-tight text-xs sm:text-sm text-slate-900">
              MARKAZ E ISLAMI NEW YORK
            </div>
            <div className="text-[10px] sm:text-xs text-slate-500">
              Roslyn Cemetery · Muslim Burial Services
            </div>
          </div>
        </Link>

        {variant === "home" && (
          <nav
            className="hidden md:flex items-center gap-5 text-xs"
            aria-label="Primary"
          >
            <a href="#how-it-works" className="text-slate-700 hover:text-emerald-700">
              {t("nav.howItWorks")}
            </a>
            <a href="#plots" className="text-slate-700 hover:text-emerald-700">
              {t("nav.graves")}
            </a>
            <a href="#services" className="text-slate-700 hover:text-emerald-700">
              {t("nav.services")}
            </a>
            <Link href="/directory" className="text-slate-700 hover:text-emerald-700">
              {t("nav.directory")}
            </Link>
            <Link href="/find-a-grave" className="text-slate-700 hover:text-emerald-700">
              {t("nav.findAGrave")}
            </Link>
            <a href="#support" className="text-slate-700 hover:text-emerald-700">
              {t("nav.faq")}
            </a>
          </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <Link
            href="/urgent"
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-emerald-700 text-white text-xs sm:text-sm font-medium hover:bg-emerald-800 shadow-sm"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-3.5 h-3.5">
              <path
                fill="currentColor"
                d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8Zm-1-13h2v6h-2Zm0 8h2v2h-2Z"
              />
            </svg>
            <span>{t("nav.urgent")}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
