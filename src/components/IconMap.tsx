import {
  Activity,
  Baby,
  BedDouble,
  Bone,
  Building2,
  Cloud,
  Droplets,
  Ear,
  HeartHandshake,
  HeartPulse,
  Microscope,
  Monitor,
  Pill,
  Scissors,
  ShieldAlert,
  ShieldCheck,
  ShieldPlus,
  Sparkles,
  Stethoscope,
  TestTubes,
  Wind,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const ICON_MAP: Record<string, ComponentType<LucideProps>> = {
  Stethoscope,
  Baby,
  Microscope,
  HeartHandshake,
  Sparkles,
  Bone,
  Activity,
  HeartPulse,
  Ear,
  ShieldPlus,
  ShieldAlert,
  Scissors,
  BedDouble,
  MonitorHeart: Monitor,
  Building2,
  TestTubes,
  Pill,
  Wind,
  Cloud,
  ShieldCheck,
  Droplets,
};

export function ClinicalIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Stethoscope;
  return <Icon className={className} aria-hidden="true" />;
}
