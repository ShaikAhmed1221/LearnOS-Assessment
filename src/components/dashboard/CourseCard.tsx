"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";
import type { Course } from "@/types";

interface CourseCardProps {
  course: Course;
  index: number;
  colorIndex: number;
}

const CARD_ACCENTS = [
  {
    gradient: "from-cyan-400/15 via-cyan-400/[0.03] to-transparent",
    border: "hover:border-cyan-400/30",
    iconBg: "bg-cyan-400/10 border-cyan-400/20 text-cyan-300",
    glow: "hover:shadow-[0_0_40px_rgba(34,211,238,0.12)]",
    badge: "bg-cyan-400/10 text-cyan-300 border-cyan-400/15",
    progressColor: "cyan" as const,
  },
  {
    gradient: "from-violet-400/15 via-violet-400/[0.03] to-transparent",
    border: "hover:border-violet-400/30",
    iconBg: "bg-violet-400/10 border-violet-400/20 text-violet-300",
    glow: "hover:shadow-[0_0_40px_rgba(139,92,246,0.14)]",
    badge: "bg-violet-400/10 text-violet-300 border-violet-400/15",
    progressColor: "violet" as const,
  },
  {
    gradient: "from-emerald-400/15 via-emerald-400/[0.03] to-transparent",
    border: "hover:border-emerald-400/30",
    iconBg: "bg-emerald-400/10 border-emerald-400/20 text-emerald-300",
    glow: "hover:shadow-[0_0_40px_rgba(16,185,129,0.14)]",
    badge: "bg-emerald-400/10 text-emerald-300 border-emerald-400/15",
    progressColor: "emerald" as const,
  },
  {
    gradient: "from-amber-400/15 via-amber-400/[0.03] to-transparent",
    border: "hover:border-amber-400/30",
    iconBg: "bg-amber-400/10 border-amber-400/20 text-amber-300",
    glow: "hover:shadow-[0_0_40px_rgba(245,158,11,0.14)]",
    badge: "bg-amber-400/10 text-amber-300 border-amber-400/15",
    progressColor: "amber" as const,
  },
] as const;

export function CourseCard({ course, index, colorIndex }: CourseCardProps) {
  const accent = CARD_ACCENTS[colorIndex % CARD_ACCENTS.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        type: "spring",
        stiffness: 280,
        damping: 24,
      }}
      whileHover={{
        y: -4,
        scale: 1.015,
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl",
        "border border-white/10",
        "bg-gradient-to-br from-zinc-950 via-zinc-900 to-black",
        "backdrop-blur-xl",
        "transition-all duration-300",
        "shadow-2xl shadow-black/30",
        accent.border,
        accent.glow,
      )}
    >
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-90 pointer-events-none",
          accent.gradient,
        )}
      />

      <div className="absolute -top-20 -right-16 h-52 w-52 rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "url('/noise.svg')",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/[0.04] pointer-events-none" />

      <div className="relative z-10 flex h-full flex-col gap-5 p-5">
        <div className="flex items-start justify-between gap-3">
          <div
            className={cn(
              "relative flex h-12 w-12 items-center justify-center rounded-2xl border",
              "backdrop-blur-md transition-all duration-300",
              "group-hover:scale-110 group-hover:rotate-3",
              accent.iconBg,
            )}
          >
            <div className="absolute inset-0 rounded-2xl bg-white/[0.02]" />

            <DynamicIcon
              name={course.icon_name}
              className="relative z-10 h-5 w-5"
            />
          </div>

          <div
            className={cn(
              "rounded-full border px-2.5 py-1",
              "text-[10px] font-mono font-semibold uppercase tracking-[0.15em]",
              "backdrop-blur-md",
              course.progress === 100
                ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                : accent.badge,
            )}
          >
            {course.progress === 100 ? "Complete" : "Active"}
          </div>
        </div>

        <div className="flex-1">
          <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-white line-clamp-2">
            {course.title}
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-zinc-500">
            Continue your learning journey and unlock the next milestone.
          </p>
        </div>

        <div className="space-y-2">
          <ProgressBar
            value={course.progress}
            color={accent.progressColor}
            showLabel
          />

          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono tracking-wide text-zinc-500">
              {course.progress < 100
                ? `${100 - course.progress}% remaining`
                : "Completed 🎉"}
            </span>

            <span className="text-[11px] font-mono text-zinc-600">
              {course.progress}% done
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end pt-1">
          <motion.button
            whileHover={{
              scale: 1.08,
              rotate: 6,
            }}
            whileTap={{ scale: 0.92 }}
            className={cn(
              "group/button relative flex h-9 w-9 items-center justify-center rounded-xl",
              "border border-white/10",
              "bg-white/[0.04]",
              "hover:bg-white/[0.08]",
              "text-zinc-400 hover:text-white",
              "transition-all duration-300",
              "shadow-lg shadow-black/20",
            )}
            aria-label={`Open ${course.title}`}
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
