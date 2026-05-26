"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Home,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
  User,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "Dashboard",
    icon: Home,
    active: true,
  },
  {
    label: "Courses",
    icon: BookOpen,
  },
  {
    label: "Analytics",
    icon: BarChart3,
  },
  {
    label: "Achievements",
    icon: Trophy,
  },
  {
    label: "Settings",
    icon: Settings,
  },
];

export function Sidebar() {
  return (
    <aside
      className={cn(
        "relative flex h-screen w-[280px] flex-col",
        "border-r border-white/10",
        "bg-black/40 backdrop-blur-2xl",
        "overflow-hidden",
        "shrink-0",
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "url('/noise.svg')",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <div className="px-6 pt-6 pb-8">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <div
              className={cn(
                "relative flex h-12 w-12 items-center justify-center rounded-2xl",
                "border border-cyan-400/20",
                "bg-cyan-400/10",
                "shadow-lg shadow-cyan-500/10",
              )}
            >
              <div className="absolute inset-0 rounded-2xl bg-cyan-400/5 blur-xl" />

              <Sparkles className="relative z-10 h-5 w-5 text-cyan-300" />
            </div>

            <div>
              <h1 className="font-display text-lg font-bold tracking-tight text-white">
                LearnOS
              </h1>
            </div>
          </motion.div>
        </div>

        <nav className="flex-1 px-4">
          <div className="space-y-2">
            {navItems.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: i * 0.06,
                  }}
                  className={cn(
                    "group relative flex w-full items-center gap-3 rounded-2xl",
                    "px-4 py-3",
                    "transition-all duration-300",
                    item.active
                      ? [
                          "border border-cyan-400/20",
                          "bg-cyan-400/10",
                          "shadow-lg shadow-cyan-500/10",
                        ]
                      : [
                          "border border-transparent",
                          "hover:border-white/10",
                          "hover:bg-white/[0.04]",
                        ],
                  )}
                >
                  {item.active && (
                    <div className="absolute inset-0 rounded-2xl bg-cyan-400/5 blur-xl" />
                  )}

                  <Icon
                    className={cn(
                      "relative z-10 h-5 w-5 transition-colors",
                      item.active
                        ? "text-cyan-300"
                        : "text-zinc-500 group-hover:text-white",
                    )}
                  />

                  <span
                    className={cn(
                      "relative z-10 text-sm font-medium transition-colors",
                      item.active
                        ? "text-white"
                        : "text-zinc-400 group-hover:text-white",
                    )}
                  >
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </nav>

        <div className="p-4">
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={cn(
              "group flex w-full items-center gap-3 rounded-2xl",
              "border border-white/10",
              "bg-white/[0.03]",
              "hover:bg-white/[0.05]",
              "p-3",
              "transition-all duration-300",
            )}
          >
            <div
              className={cn(
                "relative flex h-11 w-11 items-center justify-center rounded-xl",
                "border border-violet-400/20",
                "bg-violet-400/10",
              )}
            >
              <User className="h-5 w-5 text-violet-300" />

              <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border border-black bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.9)]" />
            </div>

            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-white">
                Shaik Ahmed Ali
              </p>
            </div>
          </motion.button>
        </div>
      </div>
    </aside>
  );
}
