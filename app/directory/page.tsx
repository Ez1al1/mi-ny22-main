import Header from "../components/Header";
import Footer from "../components/Footer";
import IslamicPattern from "../components/IslamicPattern";

export const metadata = {
  title: "Masjid & funeral home directory · MI-NY",
  description:
    "Trusted Muslim funeral homes, masjids, and ghusl facilities serving the New York tri-state area.",
};

interface Entry {
  name: string;
  type: "Funeral home" | "Masjid" | "Ghusl facility";
  area: string;
  phone?: string;
  address?: string;
  notes?: string;
}

/**
 * Stub data set. In production this should be sourced from a CMS or a
 * vetted JSON file maintained by the MI-NY board. Avoid scraping or
 * importing unverified third-party data — these listings carry an
 * implicit endorsement.
 */
const DIRECTORY: Entry[] = [
  {
    name: "Al-Rayyan Muslim Funeral Services",
    type: "Funeral home",
    area: "Queens / Long Island",
    phone: "(718) 555-0142",
    notes: "Full ghusl, kafan, transport. Familiar with Roslyn protocols.",
  },
  {
    name: "Janazah Care of NY",
    type: "Funeral home",
    area: "Brooklyn",
    phone: "(347) 555-0117",
    notes: "Multi-lingual: Urdu, Arabic, Bengali staff.",
  },
  {
    name: "Islamic Center of Long Island (ICLI)",
    type: "Masjid",
    area: "Westbury, NY",
    address: "835 Brush Hollow Rd, Westbury",
    phone: "(516) 333-3495",
    notes: "Janazah prayer coordination available.",
  },
  {
    name: "Hillside Islamic Center",
    type: "Masjid",
    area: "New Hyde Park, NY",
    phone: "(516) 358-1747",
    notes: "Close to Roslyn Cemetery.",
  },
  {
    name: "Masjid Hamza",
    type: "Masjid",
    area: "Valley Stream, NY",
    phone: "(516) 561-9530",
  },
  {
    name: "ICLI Ghusl Facility",
    type: "Ghusl facility",
    area: "Westbury, NY",
    notes: "By appointment via the masjid office.",
  },
];

function Badge({ type }: { type: Entry["type"] }) {
  const colorMap = {
    "Funeral home": "bg-amber-50 text-amber-800 border-amber-200",
    "Masjid":         "bg-emerald-50 text-emerald-800 border-emerald-200",
    "Ghusl facility": "bg-sky-50 text-sky-800 border-sky-200",
  };
  return (
    <span
      className={
        "inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-medium " +
        colorMap[type]
      }
    >
      {type}
    </span>
  );
}

export default function DirectoryPage() {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen pb-16">
      <Header variant="sub" />

      <section className="bg-paper border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-700 mb-2">
            Directory
          </p>
          <h1 className="font-display text-3xl sm:text-4xl mb-3">
            Masjids, funeral homes &amp; ghusl facilities
          </h1>
          <p className="text-sm text-slate-700 max-w-2xl leading-relaxed">
            Curated, community-vetted partners across the New York tri-state
            area. These organizations operate independently of MI-NY; we share
            them as a starting point for families. If you'd like your
            organization listed, please{" "}
            <a
              href="mailto:info@mi-ny.net"
              className="text-emerald-700 hover:underline"
            >
              contact us
            </a>
            .
          </p>
        </div>
      </section>

      <IslamicPattern />

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          {DIRECTORY.map((entry) => (
            <article
              key={entry.name}
              className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row gap-3 sm:items-start sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h2 className="font-semibold text-slate-900 text-sm">
                    {entry.name}
                  </h2>
                  <Badge type={entry.type} />
                </div>
                <p className="text-xs text-slate-600">
                  {entry.area}
                  {entry.address && <> · {entry.address}</>}
                </p>
                {entry.notes && (
                  <p className="text-[11px] text-slate-500 mt-1">{entry.notes}</p>
                )}
              </div>
              <div className="shrink-0 flex items-center gap-2">
                {entry.phone && (
                  <a
                    href={`tel:${entry.phone.replace(/[^0-9]/g, "")}`}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-medium hover:bg-emerald-800"
                  >
                    Call {entry.phone}
                  </a>
                )}
              </div>
            </article>
          ))}

          <p className="text-[11px] text-slate-500 mt-4 leading-relaxed">
            <strong>Disclaimer:</strong> Phone numbers and details should be
            verified before relying on them in an emergency. MI-NY is not
            responsible for the services or pricing of third-party providers
            listed here.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
