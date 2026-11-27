import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CalendarDays,
  Users,
  Sparkles,
} from 'lucide-react';
import { ORGANIZER_CHART_DATA, ORGANIZER_PARTICIPANTS } from '../../data/mockData';

export function OrganizerSection() {
  const maxVal = Math.max(...ORGANIZER_CHART_DATA.map((d) => d.value));

  return (
    <section className="border-y border-slate-200/80 bg-white py-20 dark:border-white/10 dark:bg-[#0B1120] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 text-xs font-semibold text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              For Clubs &amp; Organizers
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Turn Your Event Into an Experience.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Create events, manage registrations, monitor capacity, communicate with
              participants, and track attendance from one powerful dashboard.
            </p>

            <div className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {[
                'Publish branded event pages in under 2 minutes',
                'Export participant rosters & trigger instant announcements',
                'Scan QR passes at the door with real-time attendance analytics',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/organizer"
                className="group inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                Start Organizing
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Dashboard Preview */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl border border-slate-200/90 bg-slate-50/90 p-5 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#0F172A] dark:shadow-black/50 sm:p-6">
              {/* Top Dashboard Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/10">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Organizer Workspace
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    ACM Student Chapter Console
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Event Status: Live &amp; Accepting
                </span>
              </div>

              {/* KPI Row */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[11px] font-medium">Total Registrations</span>
                    <Users className="h-3.5 w-3.5 text-indigo-500" />
                  </div>
                  <p className="mt-1.5 font-mono-code text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    1,284
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    +18% this week
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[11px] font-medium">Available Seats</span>
                    <BarChart3 className="h-3.5 w-3.5 text-cyan-500" />
                  </div>
                  <p className="mt-1.5 font-mono-code text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    61
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    Across 3 active events
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[11px] font-medium">Upcoming Events</span>
                    <CalendarDays className="h-3.5 w-3.5 text-violet-500" />
                  </div>
                  <p className="mt-1.5 font-mono-code text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    4
                  </p>
                  <p className="mt-0.5 text-[11px] text-indigo-600 dark:text-indigo-400">
                    Next: Apr 15
                  </p>
                </div>
              </div>

              {/* Graph + Participant List */}
              <div className="mt-4 grid gap-4 md:grid-cols-12">
                {/* Registration Graph */}
                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03] md:col-span-6">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      Registration Velocity
                    </p>
                    <span className="text-[11px] text-slate-400">Last 7 days</span>
                  </div>
                  <div className="mt-5 flex h-32 items-end justify-between gap-2">
                    {ORGANIZER_CHART_DATA.map((bar) => {
                      const heightPct = Math.round((bar.value / maxVal) * 100);
                      return (
                        <div key={bar.day} className="group/bar flex flex-1 flex-col items-center gap-1.5">
                          <div className="relative flex h-24 w-full items-end justify-center">
                            <div
                              className="w-full max-w-[24px] rounded-t-lg bg-gradient-to-t from-indigo-600 to-cyan-400 transition-all duration-300 group-hover/bar:from-indigo-500 group-hover/bar:to-emerald-400"
                              style={{ height: `${heightPct}%` }}
                              title={`${bar.day}: ${bar.value} registrations`}
                            />
                          </div>
                          <span className="font-mono-code text-[10px] text-slate-500 dark:text-slate-400">
                            {bar.day}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Participant List */}
                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03] md:col-span-6">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      Recent Participants
                    </p>
                    <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                      Live Feed
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {ORGANIZER_PARTICIPANTS.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 dark:border-white/5 dark:bg-white/[0.02]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                            {p.name}
                          </p>
                          <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                            {p.dept} • {p.time}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            p.status === 'Checked In'
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              : 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                          }`}
                        >
                          {p.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
