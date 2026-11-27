import { Compass, MousePointerClick, QrCode, ScanLine } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../../data/mockData';

const STEP_ICONS = [Compass, MousePointerClick, QrCode, ScanLine];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-slate-200/80 bg-white py-20 dark:border-white/10 dark:bg-[#0B1120] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-3.5 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything You Need, In One Place.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            From discovering what&apos;s happening tonight to scanning in at the venue — zero friction.
          </p>
        </div>

        {/* 4-Step Visual Process */}
        <div className="relative mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-0.5 bg-gradient-to-r from-indigo-500/20 via-cyan-500/40 to-emerald-500/20 lg:block"
          />

          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <div
                key={item.step}
                className="group relative flex flex-col rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:bg-white hover:shadow-lg dark:border-white/10 dark:bg-[#10192E] dark:hover:border-indigo-500/40 dark:hover:bg-[#131E36]"
              >
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-mono-code text-sm font-bold tracking-wider text-indigo-600/80 dark:text-indigo-400/90">
                    {item.step} —
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {item.step} — {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>

                {/* Mobile/Tablet Step Connector Arrow */}
                {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mt-5 flex items-center gap-1.5 text-xs font-medium text-indigo-500/70 lg:hidden"
                  >
                    <span className="h-px flex-1 bg-indigo-200 dark:bg-indigo-500/30" />
                    <span>Next step</span>
                    <span className="h-px flex-1 bg-indigo-200 dark:bg-indigo-500/30" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
