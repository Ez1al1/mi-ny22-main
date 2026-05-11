"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroPathPicker from "./components/HeroPathPicker";
import AerialMap from "./components/AerialMap";
import CemeteryPlotMap from "./components/CemeteryPlotMap";
import StickyCart from "./components/StickyCart";
import IslamicPattern from "./components/IslamicPattern";
import CostBreakdown from "./components/CostBreakdown";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  PLOTS,
  PRICE_PER_PLOT,
  OPENING_PRICE,
  HEADSTONE_PRICE,
  LIFETIME_CARE_FEE,
  FUNERAL_SERVICES_FEE,
  TOTAL_ALL_IN_PER_GRAVE,
  PAYMENT_PLAN_MIN_PLOTS,
  PAYMENT_PLAN_MONTHS,
  TOTAL_GRAVES,
  formatCurrency,
  type Plot,
} from "@/lib/plots";

interface DeferredService {
  key: "opening" | "headstone" | "care" | "funeral";
  label: string;
  perGrave: number;
  desc: string;
}

const DEFERRED_SERVICES: DeferredService[] = [
  {
    key: "opening",
    label: "Burial / opening",
    perGrave: OPENING_PRICE,
    desc: "Grave opening & closing at burial.",
  },
  {
    key: "headstone",
    label: "Headstone",
    perGrave: HEADSTONE_PRICE,
    desc: "Foundation + 90 chars inscription.",
  },
  {
    key: "care",
    label: "Lifetime care",
    perGrave: LIFETIME_CARE_FEE,
    desc: "Landscaping & upkeep in perpetuity.",
  },
  {
    key: "funeral",
    label: "Funeral services",
    perGrave: FUNERAL_SERVICES_FEE,
    desc: "Ghusl, transport, imam, paperwork.",
  },
];

