'use client';

import type { PosterData } from '@/data/posterData';
import { SECTION_COLORS } from '@/data/posterData';
import { cn } from '@/lib/utils';
import {
  AlertCircle,
  AlertTriangle,
  Atom,
  Award,
  Ban,
  BarChart,
  Bell,
  Book,
  BookOpen,
  Bot,
  Briefcase,
  Building,
  Bus,
  Calculator,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle,
  Circle,
  Clipboard,
  ClipboardCheck,
  Clock,
  Code,
  Cog,
  Compass,
  Cpu,
  CreditCard,
  Dumbbell,
  Edit,
  Equal,
  Eye,
  FileCheck,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
  Hash,
  Heart,
  HeartPulse,
  History,
  Home,
  IdCard,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  Leaf,
  Lightbulb,
  Link,
  List,
  ListChecks,
  LogIn,
  LogOut,
  Mail,
  Map,
  MapPin,
  MessageCircle,
  Mic,
  Microscope,
  Monitor,
  Mountain,
  Music,
  Network,
  Pause,
  Percent,
  Phone,
  Plane,
  Presentation,
  Radio,
  RefreshCw,
  Repeat,
  Rocket,
  RotateCcw,
  School,
  Shield,
  Smartphone,
  Star,
  Stethoscope,
  Sun,
  Tablet,
  Tag,
  Target,
  TrendingUp,
  Trophy,
  Upload,
  User,
  UserCheck,
  UserPlus,
  Users,
  Video,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  'map-pin': MapPin,
  'graduation-cap': GraduationCap,
  users: Users,
  globe: Globe,
  building: Building,
  rocket: Rocket,
  history: History,
  award: Award,
  'book-open': BookOpen,
  network: Network,
  star: Star,
  school: School,
  heart: Heart,
  user: User,
  mountain: Mountain,
  book: Book,
  code: Code,
  layers: Layers,
  briefcase: Briefcase,
  monitor: Monitor,
  'trending-up': TrendingUp,
  radio: Radio,
  'circuit-board': Cpu,
  calculator: Calculator,
  bot: Bot,
  brain: Lightbulb,
  chip: Cpu,
  calendar: Calendar,
  'clipboard-check': ClipboardCheck,
  'file-check': FileCheck,
  'check-circle': CheckCircle,
  'log-in': LogIn,
  'calendar-days': CalendarDays,
  edit: Edit,
  list: List,
  clock: Clock,
  'refresh-cw': RefreshCw,
  hash: Hash,
  clock3: Clock,
  flask: FlaskConical,
  tag: Tag,
  bookmark: Book,
  'file-text': FileText,
  'list-checks': ListChecks,
  percent: Percent,
  'alert-triangle': AlertTriangle,
  'user-check': UserCheck,
  bell: Bell,
  'bar-chart': BarChart,
  equal: Equal,
  'arrow-up': TrendingUp,
  'alert-circle': AlertCircle,
  pause: Pause,
  'rotate-ccw': RotateCcw,
  'x-circle': X,
  'layout-dashboard': LayoutDashboard,
  'credit-card': CreditCard,
  upload: Upload,
  link: Link,
  video: Video,
  smartphone: Smartphone,
  repeat: Repeat,
  zap: Zap,
  tablet: Tablet,
  leaf: Leaf,
  eye: Eye,
  shield: Shield,
  'layout-grid': LayoutGrid,
  mail: Mail,
  atom: Atom,
  wrench: Wrench,
  cog: Cog,
  'message-circle': MessageCircle,
  sun: Sun,
  dumbbell: Dumbbell,
  'user-plus': UserPlus,
  map: Map,
  music: Music,
  trophy: Trophy,
  mic: Mic,
  microscope: Microscope,
  presentation: Presentation,
  lightbulb: Lightbulb,
  handshake: Handshake,
  cpu: Cpu,
  home: Home,
  stethoscope: Stethoscope,
  bus: Bus,
  phone: Phone,
  'id-card': IdCard,
  ban: Ban,
  'log-out': LogOut,
  plane: Plane,
  target: Target,
};

interface PosterPageProps {
  poster: PosterData;
}

function getIcon(name: string): LucideIcon {
  if (ICON_MAP[name]) return ICON_MAP[name];
  if (['1', '2', '3', '4', '5'].includes(name)) return Hash;
  return Circle;
}

export function PosterPage({ poster }: PosterPageProps) {
  const sectionColor = SECTION_COLORS[poster.section];

  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden bg-white"
      data-poster-id={poster.id}
      id={`poster-${poster.id}`}
    >
      {/* Header bar */}
      <div
        className="shrink-0 px-5 py-3 text-white sm:px-6 sm:py-4"
        style={{ backgroundColor: sectionColor }}
      >
        <p className="font-accent text-[10px] font-bold uppercase tracking-widest text-white/80 sm:text-xs">
          {poster.sectionName}
        </p>
        <h2 className="mt-1 font-display text-xl font-bold leading-tight sm:text-2xl md:text-3xl">
          {poster.title}
        </h2>
        <p className="mt-1 text-sm text-white/85">{poster.subtitle}</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div
          className={cn(
            'grid gap-3',
            poster.visualType === 'stats' && 'grid-cols-2',
            poster.visualType === 'timeline' && 'grid-cols-1',
            (poster.visualType === 'grid' || poster.visualType === 'comparison') && 'grid-cols-1 sm:grid-cols-2',
            poster.visualType === 'steps' && 'grid-cols-1',
            poster.visualType === 'flowchart' && 'grid-cols-1',
            poster.visualType === 'diagram' && 'grid-cols-1 sm:grid-cols-2',
          )}
        >
          {poster.points.map((point, i) => {
            const Icon = getIcon(point.icon);
            const isStep = poster.visualType === 'steps' || poster.visualType === 'flowchart';

            return (
              <div
                key={`${point.label}-${i}`}
                className={cn(
                  'flex gap-3 rounded-xl border border-mit-silver/20 bg-mit-offwhite p-4 transition-shadow hover:shadow-md',
                  isStep && 'items-start',
                )}
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: sectionColor }}
                >
                  {isStep && ['1', '2', '3', '4', '5'].includes(point.icon) ? (
                    <span className="font-accent text-sm font-bold">{point.icon}</span>
                  ) : (
                    <Icon className="h-5 w-5" aria-hidden />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-accent text-sm font-bold text-mit-charcoal">{point.label}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-mit-silver sm:text-sm">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="flex shrink-0 items-center justify-between border-t border-mit-silver/20 bg-mit-soft px-5 py-2">
        <span className="font-accent text-[10px] font-bold uppercase tracking-wider text-mit-silver">
          {poster.sectionName}
        </span>
        <span
          className="rounded-full px-2.5 py-0.5 font-accent text-[10px] font-bold text-white"
          style={{ backgroundColor: sectionColor }}
        >
          {poster.id} / 45
        </span>
      </div>
    </div>
  );
}
