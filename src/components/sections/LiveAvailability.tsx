import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Radio, ShieldCheck, ArrowRight, RefreshCw, UserPlus } from 'lucide-react';

const CAPACITY = 150;
const BASE_REGISTERED = 125;

export function LiveAvailability() {
  const [registered, setRegistered] = useState(BASE_REGISTERED);
  const [pulseUpdate, setPulseUpdate] = useState(false);
  const [lastUpdatedText, setLastUpdatedText] = useState('Synced 2s ago');

  const available = CAPACITY - registered;
  const bookedPercent = Math.round((registered / CAPACITY) * 100);

  // Subtle live ticker pulse so the card visibly breathes like a real-time feed
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseUpdate(true);
      setLastUpdatedText('Live verified just now');
      const timer = setTimeout(() => setPulseUpdate(false), 700);
      return () => clearTimeout(timer);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSimulateRegistration = () => {
    setPulseUpdate(true);
    setRegistered((prev) => (prev >= CAPACITY - 2 ? BASE_REGISTERED : prev + 1));
    setLastUpdatedText('Seat locked instantaneously');
    setTimeout(() => setPulseUpdate(false), 650);
  };

  return (
    <section className="relative overflow-hidden border-y border-slate-200/80 bg-white py-20 dark:border-white/10 dark:bg-[#0B1120] sm:py-24">
      <div className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              Live Seat Engine
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Never Guess If There&apos;s a Seat.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              See live seat availability before you register. CampusConnect keeps
              participant counts accurate and prevents over-registration.
            </p>

            <div className="mt-6 space-y-3">
              {[
                'Atomic seat locking prevents double-booking during peak drops',
                'Automatic waitlist activation the moment capacity hits 100%',
                'Instant sync across mobile, web, and organizer check-in scanners',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSimulateRegistration}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-all hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25 cursor-pointer"
              >
                <UserPlus className="h-4 w-4" />
                Simulate Live Booking
              </button>
              <Link
                to="/events/hackathon-2026"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                View Hackathon 2026
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Live Availability Widget */}
          <div className="lg:col-span-7">
            <div
              className={`relative rounded-3xl border bg-slate-50/90 p-6 shadow-xl transition-all duration-500 dark:bg-[#111A2E] sm:p-8 ${
                pulseUpdate
                  ? 'border-emerald-400/80 shadow-emerald-500/15 ring-2 ring-emerald-500/20'
                  : 'border-slate-200/90 shadow-slate-900/5 dark:border-white/10 dark:shadow-black/40'
              }`}
            >
              {/* Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-white/10">
                <div>
                  <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Real-Time Capacity Monitor
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    Hackathon 2026
                  </h3>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <span aria-hidden="true">🟢</span>
                  Registration Open
                </div>
              </div>

              {/* 3 Metric Tiles */}
              <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Capacity
                  </p>
                  <p className="mt-1 font-mono-code text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    {CAPACITY}
                  </p>
                </div>

                <div
                  className={`rounded-2xl border bg-white p-4 transition-colors duration-300 dark:bg-white/[0.03] ${
                    pulseUpdate
                      ? 'border-indigo-400 dark:border-indigo-400'
                      : 'border-slate-200/80 dark:border-white/10'
                  }`}
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Registered
                  </p>
                  <p className="mt-1 font-mono-code text-2xl font-bold text-indigo-600 dark:text-indigo-400 sm:text-3xl">
                    {registered}
                  </p>
                </div>

                <div
                  className={`rounded-2xl border bg-white p-4 transition-colors duration-300 dark:bg-white/[0.03] ${
                    pulseUpdate
                      ? 'border-emerald-400 dark:border-emerald-400'
                      : 'border-slate-200/80 dark:border-white/10'
                  }`}
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Available
                  </p>
                  <p className="mt-1 font-mono-code text-2xl font-bold text-emerald-600 dark:text-emerald-400 sm:text-3xl">
                    {available}{' '}
                    <span className="text-sm font-semibold">seats</span>
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="mb-2.5 flex items-center justify-between text-sm font-semibold">
                  <span className="text-slate-700 dark:text-slate-200">
                    Live Booking Progress
                  </span>
                  <span className="font-mono-code text-indigo-600 dark:text-indigo-400">
                    {bookedPercent}% booked
                  </span>
                </div>

                <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                  <div
                    className="relative h-full rounded-full bg-gradient-to-r from-indigo-600 via-cyan-500 to-emerald-500 transition-all duration-500"
                    style={{ width: `${bookedPercent}%` }}
                  >
                    <span className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw
                      className={`h-3.5 w-3.5 text-emerald-500 ${
                        pulseUpdate ? 'animate-spin' : ''
                      }`}
                    />
                    {lastUpdatedText}
                  </span>
                  <span className="font-mono-code">
                    Over-registration lock: ACTIVE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
