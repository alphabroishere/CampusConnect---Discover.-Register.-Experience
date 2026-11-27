import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Building2,
  CheckCircle2,
  Users,
  Ticket,
} from 'lucide-react';
import { EVENTS } from '../data/mockData';
import { QRCodeSVG } from '../components/common/QRCodeSVG';

export function EventDetailPage() {
  const { slug } = useParams();
  const event = EVENTS.find((e) => e.slug === slug) ?? EVENTS[0];

  const [registeredCount, setRegisteredCount] = useState(event.registered);
  const [studentName, setStudentName] = useState('Aarav Mehta');
  const [studentEmail, setStudentEmail] = useState('aarav.mehta@university.edu');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const seatsLeft = Math.max(0, event.capacity - registeredCount);
  const pct = Math.min(100, Math.round((registeredCount / event.capacity) * 100));

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (confirmedId) return;
    setRegisteredCount((prev) => Math.min(event.capacity, prev + 1));
    setConfirmedId(`CC-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="min-h-[85vh] bg-slate-50 py-12 dark:bg-[#070B14] sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Events
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Left Event Info */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#0F172A] sm:p-9">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  {event.badgeLabel}
                </span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  🟢 Registration Open
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {event.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {event.fullDescription}
              </p>

              <div className="mt-7 grid gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-5 dark:border-white/10 dark:bg-white/[0.02] sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-indigo-500" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">Date</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{event.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-cyan-500" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">Time</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-rose-500" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">Venue</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{event.venue}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-amber-500" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">Organizer</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{event.organizer}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Event Highlights
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {event.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Registration / Instant QR Pass Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#0F172A]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <Users className="h-4 w-4 text-indigo-500" />
                  {registeredCount} / {event.capacity} registered
                </span>
                <span className="font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {seatsLeft} seats left
                </span>
              </div>

              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>

              {!confirmedId ? (
                <form onSubmit={handleRegister} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Campus Email
                    </label>
                    <input
                      type="email"
                      required
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-cyan-500 cursor-pointer"
                  >
                    <Ticket className="h-4 w-4" />
                    Confirm Seat &amp; Get QR Pass
                  </button>
                </form>
              ) : (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-center dark:border-emerald-500/30 dark:bg-emerald-500/10">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Confirmed
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {studentName}&apos;s Event Pass
                  </h3>
                  <p className="mt-0.5 font-mono-code text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    ID: {confirmedId}
                  </p>
                  <div className="mt-4 inline-block rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                    <QRCodeSVG seed={confirmedId} size={132} />
                  </div>
                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                    Present this pass at {event.venue} on {event.date}.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
