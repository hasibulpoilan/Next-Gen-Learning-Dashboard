import {
  BookOpen,
  GraduationCap,
  Home,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", href: "/", icon: Home },
  { id: "courses", label: "Courses", href: "/courses", icon: BookOpen },
  { id: "progress", label: "Progress", href: "/progress", icon: GraduationCap },
  { id: "settings", label: "Settings", href: "/settings", icon: Settings },
];

export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}
