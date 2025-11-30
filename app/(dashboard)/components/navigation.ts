import {
  Home,
  Users,
  UserCheck,
  Truck,
  Tag,
  Ship,
  List,
  BarChart3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type NavGroup = {
  title: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    title: "Principal",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: Home },
    ],
  },
  {
    title: "Servicios",
    items: [
      { label: "Registrar Servicio", href: "/servicios/registrar", icon: Ship },
      { label: "Listado", href: "/servicios/listado", icon: List },
    ],
  },
  {
    title: "Catálogos",
    items: [
      { label: "Clientes", href: "/catalogos/clientes", icon: Users },
      { label: "Conductores", href: "/catalogos/conductores", icon: UserCheck },
      { label: "Vehículos", href: "/catalogos/vehiculos", icon: Truck },
      { label: "Categorías", href: "/catalogos/categorias", icon: Tag },
    ],
  },
  {
    title: "Reportes",
    items: [
      { label: "Reportes", href: "/reportes", icon: BarChart3 },
    ],
  },
];
