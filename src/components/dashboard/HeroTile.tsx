"use client";

import { motion } from "framer-motion";
import { Flame, Zap, Star, TrendingUp } from "lucide-react";
import { cn, xpProgress } from "@/lib/utils";
import type { UserProfile } from "@/types";

interface HeroTileProps {
  user: UserProfile;
}

export function HeroTile({ user }: HeroTileProps) {
  const xpPct = xpProgress(user.totalXP, user.level);

  const hour = new Date().getHours();

  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <article
      className={cn(
        "relative lg:col-span-2 overflow-hidden rounded-3xl",
        "border border-white/10",
        "bg-gradient-to-br from-zinc-950 via-zinc-900 to-black",
        "shadow-2xl shadow-cyan-500/10",
        "backdrop-blur-xl",
        "p-6 md:p-8",
        "flex flex-col justify-between gap-6 min-h-[220px]",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.15),transparent_35%)] pointer-events-none" />

      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "url('/noise.svg')",
          backgroundSize: "200px 200px",
        }}
      />

      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-grid-pattern bg-grid" />

      <div className="relative z-10">
        <motion.p
          className="text-zinc-400 text-sm font-medium mb-1"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {greeting} 👋
        </motion.p>

        <motion.h1
          className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {user.name}
        </motion.h1>

        <motion.p
          className="text-zinc-400 text-sm mt-1"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          You&apos;re on a roll. Keep the momentum going.
        </motion.p>
      </div>

      <motion.div
        className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          type: "spring",
          stiffness: 200,
          damping: 20,
        }}
      >
        <StatChip
          icon={
            <Flame className="w-4 h-4 text-amber-300 animate-streak-glow" />
          }
          label="Day Streak"
          value={`${user.streak} days`}
          accent="amber"
        />

        <StatChip
          icon={<Zap className="w-4 h-4 text-cyan-300" />}
          label="Total XP"
          value={user.totalXP.toLocaleString()}
          accent="cyan"
        />

        <StatChip
          icon={<Star className="w-4 h-4 text-violet-300" />}
          label="Level"
          value={`Level ${user.level}`}
          accent="violet"
        />

        <StatChip
          icon={<TrendingUp className="w-4 h-4 text-emerald-300" />}
          label="Completed"
          value={`${user.completedCourses} courses`}
          accent="emerald"
        />
      </motion.div>

      <motion.div
        className="relative z-10 space-y-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
      >
        <div className="flex justify-between text-xs font-mono text-zinc-500">
          <span>XP to Level {user.level + 1}</span>
          <span>{xpPct}%</span>
        </div>

        <div className="h-2 rounded-full bg-white/5 overflow-hidden border border-white/5">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 shadow-[0_0_20px_rgba(34,211,238,0.45)]"
            initial={{ width: 0 }}
            animate={{ width: `${xpPct}%` }}
            transition={{
              duration: 1.4,
              delay: 0.6,
              ease: [0.34, 1.56, 0.64, 1],
            }}
          />
        </div>
      </motion.div>
    </article>
  );
}

interface StatChipProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: "amber" | "cyan" | "violet" | "emerald";
}

const accentBg: Record<string, string> = {
  amber: "bg-amber-400/10 border-amber-400/20 backdrop-blur-md",
  cyan: "bg-cyan-400/10 border-cyan-400/20 backdrop-blur-md",
  violet: "bg-violet-400/10 border-violet-400/20 backdrop-blur-md",
  emerald: "bg-emerald-400/10 border-emerald-400/20 backdrop-blur-md",
};

function StatChip({ icon, label, value, accent }: StatChipProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-2xl border",
        "px-3 py-2.5",
        "bg-white/[0.03]",
        "hover:bg-white/[0.05]",
        "transition-all duration-300",
        accentBg[accent],
      )}
    >
      <div className="shrink-0">{icon}</div>

      <div className="min-w-0">
        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider truncate">
          {label}
        </p>

        <p className="text-sm font-semibold text-white truncate">{value}</p>
      </div>
    </div>
  );
}
