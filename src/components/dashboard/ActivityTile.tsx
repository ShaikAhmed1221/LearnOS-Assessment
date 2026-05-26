"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

import { cn } from "@/lib/utils";

export interface ActivityDay {
  date: string;
  count: number;
}

function generateActivityData(): ActivityDay[] {
  const data: ActivityDay[] = [];

  const today = new Date();

  for (let i = 180; i >= 0; i--) {
    const date = new Date(today);

    date.setDate(today.getDate() - i);

    const random = Math.random();

    let count = 0;

    if (random > 0.55) count = 1;
    if (random > 0.7) count = 2;
    if (random > 0.82) count = 3;
    if (random > 0.92) count = 4;

    data.push({
      date: date.toISOString().split("T")[0],
      count,
    });
  }

  return data;
}

function getActivityColor(count: number) {
  if (count === 0) {
    return "bg-zinc-800/80 border border-zinc-700/30";
  }

  if (count === 1) {
    return "bg-emerald-900 shadow-[0_0_10px_rgba(16,185,129,0.25)]";
  }

  if (count === 2) {
    return "bg-emerald-700 shadow-[0_0_12px_rgba(16,185,129,0.35)]";
  }

  if (count === 3) {
    return "bg-emerald-500 shadow-[0_0_14px_rgba(16,185,129,0.45)]";
  }

  return "bg-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.65)]";
}

export function ActivityTile() {
  const [activityData, setActivityData] = useState<ActivityDay[]>([]);

  useEffect(() => {
    setActivityData(generateActivityData());
  }, []);

  const weeks = useMemo(() => {
    const result: ActivityDay[][] = [];

    for (let i = 0; i < activityData.length; i += 7) {
      result.push(activityData.slice(i, i + 7));
    }

    return result;
  }, [activityData]);

  const totalContributions = activityData.filter((d) => d.count > 0).length;

  const currentStreak = useMemo(() => {
    let streak = 0;

    for (let i = activityData.length - 1; i >= 0; i--) {
      if (activityData[i].count > 0) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }, [activityData]);

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-3xl",
        "border border-white/10",
        "bg-gradient-to-br from-zinc-950 via-black to-zinc-950",
        "shadow-2xl shadow-emerald-500/10",
        "backdrop-blur-xl",
        "p-6 flex flex-col gap-6",
        "min-h-[340px]",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.12),transparent_35%)] pointer-events-none" />

      <div className="absolute -top-24 right-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.01] pointer-events-none"
        style={{
          backgroundImage: "url('/noise.svg')",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:36px_36px] opacity-5 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div
              className={cn(
                "relative flex items-center justify-center",
                "w-12 h-12 rounded-2xl",
                "border border-emerald-400/20",
                "bg-emerald-400/10",
                "shadow-lg shadow-emerald-500/10",
                "backdrop-blur-md",
              )}
            >
              <div className="absolute inset-0 rounded-2xl bg-emerald-400/5 blur-xl" />

              <Activity className="relative z-10 w-5 h-5 text-emerald-300" />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">
                Learning Activity
              </h2>

              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 mt-1">
                {totalContributions} active days
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 mb-1">
              streak
            </p>

            <motion.p
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 260,
                damping: 18,
              }}
              className="text-4xl font-bold text-emerald-300"
            >
              {currentStreak}d
            </motion.p>
          </div>
        </div>

        <div className="overflow-x-auto py-4">
          <div className="flex gap-[5px] min-w-max">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[5px]">
                {week.map((day, di) => (
                  <motion.div
                    key={day.date}
                    initial={{
                      opacity: 0,
                      scale: 0.4,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    transition={{
                      delay: (wi * 7 + di) * 0.002,
                      type: "spring",
                      stiffness: 500,
                      damping: 24,
                    }}
                    title={`${day.date}: ${day.count} sessions`}
                    className={cn(
                      "w-[13px] h-[13px]",
                      "rounded-[4px]",
                      "transition-all duration-150",
                      "hover:scale-125",
                      "hover:ring-2 hover:ring-emerald-300/40",
                      "border border-black/20",
                      getActivityColor(day.count),
                    )}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 mt-4">
          <span className="text-[10px] uppercase tracking-wider text-zinc-500">
            Less
          </span>

          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={cn(
                "w-3 h-3 rounded-[3px]",
                "border border-white/10",
                getActivityColor(level),
              )}
            />
          ))}

          <span className="text-[10px] uppercase tracking-wider text-zinc-500">
            More
          </span>
        </div>
      </div>
    </article>
  );
}
