import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/mockData';

export function Testimonials() {
  return (
    <section className="border-y border-slate-200/80 bg-white py-20 dark:border-white/10 dark:bg-[#0B1120] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            Loved Across Campus
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Trusted by Students &amp; Organizers
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            See why clubs, coordinators, and students rely on CampusConnect every semester.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-slate-50/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:bg-white hover:shadow-lg dark:border-white/10 dark:bg-[#10192E] dark:hover:border-indigo-500/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-indigo-500/30" />
                </div>

                <blockquote className="mt-5 text-base leading-relaxed text-slate-700 dark:text-slate-200">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-slate-200/70 pt-5 dark:border-white/10">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.accent} text-sm font-bold text-white shadow-sm`}
                >
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    — {item.role}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.name} • {item.affiliation}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
