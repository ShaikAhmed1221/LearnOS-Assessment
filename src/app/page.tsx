import { Suspense } from "react";
import { Rocket } from "lucide-react";

import { Sidebar } from "@/components/layout/Sidebar";

import { HeroTile } from "@/components/dashboard/HeroTile";
import { ActivityTile } from "@/components/dashboard/ActivityTile";
import { StatsTile } from "@/components/dashboard/StatsTile";
import { CourseGrid } from "@/components/dashboard/CourseGrid";
import { BentoGrid, BentoTileWrapper } from "@/components/dashboard/BentoGrid";

import { CourseCardSkeleton } from "@/components/ui/Skeleton";

import { MOCK_USER, cn } from "@/lib/utils";

function NextUpTile() {
  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-3xl",
        "border border-white/10",
        "bg-gradient-to-br from-zinc-950 via-zinc-900 to-black",
        "shadow-2xl shadow-violet-500/10",
        "backdrop-blur-xl",
        "p-5 flex flex-col gap-4",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.12),transparent_35%)] pointer-events-none" />

      <div className="absolute -top-20 right-0 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "url('/noise.svg')",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "relative flex h-10 w-10 items-center justify-center rounded-2xl",
              "border border-violet-400/20",
              "bg-violet-400/10",
              "shadow-lg shadow-violet-500/10",
            )}
          >
            <Rocket className="h-5 w-5 text-violet-300" />
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-white">
              Next Up
            </h2>

            <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-mono">
              Continue learning
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-base font-semibold text-white font-display">
            System Design Fundamentals
          </p>

          <p className="text-xs text-zinc-500 font-mono">
            Module 3 of 8 · ~2h remaining
          </p>
        </div>

        <button
          className={cn(
            "mt-2 w-full rounded-2xl",
            "border border-violet-400/20",
            "bg-violet-400/10",
            "hover:bg-violet-400/15",
            "px-4 py-3",
            "text-sm font-semibold text-violet-200",
            "transition-all duration-300",
            "shadow-lg shadow-violet-500/10",
          )}
        >
          Continue Learning →
        </button>
      </div>
    </article>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-black text-white overflow-hidden">
      <Sidebar />

      <main
        className={cn(
          "relative flex-1 overflow-y-auto",
          "bg-gradient-to-br from-zinc-950 via-black to-zinc-950",
        )}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
        </div>

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "url('/noise.svg')",
            backgroundSize: "180px 180px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <BentoGrid>
            <BentoTileWrapper className="md:col-span-2 lg:col-span-2">
              <HeroTile user={MOCK_USER} />
            </BentoTileWrapper>

            <BentoTileWrapper>
              <StatsTile />
            </BentoTileWrapper>

            <BentoTileWrapper className="md:col-span-2">
              <ActivityTile />
            </BentoTileWrapper>

            <BentoTileWrapper>
              <NextUpTile />
            </BentoTileWrapper>

            <Suspense
              fallback={Array.from({ length: 3 }).map((_, i) => (
                <CourseCardSkeleton key={i} />
              ))}
            >
              <CourseGrid />
            </Suspense>
          </BentoGrid>
        </div>
      </main>
    </div>
  );
}
