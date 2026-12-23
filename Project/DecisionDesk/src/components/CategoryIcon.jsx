import React from 'react';
import {
  BookOpen,
  Building2,
  Compass,
  GraduationCap,
  Laptop,
  Layers,
} from 'lucide-react';

const ICON_MAP = {
  GraduationCap,
  Building2,
  Compass,
  Laptop,
  Layers,
  BookOpen,
};

export function CategoryIcon({ name, size = 20, strokeWidth = 1.9, className }) {
  const Icon = ICON_MAP[name] || Layers;
  return <Icon size={size} strokeWidth={strokeWidth} className={className} />;
}
