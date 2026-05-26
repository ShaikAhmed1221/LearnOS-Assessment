"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  className?: string;
  color?: "cyan" | "violet" | "emerald" | "amber";
  showLabel?: boolean;
}

const colorMap = {
  cyan: {
    track: "bg-cyan-400/10",
    fill: "from-cyan-400 via-sky-400 to-cyan-300",
    glow: "shadow-[0_0_18px_rgba(34,211,238,0.45)]",
  },

  violet: {
    track: "bg-violet-400/10",
    fill: "from-violet-400 via-fuchsia-400 to-violet-300",
    glow: "shadow-[0_0_18px_rgba(168,85,247,0.45)]",
  },

  emerald: {
    track: "bg-emerald-400/10",
    fill: "from-emerald-400 via-teal-400 to-emerald-300",
    glow: "shadow-[0_0_18px_rgba(16,185,129,0.45)]",
  },

  amber: {
    track: "bg-amber-400/10",
    fill: "from-amber-400 via-orange-400 to-amber-300",
    glow: "shadow-[0_0_18px_rgba(251,191,36,0.45)]",
  },
};

export function ProgressBar({
  value,
  className,
  color = "cyan",
  showLabel = true,
}: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: true,
    margin: "-20px",
  });

  const rawProgress = useMotionValue(0);

  const smoothProgress = useSpring(rawProgress, {
    stiffness: 70,
    damping: 18,
  });

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        rawProgress.set(value);
      }, 250);

      return () => clearTimeout(timer);
    }
  }, [isInView, value, rawProgress]);

  const colors = colorMap[color];

  return (
    <div ref={ref} className={cn("space-y-2", className)}>
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-mono">
            Progress
          </span>

          <motion.span
            className="text-xs font-semibold text-white font-mono"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          >
            {value}%
          </motion.span>
        </div>
      )}

      <div
        className={cn(
          "relative h-2 overflow-hidden rounded-full",
          "border border-white/5",
          "bg-white/[0.04]",
          colors.track,
        )}
      >
        <div className="absolute inset-0 bg-white/[0.02]" />

        <motion.div
          className={cn(
            "absolute inset-y-0 left-0 rounded-full bg-gradient-to-r",
            colors.fill,
            colors.glow,
          )}
          style={{
            width: smoothProgress.get() + "%",
          }}
          initial={{ width: "0%" }}
          animate={isInView ? { width: `${value}%` } : { width: "0%" }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.35,
          }}
        />
      </div>
    </div>
  );
}
