import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Building2, ArrowUpRight, Sparkles } from 'lucide-react';
import type { CampusEvent } from '../../types';

const THEME_STYLES: Record<
  CampusEvent['visualTheme'],
  {
    bannerGradient: string;
    badge: string;
    progress: string;
    accentText: string;
    patternStroke: string;
  }
> = {
  indigo: {
    bannerGradient: 'from-indigo-600 via-indigo-500 to-cyan-500',
    badge:
      'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
    progress: 'from-indigo-600 to-cyan-500',
    accentText: 'text-indigo-600 dark:text-indigo-400',
    patternStroke: 'rgba(255,255,255,0.22)',
  },
  emerald: {
    bannerGradient: 'from-emerald-600 via-teal-500 to-cyan-500',
    badge:
      'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    progress: 'from-emerald-500 to-teal-400',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    patternStroke: 'rgba(255,255,255,0.22)',
  },
  amber: {
    bannerGradient: 'from-amber-500 via-orange-500 to-rose-500',
    badge:
      'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    progress: 'from-amber-500 to-orange-500',
    accentText: 'text-amber-600 dark:text-amber-400',
    patternStroke: 'rgba(255,255,255,0.22)',
  },
  cyan: {
    bannerGradient: 'from-cyan-600 via-sky-500 to-indigo-600',
    badge:
      'bg-cyan-50 text-cyan-700 border-cyan-200/80 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/30',
    progress: 'from-cyan-500 to-indigo-500',
    accentText: 'text-cyan-600 dark:text-cyan-400',
    patternStroke: 'rgba(255,255,255,0.22)',
  },
  violet: {
    bannerGradient: 'from-violet-600 via-purple-500 to-fuchsia-500',
    badge:
      'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30',
    progress: 'from-violet-500 to-fuchsia-500',
    accentText: 'text-violet-600 dark:text-violet-400',
    patternStroke: 'rgba(255,255,255,0.22)',
  },
  rose: {
    bannerGradient: 'from-rose-600 via-pink-500 to-orange-400',
    badge:
      'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
    progress: 'from-rose-500 to-orange-400',
    accentText: 'text-rose-600 dark:text-rose-400',
    patternStroke: 'rgba(255,255,255,0.22)',
  },
};

function CategoryBannerArt({ theme, category }: { theme: CampusEvent['visualTheme']; category: string }) {
  const stroke = THEME_STYLES[theme].patternStroke;

  if (category === 'Workshops') {
    return (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 160" fill="none" aria-hidden="true">
        <rect x="230" y="20" width="90" height="90" rx="22" stroke={stroke} strokeWidth="2" transform="rotate(14 230 20)" />
        <circle cx="330" cy="110" r="48" stroke={stroke} strokeWidth="2" />
        <path d="M24 130 C95 75, 165 145, 245 85" stroke={stroke} strokeWidth="2" strokeDasharray="6 6" />
      </svg>
    );
  }

  if (category === 'Competitions') {
    return (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 160" fill="none" aria-hidden="true">
        <polygon points="310,18 368,125 252,125" stroke={stroke} strokeWidth="2" />
        <polygon points="270,40 315,120 225,120" stroke={stroke} strokeWidth="1.5" />
        <path d="M20 120 L110 80 L165 110 L225 55" stroke={stroke} strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 160" fill="none" aria-hidden="true">
      <circle cx="325" cy="40" r="64" stroke={stroke} strokeWidth="2" />
      <circle cx="325" cy="40" r="36" stroke={stroke} strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M0 128 Q120 72 240 118 T400 92" stroke={stroke} strokeWidth="2" />
      <circle cx="68" cy="42" r="6" fill={stroke} />
    </svg>
  );
}

interface EventCardProps {
  event: CampusEvent;
}

export function EventCard({ event }: EventCardProps) {
  const style = THEME_STYLES[event.visualTheme];
  const seatsLeft = Math.max(0, event.capacity - event.registered);
  const pct = Math.min(100, Math.round((event.registered / event.capacity) * 100));

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-white/10 dark:bg-[#0F172A] dark:hover:border-indigo-500/40 dark:hover:shadow-indigo-950/50">
      {/* Event Banner */}
      <Link to={`/events/${event.slug}`} className="relative block h-44 overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${style.bannerGradient} transition-transform duration-500 group-hover:scale-105`}
        />
        <CategoryBannerArt theme={event.visualTheme} category={event.category} />

        {/* Subtle overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent" />

        {/* Top Row: Category Badge & Price */}
        <div className="relative flex items-center justify-between p-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-900 shadow-sm backdrop-blur-sm">
            <Sparkles className="h-3 w-3 text-indigo-600" />
            {event.badgeLabel}
          </span>
          <span className="rounded-full bg-slate-950/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            {event.price}
          </span>
        </div>

        {/* Bottom Banner Title Preview */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
          <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-white/90">
            {event.date}
          </span>
          <span className="rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
            {seatsLeft} seats left
          </span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/events/${event.slug}`} className="group/title">
            <h3 className="font-display text-xl font-bold text-slate-900 transition-colors group-hover/title:text-indigo-600 dark:text-white dark:group-hover/title:text-indigo-400">
              {event.title}
            </h3>
          </Link>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {event.shortDescription}
        </p>

        {/* Metadata List */}
        <div className="mt-4 grid grid-cols-1 gap-2 border-y border-slate-100 py-3.5 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-indigo-500" />
              {event.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5 text-cyan-500" />
              {event.time}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-500" />
              <span className="truncate">{event.venue}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 truncate text-slate-500 dark:text-slate-400">
              <Building2 className="h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span className="truncate">{event.organizer}</span>
            </span>
          </div>
        </div>

        {/* Registration Progress */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium">
            <span className="text-slate-700 dark:text-slate-200">
              {event.registered} / {event.capacity} registered
            </span>
            <span className={`font-semibold ${style.accentText}`}>{seatsLeft} seats left</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${style.progress} transition-all duration-500`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-5 pt-1">
          <Link
            to={`/events/${event.slug}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-all duration-200 group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:group-hover:border-indigo-500 dark:group-hover:bg-indigo-500"
          >
            Reserve Seat
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
