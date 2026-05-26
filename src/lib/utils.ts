import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ActivityDay, UserProfile } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const MOCK_USER: UserProfile = {
  name: "Shaik Ahmed Ali",
  streak: 14,
  totalXP: 8_420,
  level: 12,
  completedCourses: 7,
};

export function generateActivityData(): ActivityDay[] {
  const days: ActivityDay[] = [];
  const now = new Date();

  for (let week = 51; week >= 0; week--) {
    for (let day = 6; day >= 0; day--) {
      const date = new Date(now);
      date.setDate(date.getDate() - (week * 7 + day));

      const recencyWeight = (52 - week) / 52;
      const weekdayBoost = day > 0 && day < 6 ? 1.4 : 0.6;
      const random = Math.random();
      const intensity =
        random < 0.28
          ? 0
          : Math.min(4, Math.floor(random * recencyWeight * weekdayBoost * 5));

      days.push({
        date: date.toISOString().split("T")[0],
        count: intensity,
      });
    }
  }

  return days;
}

export function getActivityColor(count: number): string {
  switch (count) {
    case 0:
      return "bg-bg-border";
    case 1:
      return "bg-accent-cyan/20";
    case 2:
      return "bg-accent-cyan/45";
    case 3:
      return "bg-accent-cyan/70";
    case 4:
      return "bg-accent-cyan";
    default:
      return "bg-bg-border";
  }
}

export function xpToNextLevel(level: number): number {
  return level * 1000;
}

export function xpProgress(totalXP: number, level: number): number {
  const levelXP = (level - 1) * 1000;
  const nextXP = xpToNextLevel(level);
  return Math.round(((totalXP - levelXP) / (nextXP - levelXP)) * 100);
}

export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "LayoutDashboard", href: "/" },
  {
    id: "courses",
    label: "My Courses",
    icon: "BookOpen",
    href: "/courses",
    badge: 3,
  },
  { id: "explore", label: "Explore", icon: "Compass", href: "#" },
  { id: "achievements", label: "Achievements", icon: "Trophy", href: "#" },
  { id: "community", label: "Community", icon: "Users", href: "#" },
  { id: "settings", label: "Settings", icon: "Settings", href: "#" },
] as const;

export const STATIC_ACTIVITY_DATA = Array.from({ length: 364 }, (_, i) => ({
  date: `day-${i}`,
  count: Math.floor((i * 13) % 5),
}));
