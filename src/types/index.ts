export type EventCategory =
  | 'Academic'
  | 'Technology'
  | 'Cultural'
  | 'Competitions'
  | 'Sports'
  | 'Workshops'
  | 'Seminars'
  | 'Fests';

export interface CampusEvent {
  id: string;
  slug: string;
  title: string;
  category: EventCategory;
  badgeLabel: string;
  shortDescription: string;
  fullDescription: string;
  date: string;
  time: string;
  venue: string;
  organizer: string;
  registered: number;
  capacity: number;
  featured: boolean;
  price: string;
  tags: string[];
  visualTheme: 'indigo' | 'emerald' | 'amber' | 'violet' | 'rose' | 'cyan';
  highlights: string[];
}

export interface CategoryItem {
  id: string;
  name: EventCategory;
  emoji: string;
  count: number;
  tagline: string;
  accent: string;
}

export interface StatItem {
  id: string;
  target: number;
  suffix: string;
  displayFormat?: 'k' | 'plain';
  label: string;
  sublabel: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'Activity'
    | 'Zap'
    | 'QrCode'
    | 'Bell'
    | 'BarChart3'
    | 'Award'
    | 'Users'
    | 'ShieldCheck';
  accent: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  role: string;
  name: string;
  affiliation: string;
  initials: string;
  accent: string;
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
}

export interface ChartPoint {
  day: string;
  value: number;
}

export interface ParticipantItem {
  id: string;
  name: string;
  dept: string;
  status: string;
  time: string;
}
