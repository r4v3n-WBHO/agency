import {
  Compass, Sparkles, Code2, Globe, LifeBuoy, Phone, Users, CalendarClock,
  LayoutDashboard, Workflow, Boxes, BookOpen, KanbanSquare, BarChart3,
  HardHat, Briefcase, ShoppingBag, HeartPulse, UtensilsCrossed, GraduationCap,
  Factory, Truck, Landmark, ShieldCheck, Layers, Gauge, Puzzle, Rocket,
  Search, PenTool, Hammer, TrendingUp, type LucideIcon,
} from 'lucide-react'
import type { IconKey } from '@/lib/content'

const registry: Record<IconKey, LucideIcon> = {
  compass: Compass,
  sparkles: Sparkles,
  code: Code2,
  globe: Globe,
  lifebuoy: LifeBuoy,
  phone: Phone,
  users: Users,
  calendar: CalendarClock,
  dashboard: LayoutDashboard,
  workflow: Workflow,
  boxes: Boxes,
  book: BookOpen,
  kanban: KanbanSquare,
  chart: BarChart3,
  hardhat: HardHat,
  briefcase: Briefcase,
  bag: ShoppingBag,
  health: HeartPulse,
  utensils: UtensilsCrossed,
  grad: GraduationCap,
  factory: Factory,
  truck: Truck,
  landmark: Landmark,
  shield: ShieldCheck,
  layers: Layers,
  gauge: Gauge,
  puzzle: Puzzle,
  rocket: Rocket,
  search: Search,
  pen: PenTool,
  hammer: Hammer,
  trending: TrendingUp,
}

export function Icon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: IconKey
  className?: string
  strokeWidth?: number
}) {
  const Cmp = registry[name]
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}
