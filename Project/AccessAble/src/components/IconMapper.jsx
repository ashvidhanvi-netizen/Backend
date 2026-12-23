import React from 'react';
import {
  Hospital,
  UtensilsCrossed,
  ShoppingBag,
  BedDouble,
  Landmark,
  TrainFront,
  Trees,
  GraduationCap,
  Accessibility,
  ArrowUpRight,
  ArrowUpDown,
  Bath,
  ParkingCircle,
  DoorOpen,
  HelpingHand,
  Footprints,
  MapPin,
  Plane,
  Building2,
} from 'lucide-react';

const ICON_MAP = {
  Hospital,
  UtensilsCrossed,
  ShoppingBag,
  BedDouble,
  Landmark,
  TrainFront,
  Trees,
  GraduationCap,
  Accessibility,
  ArrowUpRight,
  ArrowUpDown,
  Bath,
  ParkingCircle,
  DoorOpen,
  HelpingHand,
  Footprints,
  MapPin,
  Plane,
  Building2,
};

export default function IconMapper({ name, size = 18, className = '', strokeWidth = 2 }) {
  const Icon = ICON_MAP[name] || MapPin;
  return <Icon size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
