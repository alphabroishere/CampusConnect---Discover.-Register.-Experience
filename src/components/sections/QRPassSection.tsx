import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Calendar,
  MapPin,
  Download,
  Smartphone,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { QRCodeSVG } from '../common/QRCodeSVG';

export function QRPassSection() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDemoDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2200);
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 dark:bg-[#070B14] sm:py-24">
      <div className="pointer-events-none absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Ticket Mockup */}
          <div className="order-2 flex justify-center lg:order-1 lg:col-span-6">
            <div className="group relative w-full max-w-md">
              {/* Glow behind ticket */}
              <div className="pointer-events-none absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-indigo-500/25 via-cyan-500/20 to-emerald-500/20 blur-xl transition-opacity duration-300 group-hover:opacity-100" />

              {/* Digital Event Ticket Card */}
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10 transition-transform duration-300 group-hover:-translate-y-1 dark:border-white/15 dark:bg-[#0F172A] dark:shadow-black/50">
                {/* Ticket Header */}
                <div className="relative bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 px-6 py-5 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-cyan-200" />
                      <span className="font-display text-sm font-bold tracking-wide">
                        CampusConnect
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/30 backdrop-blur-sm">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                      Confirmed
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight">
                    Hackathon 2026
                  </h3>
                  <p className="mt-0.5 text-xs text-indigo-100">
                    Official Digital Entry Pass • All-Access Builder Track
                  </p>
                </div>

                {/* Ticket Details Body */}
                <div className="px-6 py-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        Student Name
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                        Aarav Mehta
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        Registration ID
                      </p>
                      <p className="mt-0.5 font-mono-code text-sm font-bold text-indigo-600 dark:text-indigo-400">
                        CC-2026-8492
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        Date
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                        <Calendar className="h-3.5 w-3.5 text-indigo-500" />
                        April 25, 2026
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        Venue
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                        <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                        Innovation Hall
                      </p>
                    </div>
                  </div>
                </div>

                {/* Perforated Divider */}
                <div className="relative flex items-center px-4">
                  <div className="-ml-7 h-6 w-6 rounded-full border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#070B14]" />
                  <div className="mx-2 flex-1 border-t-2 border-dashed border-slate-200 dark:border-white/15" />
                  <div className="-mr-7 h-6 w-6 rounded-full border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#070B14]" />
                </div>

                {/* QR Footer */}
                <div className="flex items-center justify-between gap-4 px-6 pb-6 pt-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm">
                    <QRCodeSVG seed="CC-2026-8492" size={108} />
                  </div>

                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Scan at Venue Gate
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      Present this QR pass on your phone for 2-second check-in.
                    </p>
                    <button
                      type="button"
                      onClick={handleDemoDownload}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-indigo-500/40 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {downloaded ? 'Pass Saved!' : 'Save Pass'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Smartphone className="h-3.5 w-3.5" />
              Instant Digital Pass
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Your Event Pass. Always With You.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Get a digital registration pass with a unique QR code. Download it,
              print it, or use it directly from your phone at event check-in.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/10 dark:bg-[#0F172A]">
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  Offline Ready
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Works even inside crowded auditoriums with spotty campus Wi-Fi.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/10 dark:bg-[#0F172A]">
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  Tamper-Proof ID
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Cryptographically tied to your student profile and verified at entry.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/events"
                className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:from-indigo-500 hover:to-cyan-500"
              >
                Explore Events
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
