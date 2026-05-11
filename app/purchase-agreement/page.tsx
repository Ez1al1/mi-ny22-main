"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CostBreakdown from "../components/CostBreakdown";
import {
  PRICE_PER_PLOT  as PLOT_PRICE,
  OPENING_PRICE,
  HEADSTONE_PRICE,
  LIFETIME_CARE_FEE,
  FUNERAL_SERVICES_FEE,
  SATURDAY_SURCHARGE,
  TOTAL_ALL_IN_PER_GRAVE,
} from "@/lib/plots";

type BurialDay = "" | "weekday" | "saturday" | "sundayHoliday";
type BurialDepth = "" | "single" | "double";

export default function PurchaseAgreementPage() {
  // Grave plot is mandatory. Each add-on can be pre-paid upfront, or
  // deferred until time of burial.
  const [prepay, setPrepay] = useState({
    opening: false,
    headstone: false,
    care: false,
    funeral: false,
  });

  // Day and depth remain user choices because they affect scheduling.
  const [burialDay, setBurialDay] = useState<BurialDay>("");
  const [burialDepth, setBurialDepth] = useState<BurialDepth>("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const [acknowledgments, setAcknowledgments] = useState({
    general: false,
    overtime: false,
    noAddOns: false,
    headstoneRules: false,
  });

  const [selectedGraves, setSelectedGraves] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");

  // Pre-populate from main page selections passed via URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const gravesParam = params.get("graves");
    if (gravesParam) {
      setSelectedGraves(gravesParam.split(",").filter(Boolean));
    }
  }, []);

  const numGraves = Math.max(selectedGraves.length, 1);

  // Day-of surcharges only apply if burial opening is being pre-paid here.
  // (If they defer the opening, the day will be chosen at burial time.)
  const burialDayAdjustment = useMemo(() => {
    if (!prepay.opening) return 0;
    if (burialDay === "saturday") return numGraves * SATURDAY_SURCHARGE;
    if (burialDay === "sundayHoliday") return numGraves * OPENING_PRICE; // doubles
    return 0;
  }, [prepay.opening, burialDay, numGraves]);

  const plotSubtotal = numGraves * PLOT_PRICE;
  const prepaidAddOns =
    numGraves *
    ((prepay.opening   ? OPENING_PRICE        : 0) +
     (prepay.headstone ? HEADSTONE_PRICE      : 0) +
     (prepay.care      ? LIFETIME_CARE_FEE    : 0) +
     (prepay.funeral   ? FUNERAL_SERVICES_FEE : 0));

  const dueAtBurial =
    numGraves *
    ((prepay.opening   ? 0 : OPENING_PRICE) +
     (prepay.headstone ? 0 : HEADSTONE_PRICE) +
     (prepay.care      ? 0 : LIFETIME_CARE_FEE) +
     (prepay.funeral   ? 0 : FUNERAL_SERVICES_FEE));

  const dueToday  = plotSubtotal + prepaidAddOns + burialDayAdjustment;
  const total     = dueToday; // backward-compatible alias for any leftover refs
  const totalAllIn = numGraves * TOTAL_ALL_IN_PER_GRAVE + burialDayAdjustment;

  // Burial day/depth only required when pre-paying the opening — otherwise
  // those are chosen at burial time.
  const isBurialComplete =
    !prepay.opening || (burialDay !== "" && burialDepth !== "");

  const allAcknowledged =
    acknowledgments.general &&
    acknowledgments.overtime &&
    acknowledgments.noAddOns &&
    acknowledgments.headstoneRules;

  const isFormComplete =
    formData.fullName.trim() &&
    formData.email.trim() &&
    formData.phone.trim();

  const canSubmit = Boolean(isFormComplete && isBurialComplete && allAcknowledged);

  function updateAcknowledgment<K extends keyof typeof acknowledgments>(
    key: K,
    value: boolean
  ) {
    setAcknowledgments((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit() {
    if (!isFormComplete) {
      alert("Please complete your name, email, and phone number.");
      return;
    }

    if (!isBurialComplete) {
      alert("Please complete the burial details.");
      return;
    }

    if (!allAcknowledged) {
      alert("Please review and accept all required terms.");
      return;
    }

    try {
      const response = await fetch("/api/agreement", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formData,
          graves: selectedGraves,
          numGraves,
          prepay,
          burialDay,
          burialDepth,
          burialDayAdjustment,
          plotSubtotal,
          prepaidAddOns,
          dueToday,
          dueAtBurial,
          totalAllIn,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Something went wrong submitting the form.");
      }

      setReferenceId(result.referenceId || "");
      setSubmitted(true);
    } catch (err) {
      alert(
        err instanceof Error
          ? err.message
          : "Something went wrong submitting the form."
      );
    }
  }

  if (submitted) {
    return (
      <div className="bg-slate-50 text-slate-900 min-h-screen">
        <Header variant="sub" />

        <main className="py-12 sm:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              <p className="inline-flex items-center gap-2 text-[11px] font-medium px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 mb-4 border border-emerald-100">
                Agreement Submitted
              </p>

              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mb-3">
                Thank you
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                Your purchase agreement details have been submitted successfully.
                A cemetery administrator will review your information and follow up
                regarding next steps.
              </p>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 mb-5">
                <div className="text-[11px] uppercase tracking-wide text-emerald-700 font-medium">
                  Reference ID
                </div>
                <div className="text-lg sm:text-xl font-semibold text-slate-900 mt-1">
                  {referenceId}
                </div>
              </div>

              <div className="text-sm text-slate-600 space-y-1">
                <p>
                  <span className="font-semibold text-slate-900">Contact:</span>{" "}
                  MI-NY · Urgent line — (516) 603-8112 · Secondary (516) 445-5549
                </p>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 shadow-sm"
                >
                  Return to Homepage
                </Link>
                <a
                  href="tel:5166038112"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-slate-200 text-sm font-medium text-slate-800 bg-white hover:border-emerald-500 hover:text-emerald-700"
                >
                  Call for Help
                </a>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <Header variant="sub" />

      <section className="border-b border-slate-100 bg-paper">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <p className="inline-flex items-center gap-2 text-[11px] font-medium px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 mb-3 border border-emerald-100">
            Direct agreement page
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 mb-3">
            Purchase agreement
          </h1>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-3xl">
            Review your selections, accept the terms, and we'll handle the
            rest. No payment is taken on this page — final pricing is confirmed
            by our team before any transaction.
          </p>
        </div>
      </section>

      <main className="py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-10">
          <div className="space-y-6">

            {/* Selected graves — pre-populated from main page */}
            {selectedGraves.length > 0 && (
              <section className="bg-emerald-50 border border-emerald-200 rounded-3xl p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">Graves selected from main page</h2>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      {selectedGraves.length} {selectedGraves.length === 1 ? "grave" : "graves"} pre-filled from your selection. Pre-pay any add-on services now, or settle them at burial.
                    </p>
                  </div>
                  <Link href="/#plots" className="text-[11px] text-emerald-700 hover:underline shrink-0">
                    ← Edit selection
                  </Link>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedGraves.map((g) => (
                    <span key={g} className="inline-flex items-center px-2.5 py-1 rounded-full bg-white border border-emerald-300 text-emerald-800 text-xs font-medium">
                      {g}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section className="space-y-2">
              <CostBreakdown numGraves={numGraves} compact={false} />
            </section>

            <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm">
              <h2 className="text-xl font-semibold tracking-tight text-slate-900 mb-2">
                1. Your payment today
              </h2>
              <p className="text-xs text-slate-600 mb-4">
                The grave plot is required at reservation. Burial, headstone,
                lifetime care, and funeral services can be pre-paid here, or
                paid at the time of burial — your choice.
              </p>

              {/* Required: grave plot */}
              <div className="flex items-start justify-between gap-4 rounded-2xl border border-emerald-300 bg-emerald-50/60 p-4 mb-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 rounded-full bg-emerald-700 text-white items-center justify-center text-[10px]">
                    ✓
                  </span>
                  <div>
                    <div className="font-semibold text-slate-900">
                      Grave plot
                    </div>
                    <div className="text-slate-500 text-xs">
                      Permanent allocation · required at reservation
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-slate-700 text-xs">
                    ${PLOT_PRICE.toLocaleString()} × {numGraves}
                  </div>
                  <div className="font-semibold text-slate-900">
                    ${plotSubtotal.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Deferrable services with pre-pay toggles */}
              <div className="space-y-2">
                {[
                  {
                    key: "opening" as const,
                    name: "Burial / opening services",
                    each: OPENING_PRICE,
                    desc: "Grave opening & closing. Single or double depth.",
                  },
                  {
                    key: "headstone" as const,
                    name: "Standard headstone",
                    each: HEADSTONE_PRICE,
                    desc: "Foundation + up to 90 characters inscription.",
                  },
                  {
                    key: "care" as const,
                    name: "Lifetime care",
                    each: LIFETIME_CARE_FEE,
                    desc: "Landscaping & grave upkeep in perpetuity.",
                  },
                  {
                    key: "funeral" as const,
                    name: "Funeral services package",
                    each: FUNERAL_SERVICES_FEE,
                    desc: "Ghusl, transport, imam, paperwork.",
                  },
                ].map((s) => {
                  const checked = prepay[s.key];
                  return (
                    <label
                      key={s.key}
                      className={
                        "flex items-start gap-3 rounded-2xl border p-4 cursor-pointer transition " +
                        (checked
                          ? "border-emerald-300 bg-emerald-50/60"
                          : "border-slate-200 hover:border-slate-300 bg-white")
                      }
                    >
                      <input
                        type="checkbox"
                        className="mt-1 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        checked={checked}
                        onChange={() =>
                          setPrepay((p) => ({ ...p, [s.key]: !p[s.key] }))
                        }
                      />
                      <div className="flex-1 min-w-0 flex items-start justify-between gap-4">
                        <div>
                          <div className="font-semibold text-slate-900">
                            {s.name}{" "}
                            <span
                              className={
                                "ml-1 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border " +
                                (checked
                                  ? "bg-emerald-700 text-white border-emerald-700"
                                  : "bg-slate-100 text-slate-600 border-slate-200")
                              }
                            >
                              {checked ? "Pre-paying now" : "Pay at burial"}
                            </span>
                          </div>
                          <div className="text-slate-500 text-xs mt-0.5">
                            {s.desc}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-slate-700 text-xs">
                            ${s.each.toLocaleString()} × {numGraves}
                          </div>
                          <div
                            className={
                              "font-semibold " +
                              (checked ? "text-emerald-700" : "text-slate-400")
                            }
                          >
                            ${(s.each * numGraves).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Burial day & depth — only required if pre-paying the opening */}
              {prepay.opening && (
                <div className="mt-6 grid md:grid-cols-2 gap-4 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="md:col-span-2 text-[11px] text-slate-600">
                    <span className="font-semibold text-slate-800">
                      Schedule details:
                    </span>{" "}
                    Required because you are pre-paying the burial opening.
                  </div>
                  <div>
                    <label className="block mb-1.5 text-xs font-medium text-slate-700">
                      Burial depth
                    </label>
                    <select
                      value={burialDepth}
                      onChange={(e) =>
                        setBurialDepth(e.target.value as BurialDepth)
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                    >
                      <option value="">Select burial depth</option>
                      <option value="single">Single depth (same fee)</option>
                      <option value="double">Double depth (same fee)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-1.5 text-xs font-medium text-slate-700">
                      Burial day
                    </label>
                    <select
                      value={burialDay}
                      onChange={(e) => setBurialDay(e.target.value as BurialDay)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                    >
                      <option value="">Select burial day</option>
                      <option value="weekday">
                        Monday–Friday (no surcharge)
                      </option>
                      <option value="saturday">
                        Saturday (+$700 per grave)
                      </option>
                      <option value="sundayHoliday">
                        Sunday / Holiday (opening fee doubled)
                      </option>
                    </select>
                  </div>
                </div>
              )}
            </section>

            <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm">
              <h2 className="text-xl font-semibold tracking-tight text-slate-900 mb-4">
                2. Important restrictions
              </h2>

              <div className="space-y-4 text-sm">
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
                  <div className="font-semibold text-slate-900">No add-ons at burial</div>
                  <p className="mt-1 text-slate-600 leading-relaxed">
                    Services cannot be changed or added at the time of burial under
                    any circumstances.
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <div className="font-semibold text-slate-900">Overtime charges</div>
                  <p className="mt-1 text-slate-600 leading-relaxed">
                    Saturday overtime begins after 12:00 PM at $300 per hour. Delays,
                    including late arrival of the deceased, may result in additional
                    charges.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-semibold text-slate-900">Headstone rules</div>
                  <p className="mt-1 text-slate-600 leading-relaxed">
                    No ledger stones. One headstone per grave. Wording only. Maximum
                    90 total characters.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm">
              <h2 className="text-xl font-semibold tracking-tight text-slate-900 mb-4">
                3. Agreement details
              </h2>

              <div className="max-h-[420px] overflow-y-auto rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-4 text-sm text-slate-600 leading-relaxed">
                <p>
                  <span className="font-semibold text-slate-900">Grave Purchase:</span>{" "}
                  The price per grave is $6,000 and is the only amount required
                  at the time of reservation. Twenty-five percent of each plot
                  sale is allocated to a perpetual care fund for ongoing
                  cemetery maintenance.
                </p>

                <p>
                  <span className="font-semibold text-slate-900">Deferrable Services:</span>{" "}
                  Burial / opening ($2,000), standard headstone ($4,000),
                  lifetime care ($1,000), and the funeral services package
                  ($4,000) may be pre-paid at the time of grave reservation, or
                  settled at the time of burial — at the family's discretion.
                  Pre-payment locks in current pricing. The full all-in cost
                  per grave is $18,000.
                </p>

                <p>
                  <span className="font-semibold text-slate-900">Burial Pricing:</span>{" "}
                  Grave opening and closing is $2,000 regardless of single or double
                  depth burial. Saturday burial adds $700. Sunday and holiday burial
                  pricing is double the standard burial fee.
                </p>

                <p>
                  <span className="font-semibold text-slate-900">Lifetime Care Fee:</span>{" "}
                  A one-time lifetime care fee of $1,000 covers ongoing maintenance,
                  landscaping, and grave upkeep in perpetuity.
                </p>

                <p>
                  <span className="font-semibold text-slate-900">Saturday Overtime:</span>{" "}
                  Overtime begins after 12:00 PM on Saturdays and is charged at $300
                  per hour. The latest Saturday burial time is 3:00 PM unless
                  approved in advance for religious accommodation.
                </p>

                <p>
                  <span className="font-semibold text-slate-900">Headstone Package:</span>{" "}
                  The standard headstone package is $4,000 and includes one
                  headstone, foundation, and up to 90 characters of inscription.
                </p>

                <p>
                  <span className="font-semibold text-slate-900">Headstone Restrictions:</span>{" "}
                  No ledgers are allowed on top of the grave. Only one headstone is
                  allowed per grave. The only permitted customization is wording,
                  limited to 90 total characters.
                </p>

                <p>
                  <span className="font-semibold text-slate-900">Maximum Headstone Size:</span>{" "}
                  36 inches wide, 42 inches high including base, and 12 inches deep.
                </p>

                <p>
                  <span className="font-semibold text-slate-900">No Add-Ons:</span>{" "}
                  Additional requests must be approved in advance. No add-ons or
                  service changes are allowed at the time of burial.
                </p>

                <p>
                  <span className="font-semibold text-slate-900">Contact:</span>{" "}
                  MI-NY · Urgent line — (516) 603-8112 · Secondary (516) 445-5549
                </p>
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm">
              <h2 className="text-xl font-semibold tracking-tight text-slate-900 mb-4">
                4. Purchaser information
              </h2>

              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Full name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />

                <input
                  type="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />

                <input
                  type="tel"
                  placeholder="Phone number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm">
              <h2 className="text-xl font-semibold tracking-tight text-slate-900 mb-4">
                5. Review and accept
              </h2>

              <div className="space-y-3 text-sm">
                <label className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                  <input
                    type="checkbox"
                    checked={acknowledgments.general}
                    onChange={(e) => updateAcknowledgment("general", e.target.checked)}
                    className="mt-1"
                  />
                  <span className="text-slate-700">
                    I have read and agree to the pricing, terms, and restrictions listed above.
                  </span>
                </label>

                <label className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                  <input
                    type="checkbox"
                    checked={acknowledgments.overtime}
                    onChange={(e) => updateAcknowledgment("overtime", e.target.checked)}
                    className="mt-1"
                  />
                  <span className="text-slate-700">
                    I understand that overtime charges of $300 per hour may apply if there are delays.
                  </span>
                </label>

                <label className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                  <input
                    type="checkbox"
                    checked={acknowledgments.noAddOns}
                    onChange={(e) => updateAcknowledgment("noAddOns", e.target.checked)}
                    className="mt-1"
                  />
                  <span className="text-slate-700">
                    I understand that no add-ons or service changes are allowed at the time of burial.
                  </span>
                </label>

                <label className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                  <input
                    type="checkbox"
                    checked={acknowledgments.headstoneRules}
                    onChange={(e) => updateAcknowledgment("headstoneRules", e.target.checked)}
                    className="mt-1"
                  />
                  <span className="text-slate-700">
                    I understand that only one headstone is allowed, no ledgers are permitted,
                    and inscription wording is limited to 90 characters.
                  </span>
                </label>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                  className={
                    "inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold transition shadow-sm " +
                    (canSubmit
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "bg-slate-300 text-slate-500 cursor-not-allowed")
                  }
                >
                  Submit Agreement
                </button>

                <a
                  href="tel:5166038112"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-slate-200 text-sm font-medium text-slate-800 bg-white hover:border-emerald-500 hover:text-emerald-700"
                >
                  Call for help
                </a>
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="bg-slate-900 text-slate-50 rounded-3xl p-5 shadow-sm">
              <div className="text-sm font-semibold mb-1">Pricing summary</div>
              <p className="text-[11px] text-slate-300 mb-3">
                Pre-paid services are due today. Anything deferred is settled at
                burial.
              </p>

              {selectedGraves.length > 0 && (
                <div className="mb-3 pb-3 border-b border-slate-700">
                  <div className="text-[10px] uppercase tracking-wide text-slate-400 mb-1.5">
                    Selected graves
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {selectedGraves.map((g) => (
                      <span
                        key={g}
                        className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-700 text-slate-200 text-[10px]"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">
                    Grave plot · {numGraves} × ${PLOT_PRICE.toLocaleString()}
                  </span>
                  <span>${plotSubtotal.toLocaleString()}</span>
                </div>

                {prepay.opening && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">
                      Burial / opening · {numGraves} × ${OPENING_PRICE.toLocaleString()}
                    </span>
                    <span>
                      ${(numGraves * OPENING_PRICE).toLocaleString()}
                    </span>
                  </div>
                )}
                {prepay.headstone && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">
                      Headstone · {numGraves} × ${HEADSTONE_PRICE.toLocaleString()}
                    </span>
                    <span>
                      ${(numGraves * HEADSTONE_PRICE).toLocaleString()}
                    </span>
                  </div>
                )}
                {prepay.care && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">
                      Lifetime care · {numGraves} × ${LIFETIME_CARE_FEE.toLocaleString()}
                    </span>
                    <span>
                      ${(numGraves * LIFETIME_CARE_FEE).toLocaleString()}
                    </span>
                  </div>
                )}
                {prepay.funeral && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">
                      Funeral services · {numGraves} × ${FUNERAL_SERVICES_FEE.toLocaleString()}
                    </span>
                    <span>
                      ${(numGraves * FUNERAL_SERVICES_FEE).toLocaleString()}
                    </span>
                  </div>
                )}

                {burialDay === "saturday" && burialDayAdjustment > 0 && (
                  <div className="flex items-center justify-between text-amber-200">
                    <span>
                      Saturday surcharge · {numGraves} × $
                      {SATURDAY_SURCHARGE.toLocaleString()}
                    </span>
                    <span>${burialDayAdjustment.toLocaleString()}</span>
                  </div>
                )}

                {burialDay === "sundayHoliday" && burialDayAdjustment > 0 && (
                  <div className="flex items-center justify-between text-amber-200">
                    <span>Sunday / holiday opening fee doubled</span>
                    <span>+${burialDayAdjustment.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-700 my-4" />

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-100">Due today</span>
                  <span className="text-lg font-semibold text-emerald-400">
                    ${dueToday.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Estimated at burial</span>
                  <span className="font-medium">
                    ${dueAtBurial.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 mt-1 border-t border-dashed border-slate-700 text-slate-400">
                  <span>Total all-in</span>
                  <span className="font-semibold">
                    ${totalAllIn.toLocaleString()}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-slate-300">
                Burial day & funeral home arrangements not pre-paid will be
                confirmed at the time of burial. Saturday overtime begins after
                12:00 PM at $300 per hour.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm text-xs">
              <div className="text-sm font-semibold text-slate-900 mb-2">
                Need help right away?
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                If your family is arranging a burial urgently or needs help
                understanding the process, please call us directly.
              </p>
              <a
                href="tel:5166038112"
                className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-full bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 shadow-sm"
              >
                Call (516) 603-8112
              </a>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}