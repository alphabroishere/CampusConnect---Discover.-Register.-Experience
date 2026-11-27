import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  MapPin,
  Sparkles,
  QrCode,
  CheckCircle2,
  Users,
  BellRing,
} from 'lucide-react';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-50 pb-20 pt-14 dark:bg-[#070B14] sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      {/* Ambient background glow + subtle grid */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/15" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm backdrop-blur-sm dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Spring 2026 Campus Season is Live
              <Sparkles className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Discover.{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400">
                Register.
              </span>{' '}
              Experience.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Your campus, your events, your experiences. Discover exciting campus
              events, secure your spot instantly, and never miss what&apos;s happening
              around you.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/events"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-cyan-500 hover:shadow-xl hover:shadow-indigo-500/35"
              >
                Explore Events
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/organizer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                Host an Event
              </Link>
            </div>

            {/* Micro social proof strip */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6 dark:border-white/10">
              <div className="flex items-center -space-x-2">
                {[
                  'from-indigo-500 to-violet-500',
                  'from-cyan-500 to-blue-500',
                  'from-emerald-500 to-teal-500',
                  'from-amber-500 to-orange-500',
                ].map((grad, idx) => (
                  <div
                    key={grad}
                    className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${grad} text-[11px] font-bold text-white ring-2 ring-slate-50 dark:ring-[#070B14]`}
                  >
                    {['AM', 'PN', 'SR', 'KL'][idx]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Trusted by{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  25,000+ students
                </span>{' '}
                across 50+ campus clubs
              </p>
            </div>
          </div>

          {/* Right Mockup Column */}
          <div className="relative lg:col-span-6">
            {/* Soft aura behind mockup */}
            <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-indigo-500/20 via-cyan-500/10 to-violet-500/20 blur-2xl" />

            {/* Main Dashboard / Event Preview Window */}
            <div className="relative rounded-3xl border border-slate-200/90 bg-white/95 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#0E1525]/95 dark:shadow-black/50 sm:p-6">
              {/* Mock Window Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  <span className="ml-2 rounded-md bg-slate-100 px-2.5 py-0.5 font-mono-code text-[11px] font-medium text-slate-500 dark:bg-white/5 dark:text-slate-400">
                    campusconnect.app/events
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Sync
                </span>
              </div>

              {/* Featured Live Event Card Inside Mockup */}
              <div className="mt-5 rounded-2xl border border-indigo-100 bg-gradient-to-br from-slate-50 to-indigo-50/40 p-5 dark:border-indigo-500/20 dark:from-[#131D33] dark:to-[#10182B]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-indigo-600/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
                        Technology • Flagship
                      </span>
                      <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-300">
                        Filling Fast
                      </span>
                    </div>
                    <h2 className="mt-2.5 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                      Hackathon 2026
                    </h2>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-indigo-500" />
                        April 25, 2026
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                        Engineering Innovation Hall
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-right shadow-sm dark:border-white/10 dark:bg-white/5">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      Seats Left
                    </p>
                    <p className="font-mono-code text-base font-bold text-emerald-600 dark:text-emerald-400">
                      25 seats left
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs font-medium">
                    <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
                      <Users className="h-3.5 w-3.5 text-indigo-500" />
                      125 / 150 registered
                    </span>
                    <span className="font-mono-code text-indigo-600 dark:text-indigo-400">
                      83% booked
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                    <div className="relative h-full w-[83%] rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-400">
                      <span className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <QrCode className="h-4 w-4 text-indigo-500" />
                    <span>Instant digital pass included</span>
                  </div>
                  <Link
                    to="/events/hackathon-2026"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                  >
                    Register Now
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Secondary Mini Calendar Strip */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { day: 'APR 15', title: 'TechFest 2026', spots: '24 left' },
                  { day: 'APR 18', title: 'Design Sprint', spots: '12 left' },
                  { day: 'APR 22', title: 'Campus Battle', spots: '28 left' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 transition-colors hover:border-indigo-200 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-indigo-500/30"
                  >
                    <p className="font-mono-code text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                      {item.day}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
                      {item.spots}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Notification Badge (Top Right) */}
            <div className="animate-float-slow absolute -right-2 -top-5 hidden rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#131C31]/95 sm:flex sm:items-center sm:gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <BellRing className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  +4 students joined
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Hackathon 2026 • Just now
                </p>
              </div>
            </div>

            {/* Floating QR Confirmed Badge (Bottom Left) */}
            <div className="animate-float-delayed absolute -bottom-5 -left-3 hidden rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#131C31]/95 sm:flex sm:items-center sm:gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  QR Pass Issued
                </p>
                <p className="font-mono-code text-[11px] text-slate-500 dark:text-slate-400">
                  ID #CC-2026-8492
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
