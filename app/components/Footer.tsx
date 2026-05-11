import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs text-slate-600">
        <div>
          <div className="font-display font-semibold text-slate-900 text-base mb-1.5">
            Markaz e Islami NY
          </div>
          <p className="leading-relaxed">
            A non-profit project providing a Sharia-aligned section at the
            historic Roslyn Cemetery, in service of our Muslim community in the
            New York tri-state area.
          </p>
        </div>

        <div>
          <div className="font-semibold text-slate-900 mb-2">Cemetery</div>
          <p className="leading-relaxed">
            Roslyn Cemetery
            <br />
            2251 Northern Blvd. (25A)
            <br />
            Greenvale, NY 11548
          </p>
          <p className="mt-2 text-[11px] text-slate-500">
            12-acre historic rural cemetery, est. ca. 1860. On the National
            Register of Historic Places. Non-denominational; operated on a
            non-profit basis by the Roslyn Presbyterian Church.
          </p>
        </div>

        <div>
          <div className="font-semibold text-slate-900 mb-2">MI-NY contact</div>
          <ul className="space-y-1.5">
            <li>
              <a href="tel:5166038112" className="hover:text-emerald-700">
                Urgent line · (516) 603-8112
              </a>
            </li>
            <li>
              <a href="tel:5164455549" className="hover:text-emerald-700">
                Secondary · (516) 445-5549
              </a>
            </li>
            <li>
              <a href="mailto:info@mi-ny.net" className="hover:text-emerald-700">
                info@mi-ny.net
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/15166038112"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-700"
              >
                WhatsApp · (516) 603-8112
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="font-semibold text-slate-900 mb-2">Quick links</div>
          <ul className="space-y-1.5">
            <li>
              <Link href="/" className="hover:text-emerald-700">Home</Link>
            </li>
            <li>
              <Link href="/directory" className="hover:text-emerald-700">
                Masjid & funeral directory
              </Link>
            </li>
            <li>
              <Link href="/find-a-grave" className="hover:text-emerald-700">
                Find a grave
              </Link>
            </li>
            <li>
              <Link href="/urgent" className="hover:text-emerald-700">
                Immediate-need help
              </Link>
            </li>
            <li>
              <Link href="/purchase-agreement" className="hover:text-emerald-700">
                Purchase agreement
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div>© {year} Markaz e Islami New York · Non-profit organization.</div>
          <div>MI-NY.net · A community service in trust (amanah).</div>
        </div>
      </div>
    </footer>
  );
}
