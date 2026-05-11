import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import IslamicPattern from "../components/IslamicPattern";

export const metadata = {
  title: "Immediate help · MI-NY",
  description:
    "Quick guidance for families arranging a Muslim burial on short notice at Roslyn Cemetery.",
};

/**
 * Dedicated landing for families in acute grief.
 * Different funnel than the planning experience — no marketing content,
 * no testimonials, no selector first. Just contact, what to do, what
 * happens next.
 */
export default function UrgentPage() {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen pb-12">
      <Header variant="sub" />

      <section className="bg-slate-900 text-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="inline-flex items-center gap-2 text-[11px] font-medium px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 mb-4 border border-emerald-500/30">
            Immediate need
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl mb-4">
            We are with you. Take a breath.
          </h1>
          <p className="text-slate-200 text-base leading-relaxed mb-6">
            If a loved one has just passed, the most important thing is to
            reach a human who can help coordinate the next steps. Please call
            or message us first — paperwork can follow.
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            <a
              href="tel:5165551212"
              className="rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-4 font-semibold text-center"
            >
              <span className="block text-[11px] opacity-80 font-medium">
                Urgent line · 24/7 priority
              </span>
              <span className="block text-lg font-display">
                Call (516) 555-1212
              </span>
            </a>
            <a
              href="https://wa.me/15165551212?text=Asalamu%20Alaikum%20-%20we%20need%20urgent%20help%20arranging%20a%20burial"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-[#25D366] hover:bg-[#1ebd5b] text-white px-5 py-4 font-semibold text-center"
            >
              <span className="block text-[11px] opacity-80 font-medium">
                Quickest if you don't want to talk yet
              </span>
              <span className="block text-lg font-display">
                Message us on WhatsApp
              </span>
            </a>
          </div>
        </div>
      </section>

      <IslamicPattern />

      <section className="py-10 lg:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
            <h2 className="font-display text-xl sm:text-2xl text-slate-900 mb-3">
              What to do in the next few hours
            </h2>
            <ol className="text-sm text-slate-700 leading-relaxed list-decimal pl-4 space-y-2">
              <li>
                <strong>Ensure the body is secured</strong> at the hospital or
                home. The doctor or hospital will issue a death pronouncement.
              </li>
              <li>
                <strong>Call us</strong> on the urgent line. We'll coordinate
                with the cemetery and a Muslim funeral home.
              </li>
              <li>
                <strong>Notify your masjid</strong> for janazah prayer
                scheduling. We can recommend masjids if needed.
              </li>
              <li>
                <strong>Ghusl preparation</strong> can be arranged at a partner
                facility or your masjid. We'll connect you.
              </li>
              <li>
                <strong>Bring identification</strong> (deceased's ID, your ID,
                and any existing documentation) when you can.
              </li>
            </ol>
          </div>

          <div className="rounded-3xl bg-amber-50 border border-amber-200 p-5 sm:p-6">
            <h3 className="font-semibold text-slate-900 text-sm mb-2">
              Islamic burial timing
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Islamic tradition prefers burial as soon as possible after death.
              In Nassau County, this is usually achievable within 24–48 hours.
              Saturday burials are possible but carry a surcharge ($700);
              Sunday and holiday burials carry doubled opening fees.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <Link
              href="/directory"
              className="rounded-2xl bg-white border border-slate-200 p-4 hover:border-emerald-600 hover:shadow-md transition"
            >
              <div className="font-semibold text-slate-900 mb-1">
                Masjid &amp; funeral home directory →
              </div>
              <p className="text-slate-600 text-xs">
                Find a Muslim funeral home or local masjid in your area.
              </p>
            </Link>
            <Link
              href="/#plots"
              className="rounded-2xl bg-white border border-slate-200 p-4 hover:border-emerald-600 hover:shadow-md transition"
            >
              <div className="font-semibold text-slate-900 mb-1">
                Choose a grave →
              </div>
              <p className="text-slate-600 text-xs">
                When you are ready, select a grave and our team will confirm
                availability immediately.
              </p>
            </Link>
          </div>

          <p className="text-xs text-slate-500 text-center">
            For non-emergency questions, please use the{" "}
            <Link href="/" className="text-emerald-700 hover:underline">
              main contact form
            </Link>
            .
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
