import { PLATFORM_FEATURES } from '../../data/mockData';
import { FeatureCard } from '../cards/FeatureCard';

export function PlatformFeatures() {
  return (
    <section id="about" className="bg-slate-50 py-20 dark:bg-[#070B14] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-indigo-200/80 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
            Platform Capabilities
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Built for Modern Campuses
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Everything students, clubs, and campus administrators need to run seamless events at scale.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORM_FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
