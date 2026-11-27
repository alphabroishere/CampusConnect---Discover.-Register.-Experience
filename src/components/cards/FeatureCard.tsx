import {
  Activity,
  Zap,
  QrCode,
  Bell,
  BarChart3,
  Award,
  Users,
  ShieldCheck,
} from 'lucide-react';
import type { FeatureItem } from '../../types';

const ICON_MAP = {
  Activity,
  Zap,
  QrCode,
  Bell,
  BarChart3,
  Award,
  Users,
  ShieldCheck,
};

interface FeatureCardProps {
  feature: FeatureItem;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = ICON_MAP[feature.iconName];

  return (
    <div className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-250 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg dark:border-white/10 dark:bg-[#0F172A] dark:hover:border-indigo-500/40">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${feature.accent}`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
        {feature.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {feature.description}
      </p>
    </div>
  );
}
