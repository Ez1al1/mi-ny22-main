"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import IslamicPattern from "../components/IslamicPattern";
import { PLOTS } from "@/lib/plots";

/**
 * Visitor-facing search.
 *
 * In production this should hit a real database with PII protections:
 *   - search by reference ID without auth (returns map pin only)
 *   - search by name only after a family member has opted in
 *
 * For now we search the static PLOTS data — only "occupied" plots with
 * sample initials are searchable.
 */
export default function FindAGravePage() {
  const [q, setQ] = useState("");

  const occupied = useMemo(
    () => PLOTS.filter((p) => p.status === "occupied"),
    []
  );

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return occupied;
    return occupied.filter((p) => {
      const name = (p.occupant?.nameInitials ?? "").toLowerCase();
      return name.includes(needle) || p.id.toLowerCase().includes(needle);
    });
  }, [occupied, q]);

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen pb-16">
      <Header variant="sub" />

      <section className="bg-paper border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-700 mb-2">
            Find a grave
          </p>
          <h1 className="font-display text-3xl sm:text-4xl mb-3">
            Locate a loved one
          </h1>
          <p className="text-sm text-slate-700 leading-relaxed mb-5 max-w-2xl">
            Search by name (initials only, for privacy) or by grave reference.
            We provide a map pin and QR code you can save to your phone for
            your visit.
          </p>

          <label className="block">
            <span className="sr-only">Search by name or grave reference</span>
            <input
              type="search"
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g., M. S. or A1"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm"
            />
          </label>
        </div>
      </section>

      <IslamicPattern />

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          {results.length === 0 ? (
            <p className="text-sm text-slate-600 italic text-center py-10">
              No graves matched. If you believe your loved one is buried here,
              please{" "}
              <a
                href="mailto:info@mi-ny.net"
                className="text-emerald-700 hover:underline"
              >
                contact us
              </a>
              .
            </p>
          ) : (
            results.map((p) => (
              <article
                key={p.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="font-semibold text-slate-900">
                    {p.occupant?.nameInitials ?? "—"}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Section A · Row {p.row} · Grave {p.col}
                    {p.occupant?.passedYear && (
                      <> · Passed {p.occupant.passedYear}</>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Reference: {p.id}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/memorial/${p.id.toLowerCase()}`}
                    className="inline-flex items-center px-3 py-1.5 rounded-full border border-emerald-300 text-emerald-700 text-xs font-medium hover:bg-emerald-50"
                  >
                    Memorial page →
                  </Link>
                  <a
                    href={`https://maps.google.com/?q=Roslyn+Cemetery+Greenvale+NY+grave+${p.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-medium hover:bg-emerald-800"
                  >
                    Open map
                  </a>
                </div>
              </article>
            ))
          )}

          <p className="text-[11px] text-slate-500 mt-4 leading-relaxed">
            <strong>Privacy:</strong> Only initials are publicly visible. To
            request a private memorial page with full name, photo, and family
            messages, the next-of-kin can email us with verification.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
