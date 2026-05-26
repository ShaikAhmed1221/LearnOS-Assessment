"use client";

import { motion } from "framer-motion";
import { Clock, BookMarked, Award } from "lucide-react";
import { cn } from "@/lib/utils";

const STATS = [
  {
    label: "Hours Learned",
    value: "142h",
    icon: Clock,
    color: "cyan",
  },
  {
    label: "In Progress",
    value: "4",
    icon: BookMarked,
    color: "violet",
  },
  {
    label: "Certificates",
    value: "3",
    icon: Award,
    color: "amber",
  },
];

const colorClasses = {
  cyan: {
    icon: "text-cyan-300",
    glow: "shadow-cyan-500/20",
    bg: "bg-cyan-400/10 border-cyan-400/20",
  },
  violet: {
    icon: "text-violet-300",
    glow: "shadow-violet-500/20",
    bg: "bg-violet-400/10 border-violet-400/20",
  },
  amber: {
    icon: "text-amber-300",
    glow: "shadow-amber-500/20",
    bg: "bg-amber-400/10 border-amber-400/20",
  },
};

export function StatsTile() {
  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-3xl",
        "border border-white/10",
        "bg-gradient-to-br from-zinc-950 via-zinc-900 to-black",
        "shadow-2xl shadow-cyan-500/5",
        "backdrop-blur-xl",
        "p-5 flex flex-col gap-5",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_35%)] pointer-events-none" />

      <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 left-0 h-44 w-44 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "url('/noise.svg')",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="relative z-10">
        <h2 className="font-display text-sm font-semibold tracking-wide text-zinc-100">
          Quick Stats
        </h2>
      </div>

      <div className="relative z-10 space-y-3">
        {STATS.map((stat, i) => {
          const styles = colorClasses[stat.color as keyof typeof colorClasses];

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: i * 0.12 + 0.2,
                type: "spring",
                stiffness: 300,
                damping: 24,
              }}
              className={cn(
                "group flex items-center gap-3 rounded-2xl",
                "border border-white/5",
                "bg-white/[0.03]",
                "hover:bg-white/[0.05]",
                "transition-all duration-300",
                "px-3 py-3",
              )}
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-xl border flex items-center justify-center shrink-0",
                  "backdrop-blur-md",
                  "shadow-lg",
                  styles.bg,
                  styles.glow,
                )}
              >
                <stat.icon
                  className={cn(
                    "w-4 h-4 transition-transform duration-300 group-hover:scale-110",
                    styles.icon,
                  )}
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-mono">
                  {stat.label}
                </p>
              </div>

              <p className="font-display font-bold text-white text-lg tracking-tight">
                {stat.value}
              </p>
            </motion.div>
          );
        })}
      </div>
    </article>
  );
}
