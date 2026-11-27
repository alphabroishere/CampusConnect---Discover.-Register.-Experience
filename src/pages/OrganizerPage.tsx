import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, CheckCircle2, Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import { CATEGORIES, ORGANIZER_PARTICIPANTS } from '../data/mockData';

export function OrganizerPage() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Technology');
  const [venue, setVenue] = useState('');
  const [capacity, setCapacity] = useState('120');
  const [createdEvent, setCreatedEvent] = useState<{
    title: string;
    category: string;
    venue: string;
    capacity: string;
  } | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setCreatedEvent({ title, category, venue, capacity });
  };

  return (
    <div className="min-h-[85vh] bg-slate-50 py-14 dark:bg-[#070B14] sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
              Organizer Studio
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Host an Event on CampusConnect
            </h1>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
              Launch an event page with real-time seat tracking and instant QR check-in passes.
            </p>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            View Live Directory
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Quick Event Builder */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#0F172A] lg:col-span-6">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Create New Event
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Fill in your event details to publish instantly.
            </p>

            {createdEvent ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-500/30 dark:bg-emerald-500/10">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-display text-base font-bold">
                    Event Published!
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                  <strong>{createdEvent.title}</strong> ({createdEvent.category}) is ready at{' '}
                  <strong>{createdEvent.venue}</strong> with{' '}
                  <strong>{createdEvent.capacity} seats</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCreatedEvent(null);
                    setTitle('');
                    setVenue('');
                  }}
                  className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white dark:bg-indigo-500 cursor-pointer"
                >
                  Create Another Event
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreate} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Event Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., AI Builders Bootcamp 2026"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#182238] dark:text-white"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Seat Capacity
                    </label>
                    <input
                      type="number"
                      min="10"
                      max="5000"
                      required
                      value={capacity}
                      onChange={(e) => setCapacity(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Venue
                  </label>
                  <input
                    type="text"
                    required
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="e.g., Main Auditorium"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-cyan-500 cursor-pointer"
                >
                  <PlusCircle className="h-4 w-4" />
                  Publish Event
                </button>
              </form>
            )}
          </div>

          {/* Right Live Console Snapshot */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#0F172A]">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Active Event Snapshot
              </h2>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/[0.03]">
                  <Calendar className="h-4 w-4 text-indigo-500" />
                  <p className="mt-2 font-mono-code text-xl font-bold text-slate-900 dark:text-white">4</p>
                  <p className="text-[11px] text-slate-500">Active Events</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/[0.03]">
                  <Users className="h-4 w-4 text-emerald-500" />
                  <p className="mt-2 font-mono-code text-xl font-bold text-slate-900 dark:text-white">1,284</p>
                  <p className="text-[11px] text-slate-500">Registrations</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/[0.03]">
                  <MapPin className="h-4 w-4 text-cyan-500" />
                  <p className="mt-2 font-mono-code text-xl font-bold text-slate-900 dark:text-white">94%</p>
                  <p className="text-[11px] text-slate-500">Avg Check-In</p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Recent Check-Ins
                </p>
                <div className="mt-3 space-y-2.5">
                  {ORGANIZER_PARTICIPANTS.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-2.5 dark:border-white/5 dark:bg-white/[0.02]"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {p.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {p.dept} • {p.id}
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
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
  );
}
