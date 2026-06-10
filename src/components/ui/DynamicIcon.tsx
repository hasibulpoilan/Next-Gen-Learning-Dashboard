import {
  BookOpen,
  Braces,
  Code2,
  GraduationCap,
  Layers,
  Palette,
  Server,
} from "lucide-react";

interface DynamicIconProps {
  name: string;
  className?: string;
}

export function DynamicIcon({ name, className }: DynamicIconProps) {
  switch (name) {
    case "Code2":
      return <Code2 className={className} aria-hidden="true" />;
    case "Braces":
      return <Braces className={className} aria-hidden="true" />;
    case "Palette":
      return <Palette className={className} aria-hidden="true" />;
    case "Server":
      return <Server className={className} aria-hidden="true" />;
    case "GraduationCap":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "Layers":
      return <Layers className={className} aria-hidden="true" />;
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
}
