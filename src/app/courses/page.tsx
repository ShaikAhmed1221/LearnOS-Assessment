import { Suspense } from "react";
import { BookOpen } from "lucide-react";

import { Sidebar } from "@/components/layout/Sidebar";
import { CourseGrid } from "@/components/dashboard/CourseGrid";
import { BentoGrid, BentoTileWrapper } from "@/components/dashboard/BentoGrid";

import { CourseCardSkeleton } from "@/components/ui/Skeleton";

import { MOCK_USER, cn } from "@/lib/utils";

const SidebarWithUser = Sidebar as any;

export default function CoursesPage() {
  return (
    <div
      className={cn("flex min-h-screen overflow-hidden", "bg-black text-white")}
    >
      <SidebarWithUser user={MOCK_USER} />

      <main
        className={cn(
          "relative flex-1 min-w-0 overflow-y-auto",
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

        <div className="relative z-10">
          <section className="px-6 pt-8 pb-3 md:px-8">
            <div
              className={cn(
                "relative overflow-hidden rounded-3xl",
                "border border-white/10",
                "bg-gradient-to-br from-zinc-950 via-zinc-900 to-black",
                "shadow-2xl shadow-cyan-500/10",
                "backdrop-blur-xl",
                "p-6",
              )}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_35%)] pointer-events-none" />

              <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

              <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: "url('/noise.svg')",
                  backgroundSize: "180px 180px",
                }}
              />

              <div className="relative z-10 flex items-center gap-4">
                <div
                  className={cn(
                    "relative flex h-14 w-14 items-center justify-center rounded-2xl",
                    "border border-cyan-400/20",
                    "bg-cyan-400/10",
                    "shadow-lg shadow-cyan-500/10",
                  )}
                >
                  <div className="absolute inset-0 rounded-2xl bg-cyan-400/5 blur-xl" />

                  <BookOpen className="relative z-10 h-6 w-6 text-cyan-300" />
                </div>

                <div>
                  <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white">
                    My Courses
                  </h1>

                  <p className="mt-1 text-sm text-zinc-400 font-body">
                    All your enrolled and completed learning modules
                  </p>
                </div>
              </div>
            </div>
          </section>

          <BentoGrid className="pb-10">
            <Suspense
              fallback={
                <>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <BentoTileWrapper key={i}>
                      <CourseCardSkeleton />
                    </BentoTileWrapper>
                  ))}
                </>
              }
            >
              <CourseGrid />
            </Suspense>
          </BentoGrid>
        </div>
      </main>
    </div>
  );
}
