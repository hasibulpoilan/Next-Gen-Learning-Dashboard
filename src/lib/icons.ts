import {
  BookOpen,
  Braces,
  Code2,
  GraduationCap,
  Layers,
  Palette,
  Server,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Braces,
  Code2,
  GraduationCap,
  Layers,
  Palette,
  Server,
};

export function getIconByName(name: string): LucideIcon {
  return iconMap[name] ?? BookOpen;
}
