import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import { EVENTS } from '../../data/mockData';
import { EventCard } from '../cards/EventCard';

export function FeaturedEvents() {
  const featuredEvents = EVENTS.filter((event) => event.featured);

  return (
    <section id="events" className="bg-slate-50 py-20 dark:bg-[#070B14] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Flame className="h-3.5 w-3.5 text-amber-500" />
              Featured Events
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              What&apos;s Happening on Campus?
            </h2>
            <p className="mt-2.5 max-w-2xl text-base text-slate-600 dark:text-slate-300">
              Discover the events everyone&apos;s talking about.
            </p>
          </div>

          <Link
            to="/events"
            className="group inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-indigo-500/40 dark:hover:text-indigo-300 sm:self-auto"
          >
            View All Events
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Event Cards Grid */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
