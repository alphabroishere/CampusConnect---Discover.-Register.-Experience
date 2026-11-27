import { Link } from 'react-router-dom';
import { ArrowRight, PlusCircle, Sparkles } from 'lucide-react';

export function CTA() {
  return (
    <section className="bg-slate-50 py-20 dark:bg-[#070B14] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 px-6 py-16 text-center text-white shadow-2xl shadow-indigo-500/20 sm:px-12 sm:py-20">
          {/* Decorative ambient gradients */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-violet-400/25 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-cyan-200 ring-1 ring-white/25 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Ready for Launch
            </span>

            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Your Next Campus Experience Starts Here.
            </h2>

            <p className="mt-4 text-base text-indigo-100 sm:text-lg">
              Discover events. Reserve your seat. Make memories.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                to="/events"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-sm font-bold text-indigo-700 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-slate-50 sm:w-auto"
              >
                Explore Events
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/organizer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white/20 sm:w-auto"
              >
                <PlusCircle className="h-4 w-4" />
                Create an Event
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
