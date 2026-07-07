import {
  Award,
  BadgeCheck,
  Factory,
  Gauge,
  Grip,
  Layers,
  MapPin,
  Mountain,
  PackageCheck,
  Route,
  Settings2,
  ShieldCheck,
  Shovel,
  Truck,
  Warehouse,
  Waves,
  type LucideIcon,
} from "lucide-react";

/** Mapa de nombres (usados en lib/site-data.ts) a íconos de Lucide. */
export const iconMap: Record<string, LucideIcon> = {
  Award,
  BadgeCheck,
  Factory,
  Gauge,
  Grip,
  Layers,
  MapPin,
  Mountain,
  PackageCheck,
  Route,
  Settings2,
  ShieldCheck,
  Shovel,
  Truck,
  Warehouse,
  Waves,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Factory;
}
