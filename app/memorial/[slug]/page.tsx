import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import IslamicPattern from "../../components/IslamicPattern";
import { PLOTS } from "@/lib/plots";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Memorial page (stub).
 * In production: store opt-in user-submitted content in a database, allow
 * the family to add a photo, dua, and accept dua submissions from
 * visitors. Always require next-of-kin verification before publishing.
 */
export default async function MemorialPage({ params }: PageProps) {
  const { slug } = await params;
  const plot = PLOTS.find((p) => p.id.toLowerCase() === slug.toLowerCase());
  if (!plot || plot.status !== "occupied") notFound();

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen pb-16">
      <Header variant="sub" />

      <section className="bg-paper border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 text-center">
          <p className="font-display text-2xl text-emerald-800 mb-1">
            إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ
          </p>
          <p className="text-xs text-slate-500 italic mb-6">
            "Indeed we belong to Allah, and indeed to Him we shall return."
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-slate-900 mb-2">
            {plot.occupant?.nameInitials ?? "—"}
          </h1>
          <p className="text-sm text-slate-600">
            {plot.occupant?.passedYear && <>Passed {plot.occupant.passedYear}</>}
          </p>
          <p className="text-[11px] text-slate-400 mt-2">
            Roslyn Cemetery · Section A · Row {plot.row}, Grave {plot.col}
          </p>
        </div>
      </section>

      <IslamicPattern />

      <section className="py-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
            <h2 className="font-display text-xl text-slate-900 mb-2">Dua</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              May Allah grant the deceased a wide and noble grave, forgive
              their shortcomings, and reunite them with their loved ones in
              Jannah. Ameen.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
            <h3 className="font-semibold text-slate-900 text-sm mb-2">
              Leave a dua for the family
            </h3>
            <p className="text-xs text-slate-600 mb-3">
              Messages are reviewed before publication out of respect for the
              family.
            </p>
            <form
              className="space-y-3 text-sm"
              action="#"
              /* TODO: POST to /api/memorial/[slug]/dua */
            >
              <input
                type="text"
                placeholder="Your name (or 'Anonymous')"
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
              <textarea
                rows={3}
                placeholder="A short dua or memory…"
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
              <button
                type="submit"
                className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
              >
                Submit dua
              </button>
            </form>
          </div>

          <div className="text-center text-xs text-slate-500">
            <Link href="/find-a-grave" className="text-emerald-700 hover:underline">
              ← Back to search
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
