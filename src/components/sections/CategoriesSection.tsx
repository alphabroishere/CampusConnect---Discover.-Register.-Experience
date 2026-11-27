import { CATEGORIES } from '../../data/mockData';
import { CategoryCard } from '../cards/CategoryCard';

export function CategoriesSection() {
  return (
    <section id="categories" className="bg-slate-50 py-20 dark:bg-[#070B14] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-indigo-200/80 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
            Explore by Interest
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Find Something You&apos;ll Love
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Jump straight into the communities, competitions, and workshops that match your passion.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
