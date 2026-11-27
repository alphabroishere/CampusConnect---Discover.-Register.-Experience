import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { CategoryItem } from '../../types';

interface CategoryCardProps {
  category: CategoryItem;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      to={`/events?category=${encodeURIComponent(category.name)}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-250 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg dark:border-white/10 dark:bg-[#0F172A] dark:hover:border-indigo-500/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br text-2xl transition-transform duration-300 group-hover:scale-110 ${category.accent}`}
          aria-hidden="true"
        >
          {category.emoji}
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-white/5 dark:text-slate-400 dark:group-hover:bg-indigo-500">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {category.name}
          </h3>
          <span className="font-mono-code text-xs font-semibold text-slate-400 dark:text-slate-500">
            {category.count}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {category.tagline}
        </p>
      </div>
    </Link>
  );
}