export default function HomePage() {
  const { t } = useLanguage();

  const [selectedPlots, setSelectedPlots] = useState<string[]>([]);
  const [donation, setDonation] = useState<number | "">("");

  // Each add-on can be pre-paid upfront with the grave, or deferred until burial.
  const [prepay, setPrepay] = useState<Record<DeferredService["key"], boolean>>({
    opening: false,
    headstone: false,
    care: false,
    funeral: false,
  });

  const toggleService = (key: DeferredService["key"]) =>
    setPrepay((p) => ({ ...p, [key]: !p[key] }));

  const {
    plotSubtotal,
    prepaidAddOns,
    dueAtBurial,
    dueToday,
    totalAllIn,
    monthlyPayment,
  } = useMemo(() => {
    const n = selectedPlots.length;
    const plotSubtotal = n * PRICE_PER_PLOT;

    const prepaidAddOns =
      n *
      ((prepay.opening   ? OPENING_PRICE        : 0) +
       (prepay.headstone ? HEADSTONE_PRICE      : 0) +
       (prepay.care      ? LIFETIME_CARE_FEE    : 0) +
       (prepay.funeral   ? FUNERAL_SERVICES_FEE : 0));

    const dueAtBurial =
      n *
      ((prepay.opening   ? 0 : OPENING_PRICE) +
       (prepay.headstone ? 0 : HEADSTONE_PRICE) +
       (prepay.care      ? 0 : LIFETIME_CARE_FEE) +
       (prepay.funeral   ? 0 : FUNERAL_SERVICES_FEE));

    const donationValue =
      typeof donation === "number" && donation > 0 ? donation : 0;

    const dueToday  = plotSubtotal + prepaidAddOns + donationValue;
    const totalAllIn = n * TOTAL_ALL_IN_PER_GRAVE + donationValue;

    const monthly =
      n >= PAYMENT_PLAN_MIN_PLOTS && plotSubtotal > 0
        ? Math.round(plotSubtotal / PAYMENT_PLAN_MONTHS)
        : 0;

    return {
      plotSubtotal,
      prepaidAddOns,
      dueAtBurial,
      dueToday,
      totalAllIn,
      monthlyPayment: monthly,
    };
  }, [selectedPlots, donation, prepay]);

  const handleTogglePlot = (plot: Plot) => {
    if (plot.status !== "available") return;
    setSelectedPlots((prev) =>
      prev.includes(plot.id) ? prev.filter((p) => p !== plot.id) : [...prev, plot.id]
    );
  };

  const handleDonationChange = (value: string) => {
    if (value === "") {
      setDonation("");
      return;
    }
    const parsed = parseFloat(value);
    if (Number.isNaN(parsed) || parsed < 0) return;
    setDonation(parsed);
  };

  const plotsCountLabel =
    selectedPlots.length + (selectedPlots.length === 1 ? " grave" : " graves");

  const isPaymentPlanEligible =
    selectedPlots.length >= PAYMENT_PLAN_MIN_PLOTS && plotSubtotal > 0;

  const reviewHref =
    selectedPlots.length > 0
      ? `/purchase-agreement?graves=${selectedPlots.join(",")}`
      : "#";

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen pb-24 sm:pb-20">
      <Header />

      <main>
        {/* ─── Hero ────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-paper border-b border-slate-100">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-geometric text-emerald-700"
          />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-medium px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 mb-4 border border-emerald-200">
                {t("hero.eyebrow")}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 mb-4">
                {t("hero.title")}
              </h1>
              <p className="text-slate-700 text-[14px] sm:text-base leading-relaxed mb-6 max-w-xl">
                {t("hero.subtitle")}
              </p>

              <HeroPathPicker />

              <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-600 mt-6">
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center text-[10px]">
                    ✓
                  </span>
                  <div>
                    <div className="font-semibold text-slate-800 text-xs">
                      Sharia-aligned process
                    </div>
                    <div>Coordinated with local imams &amp; community leaders.</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center text-[10px]">
                    ✓
                  </span>
                  <div>
                    <div className="font-semibold text-slate-800 text-xs">
                      Transparent pricing
                    </div>
                    <div>
                      Clear costs, interest-free plans for 2+ graves, hardship subsidy.
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 mt-4">
                <span className="font-semibold text-slate-700">Pricing:</span>{" "}
                <span className="text-emerald-700 font-semibold">
                  {formatCurrency(PRICE_PER_PLOT)}
                </span>{" "}
                to reserve a grave today. Burial, headstone, lifetime care, and
                funeral services ({formatCurrency(TOTAL_ALL_IN_PER_GRAVE)}{" "}
                all-in) can be paid upfront or at the time of burial. ·{" "}
                {TOTAL_GRAVES} total graves · {TOTAL_GRAVES - 1} available
              </p>
            </div>

            <div className="relative">
              <div className="rounded-3xl shadow-xl border border-slate-200 overflow-hidden bg-white">
                <div className="p-3 sm:p-4 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-800">
                      Roslyn Cemetery — MI-NY Section
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Greenvale, NY · Historic since 1860
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[10px] font-medium text-emerald-700 border border-emerald-200">
                    Phase 1 Now Open
                  </span>
                </div>
                <div className="aspect-[5/3] bg-emerald-900">
                  <AerialMap highlightedIds={selectedPlots} className="h-full" />
                </div>
                <div className="p-3 sm:p-4 flex items-center justify-between text-[11px] text-slate-500 flex-wrap gap-2">
                  <div>
                    Diagrammatic view — actual aerial photograph is available
                    upon request, or drops in at <code>/public/aerial.jpg</code>.
                  </div>
                </div>
              </div>

              <div className="mt-4 lg:absolute lg:-bottom-6 lg:-right-2 w-full lg:w-60 bg-white rounded-2xl shadow-lg border border-slate-200 p-3 text-[11px]">
                <div className="font-semibold text-slate-800 mb-1">
                  You are not alone.
                </div>
                <p className="text-slate-600 mb-2">
                  Our volunteers can speak with your family, explain each step,
                  and coordinate with your masjid or funeral home.
                </p>
                <div className="flex items-center justify-between">
                  <a
                    href="tel:5166038112"
                    className="text-emerald-700 font-semibold text-[11px] hover:underline"
                  >
                    {t("hero.urgentLine")}: (516) 603-8112
                  </a>
                  <span className="text-[10px] text-slate-400">Daily · 9am–10pm</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <IslamicPattern />

        {/* ─── About Roslyn Cemetery ───────────────────────────────────── */}
        <section className="py-10 lg:py-14 bg-white border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.4fr] gap-8 items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-700 mb-2">
                The Cemetery
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-slate-900 mb-3">
                A historic, dignified setting in Greenvale, NY.
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Roslyn Cemetery is a 12-acre rural cemetery on Northern
                Boulevard (Route 25A), organized circa 1860 and on the National
                Register of Historic Places since 1991.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                It is non-denominational and welcomes all religions and
                cultures. MI-NY's section operates within the cemetery's rules
                and Islamic burial principles, in coordination with the
                cemetery manager.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <div className="font-semibold text-slate-900 mb-1">Address</div>
                <p className="text-slate-700 leading-relaxed">
                  2251 Northern Blvd. (25A)
                  <br />
                  Greenvale, NY 11548
                </p>
                <a
                  className="inline-flex items-center gap-1 mt-2 text-emerald-700 font-medium hover:underline"
                  href="https://maps.google.com/?q=2251+Northern+Blvd+Greenvale+NY+11548"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Google Maps →
                </a>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <div className="font-semibold text-slate-900 mb-1">
                  Cemetery manager
                </div>
                <p className="text-slate-700 leading-relaxed">
                  Angelo Uliano
                  <br />
                  <a href="tel:5167575922" className="hover:text-emerald-700">
                    (516) 757-5922
                  </a>
                  <br />
                  <a
                    href="mailto:RoslynCemeteryMgr@gmail.com"
                    className="hover:text-emerald-700"
                  >
                    RoslynCemeteryMgr@gmail.com
                  </a>
                </p>
                <p className="text-[11px] text-slate-500 mt-2">
                  Office at the historic Toll House. By appointment only.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <div className="font-semibold text-slate-900 mb-1">
                  Visiting hours
                </div>
                <p className="text-slate-700">Daily · 9:00 AM – 5:00 PM</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Please arrive 15 minutes before close. Winter hours may vary.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <div className="font-semibold text-slate-900 mb-1">
                  Established
                </div>
                <p className="text-slate-700">
                  Circa 1860 · 12 acres
                  <br />
                  National Register of Historic Places
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── How it works ────────────────────────────────────────────── */}
        <section
          id="how-it-works"
          className="py-10 lg:py-14 border-b border-slate-100 bg-slate-50"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900 mb-2">
                  A clear, step-by-step process.
                </h2>
                <p className="text-sm text-slate-600 max-w-xl">
                  Whether you are planning years in advance or facing an urgent
                  need, our process is designed to be simple, transparent, and
                  aligned with Islamic burial principles.
                </p>
              </div>
              <div className="text-[11px] text-slate-500 max-w-sm">
                <span className="font-semibold text-slate-700">Note:</span>{" "}
                MI-NY coordinates grave allocation; funeral services and
                janazah arrangements are made with your chosen masjid and
                funeral home.
              </div>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              {[
                {
                  title: "Explore the layout",
                  desc: "Review the aerial diagram to understand rows, Qibla orientation, and the section layout.",
                },
                {
                  title: "Select your graves",
                  desc: "Choose single, side-by-side, or family plots with the simple à-la-carte selector.",
                },
                {
                  title: "Know the full cost",
                  desc: "See the all-in burial cost upfront. Pre-pay services now, or pay each at time of burial — your choice.",
                },
                {
                  title: "Review & reserve",
                  desc: "Your selections pre-fill the formal agreement. Complete details and choose payment method.",
                },
              ].map((step, i) => (
                <div
                  key={step.title}
                  className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-2"
                >
                  <div className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-emerald-700 text-white text-[11px] font-semibold">
                    {i + 1}
                  </div>
                  <h3 className="font-semibold text-slate-900 text-sm">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Cost breakdown — full transparency before selection ─────── */}
        <section className="py-8 lg:py-10 bg-white border-b border-slate-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <CostBreakdown
              numGraves={Math.max(selectedPlots.length, 1)}
            />
          </div>
        </section>

        {/* ─── Plot selector ───────────────────────────────────────────── */}
        <section
          id="plots"
          className="py-10 lg:py-14 bg-slate-50 border-b border-slate-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-10">
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl text-slate-900">
                      Choose your grave
                    </h2>
                    <p className="text-xs text-slate-600 mt-1">
                      Tap a grave to select. Only the $6,000 grave plot is due
                      today — everything else can wait.
                    </p>
                  </div>
                  <div className="text-[11px] text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200">
                    Section A · {TOTAL_GRAVES} total graves
                  </div>
                </div>

                <CemeteryPlotMap
                  plots={PLOTS}
                  selectedIds={selectedPlots}
                  onToggle={handleTogglePlot}
                />

                <p className="text-[11px] text-slate-500 mt-3">
                  Graves face the Qibla (roughly east-northeast from Long
                  Island). Tap a grave to select; use arrow keys for keyboard
                  navigation. Selecting places a 72-hour soft hold — no payment
                  required. For an in-person site walk, please{" "}
                  <a
                    href="#contact"
                    className="text-emerald-700 hover:underline"
                  >
                    contact our team
                  </a>
                  .
                </p>
              </div>

              {/* Selection sidebar (desktop) */}
              <aside className="w-full lg:w-80 lg:sticky lg:top-24 bg-white rounded-3xl border border-slate-200 shadow-sm p-5 space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">
                    Your selection
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {t("cart.holdNote")}
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-slate-800">
                        Selected graves
                      </span>
                      <span className="text-slate-500">{plotsCountLabel}</span>
                    </div>
                    <div className="min-h-[2.25rem] rounded-xl bg-slate-50 border border-slate-200 px-2 py-1.5 flex flex-wrap gap-1 text-[11px] text-slate-700">
                      {selectedPlots.length === 0 ? (
                        <span className="text-slate-400">{t("cart.empty")}</span>
                      ) : (
                        selectedPlots.map((id) => (
                          <span
                            key={id}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800"
                          >
                            {id}
                            <button
                              type="button"
                              aria-label={`Remove ${id}`}
                              onClick={() =>
                                setSelectedPlots((prev) =>
                                  prev.filter((p) => p !== id)
                                )
                              }
                              className="text-emerald-700 hover:text-emerald-900"
                            >
                              ✕
                            </button>
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Required: grave plot */}
                  <div className="border-t border-slate-100 pt-3 space-y-2">
                    <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
                      Required at reservation
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-slate-800 font-medium">
                          Grave plot
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {selectedPlots.length || 0} ×{" "}
                          {formatCurrency(PRICE_PER_PLOT)}
                        </div>
                      </div>
                      <div className="font-semibold text-slate-900 shrink-0">
                        {formatCurrency(plotSubtotal)}
                      </div>
                    </div>
                  </div>

                  {/* Optional pre-pay add-ons */}
                  <div className="border-t border-slate-100 pt-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
                        Pre-pay services (optional)
                      </div>
                      <span className="text-[10px] text-slate-400">
                        or pay at burial
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Anything not pre-paid is settled when burial is needed.
                    </p>

                    {DEFERRED_SERVICES.map((s) => {
                      const checked = prepay[s.key];
                      const n = selectedPlots.length;
                      const lineTotal = checked ? n * s.perGrave : 0;
                      return (
                        <label
                          key={s.key}
                          className={
                            "flex items-start gap-2 cursor-pointer rounded-lg p-1.5 -mx-1.5 transition " +
                            (checked ? "bg-emerald-50/60" : "hover:bg-slate-50")
                          }
                        >
                          <input
                            type="checkbox"
                            className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                            checked={checked}
                            onChange={() => toggleService(s.key)}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-slate-800 font-medium text-xs">
                                {s.label}
                              </span>
                              <span
                                className={
                                  "text-xs font-semibold shrink-0 " +
                                  (checked
                                    ? "text-emerald-700"
                                    : "text-slate-400")
                                }
                              >
                                {checked
                                  ? formatCurrency(lineTotal)
                                  : `${n || 0} × ${formatCurrency(s.perGrave)}`}
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-500">
                              {s.desc}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  {/* Sadaqah */}
                  <div className="border-t border-slate-100 pt-3">
                    <label
                      htmlFor="donation"
                      className="text-slate-800 font-medium"
                    >
                      Additional sadaqah (optional)
                    </label>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-500">$</span>
                      <input
                        id="donation"
                        type="number"
                        min={0}
                        step={10}
                        placeholder="0"
                        value={donation === "" ? "" : donation.toString()}
                        onChange={(e) => handleDonationChange(e.target.value)}
                        className="w-24 px-2 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                      <span className="text-[11px] text-slate-500">
                        Hardship subsidy. Tax-deductible.
                      </span>
                    </div>
                  </div>

                  {isPaymentPlanEligible && (
                    <div className="border-t border-slate-100 pt-3 space-y-1 text-[11px] bg-emerald-50 -mx-1 px-3 py-2 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-emerald-900">
                          Interest-free plan available
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-700 text-white">
                          2+ graves
                        </span>
                      </div>
                      <p className="text-emerald-900 font-semibold">
                        Approx. {formatCurrency(monthlyPayment)} / mo for 12 months on the grave plot
                      </p>
                    </div>
                  )}

                  {/* Totals — three-tier summary */}
                  <div className="border-t border-slate-100 pt-3 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-900">
                        Due today
                      </span>
                      <span className="font-semibold text-emerald-700 font-display text-lg">
                        {formatCurrency(dueToday)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">
                        Estimated at burial
                      </span>
                      <span className="font-medium text-slate-700">
                        {formatCurrency(dueAtBurial)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-dashed border-slate-200">
                      <span>Total all-in cost</span>
                      <span className="font-semibold">
                        {formatCurrency(totalAllIn)}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={reviewHref}
                    aria-disabled={selectedPlots.length === 0}
                    className={
                      "w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-emerald-700 text-white text-sm font-medium hover:bg-emerald-800 shadow-sm transition " +
                      (selectedPlots.length === 0
                        ? "opacity-60 pointer-events-none"
                        : "")
                    }
                  >
                    {t("cart.review")}
                  </Link>

                  <p className="text-[11px] text-slate-500">
                    No payment is required to review. A 72-hour soft hold is
                    placed; you have time to discuss with family.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ─── Services ────────────────────────────────────────────────── */}
        <section
          id="services"
          className="py-10 lg:py-14 bg-slate-50 border-b border-slate-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
              <div className="flex-1 space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900">
                  Funeral services &amp; costs
                </h2>
                <p className="text-sm text-slate-700">
                  In addition to grave allocation, we coordinate essential
                  funeral services through trusted local providers. All
                  services are Sharia-aligned and designed to support families
                  with clarity and dignity.
                </p>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 mt-2 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">
                        Funeral services package
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Coordinated with trusted local providers
                      </div>
                    </div>
                    <div className="text-2xl font-display font-semibold text-emerald-700 shrink-0">
                      $4,000
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    One all-inclusive fee covers the core services required for
                    a proper Islamic burial. This does{" "}
                    <span className="font-semibold text-slate-800">not</span>{" "}
                    include grave opening &amp; closing, which is a separate
                    service ($2,000, selectable above).
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    {[
                      {
                        label: "Body preparation (ghusl)",
                        desc: "Ritual washing and shrouding per Islamic guidance.",
                      },
                      {
                        label: "Transportation",
                        desc: "Hearse from hospital or home to masjid and cemetery.",
                      },
                      {
                        label: "Imam / religious services",
                        desc: "Janazah prayer and graveside dua.",
                      },
                      {
                        label: "Death certificate & paperwork",
                        desc: "Coordination of official documents and required certificates.",
                      },
                    ].map((item) => (
                      <div key={item.label} className="flex gap-2">
                        <span className="mt-0.5 h-4 w-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] shrink-0">
                          ✓
                        </span>
                        <div>
                          <div className="font-medium text-slate-800">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-500">
                    <span className="font-semibold text-slate-700">Note:</span>{" "}
                    MI-NY does not profit from funeral services — we connect
                    families with trusted providers aligned with Islamic
                    principles and cemetery regulations.
                  </div>

                  <Link
                    href="/directory"
                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:underline"
                  >
                    Browse the masjid &amp; funeral home directory →
                  </Link>
                </div>
              </div>

              <div className="w-full lg:w-80 bg-slate-900 text-slate-100 rounded-3xl p-5 relative overflow-hidden">
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,_#10b981,_transparent_60%)]" />
                <div className="relative space-y-3 text-[11px]">
                  <h3 className="text-sm font-semibold">
                    Future services &amp; add-ons
                  </h3>
                  <p className="text-slate-200">
                    As the community's needs grow, we are planning additional
                    offerings that remain simple, respectful, and within
                    Islamic guidelines.
                  </p>
                  <ul className="space-y-2">
                    {[
                      {
                        t: "Memorial pages",
                        d: "A quiet page per grave where family can post a dua, photo, and dates — already in beta.",
                      },
                      {
                        t: "Digital grave locator",
                        d: "Search by name or reference; returns a QR code map pin for visitors.",
                      },
                      {
                        t: "Headstone & marker catalog",
                        d: "Modest gravestones consistent with cemetery and religious guidelines.",
                      },
                      {
                        t: "Family section planning",
                        d: "Reserve clusters of graves for multi-generation family sections.",
                      },
                    ].map((it) => (
                      <li key={it.t} className="flex gap-2">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[10px]">
                          •
                        </span>
                        <div>
                          <div className="font-medium text-slate-50">{it.t}</div>
                          <div className="text-slate-200/80">{it.d}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className="pt-2 border-t border-slate-700/60 mt-2">
                    If there is a specific product or service your family would
                    find beneficial, please let us know. This project exists to
                    serve the community with ihsan (excellence).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Testimonials ────────────────────────────────────────────── */}
        <section
          id="testimonials"
          className="py-10 lg:py-14 bg-white border-b border-slate-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900">
                  Families we've supported
                </h2>
                <p className="text-sm text-slate-600">
                  Every family's situation is unique. Our goal is that no one
                  feels rushed, confused, or alone at a time of loss.
                </p>
              </div>
              <p className="text-[11px] text-slate-500 max-w-sm">
                Names and stories below are shared with permission, with
                personal details simplified to protect privacy.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 text-xs">
              {[
                {
                  initial: "S",
                  name: "S. Khan & Family",
                  context: "Pre-planning · 2 adjacent graves",
                  quote:
                    "We wanted to plan quietly without alarming our children. The team walked us through every step and helped us choose two graves side-by-side with an interest-free plan. It gave us peace of mind.",
                },
                {
                  initial: "A",
                  name: "A. & R. Family",
                  context: "Urgent burial · hardship assistance",
                  quote:
                    "Our father passed unexpectedly. We had limited savings. MI-NY helped us secure a grave quickly and guided us to a hardship subsidy for part of the cost. We'll never forget their kindness.",
                },
                {
                  initial: "H",
                  name: "H. & Z. Couple",
                  context: "Planning from abroad",
                  quote:
                    "We live overseas but wanted our burial in New York near family. The diagrams and online forms made it possible to complete everything remotely and with full transparency.",
                },
              ].map((t) => (
                <article
                  key={t.name}
                  className="bg-slate-50 rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-xs font-semibold">
                      {t.initial}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">
                        {t.name}
                      </div>
                      <div className="text-[11px] text-slate-500">{t.context}</div>
                    </div>
                  </div>
                  <p className="text-slate-600 leading-relaxed">"{t.quote}"</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FAQ ─────────────────────────────────────────────────────── */}
        <section
          id="support"
          className="py-10 lg:py-14 bg-slate-50 border-b border-slate-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 lg:gap-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900 mb-3">
                You and your family are heard and cared for.
              </h2>
              <p className="text-sm text-slate-700 mb-5">
                Planning for burial can feel heavy, especially in moments of
                loss. Our role is to remove confusion, offer clarity, and treat
                each family with respect and privacy.
              </p>
              <div className="space-y-3 text-xs">
                {[
                  {
                    icon: "🕊",
                    t: "Dedicated family liaison",
                    d: "A real person who can walk you through the process, answer questions about Islamic burial practices, and coordinate with your masjid or funeral home.",
                  },
                  {
                    icon: "⏱",
                    t: "Urgent and advance planning",
                    d: "Whether a loved one has just passed or you are planning for the future, our team responds quickly and with discretion.",
                  },
                  {
                    icon: "🤝",
                    t: "Language & cultural support",
                    d: "Volunteers in English, Arabic, Urdu, and Bengali, as available.",
                  },
                ].map((it) => (
                  <div key={it.t} className="flex items-start gap-3">
                    <div
                      aria-hidden="true"
                      className="mt-0.5 h-7 w-7 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-[15px]"
                    >
                      {it.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">{it.t}</div>
                      <p className="text-slate-600 leading-relaxed">{it.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-5 text-xs space-y-3 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900 mb-1">
                Common questions
              </h3>

              {[
                {
                  q: "Is this purchase Sharia-compliant?",
                  a: "Our contracts and process are structured in consultation with local scholars to avoid interest (riba) and ensure clear, transparent ownership of the grave space within cemetery regulations.",
                },
                {
                  q: "What if I need to arrange burial very quickly?",
                  a: "Use the 'Immediate need' path at the top of the page or call our urgent line. We will prioritize your case, help you select a grave, and coordinate with the cemetery and your funeral home.",
                },
                {
                  q: "Can we purchase multiple family plots together?",
                  a: "Yes. The 'Find adjacent graves' helper finds contiguous options in the same row. For 2+ graves, interest-free payment plans are available.",
                },
                {
                  q: "How does the 72-hour soft hold work?",
                  a: "Selecting a grave temporarily holds it for your family while you discuss with relatives. No payment required. After 72 hours the hold expires and the grave returns to the public selector unless you complete the agreement.",
                },
                {
                  q: "What does lifetime care include?",
                  a: "The one-time fee covers basic landscaping, tidy pathways, and gentle cleaning of the headstone/marker in perpetuity. It does not include elaborate structures or decorations.",
                },
                {
                  q: "How are donations used?",
                  a: "Donations first help subsidize graves for families with financial hardship. Additional funds support improvements to the Muslim section, community outreach, and administrative costs. Tax-deductible.",
                },
              ].map((item) => (
                <details
                  key={item.q}
                  className="group border-b last:border-b-0 border-slate-100 pb-2 last:pb-0"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="font-medium text-slate-800">{item.q}</span>
                    <span className="text-slate-400 group-open:rotate-90 transition-transform">
                      ›
                    </span>
                  </summary>
                  <p className="mt-1.5 text-slate-600 leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Contact ─────────────────────────────────────────────────── */}
        <section id="contact" className="py-10 lg:py-14 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-900 text-slate-50 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div className="flex-1 space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl">
                  Need to speak with someone?
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed">
                  If you are arranging a funeral on short notice or have
                  questions before making a decision, please reach out. Every
                  conversation is treated with discretion and compassion.
                </p>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex flex-wrap gap-4">
                    <div>
                      <div className="text-[11px] text-slate-400">
                        Urgent burial line
                      </div>
                      <a
                        href="tel:5166038112"
                        className="font-semibold text-slate-50 hover:text-emerald-300"
                      >
                        (516) 603-8112
                      </a>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400">WhatsApp</div>
                      <a
                        href="https://wa.me/15166038112"
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-slate-50 hover:text-emerald-300"
                      >
                        wa.me/15166038112
                      </a>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400">
                        General inquiries
                      </div>
                      <a
                        href="mailto:info@mi-ny.net"
                        className="font-semibold text-slate-50 hover:text-emerald-300"
                      >
                        info@mi-ny.net
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <form
                className="w-full md:w-80 space-y-3 text-xs"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(
                    "Thank you. Your message has been received. The MI-NY team will follow up shortly."
                  );
                }}
              >
                <div>
                  <label className="block mb-1 text-slate-100">Your name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="e.g., Ahmed Khan"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-slate-100">
                    Email or phone
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="We'll use this to respond"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-slate-100">
                    How can we help?
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="Share as much or as little as you feel comfortable."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-emerald-500 text-slate-900 font-semibold hover:bg-emerald-400"
                >
                  Request a call back
                </button>
                <p className="text-[11px] text-slate-400">
                  We aim to respond the same day, 9am–10pm ET. For emergencies,
                  use the urgent line.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <StickyCart
        selectedIds={selectedPlots}
        dueToday={dueToday}
        totalAllIn={totalAllIn}
        reviewHref={reviewHref}
      />
    </div>
  );
}
