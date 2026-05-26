import { getCourses } from "@/lib/data";
import { CourseCard } from "./CourseCard";
import { ErrorTile } from "./ErrorTile";
import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export async function CourseGrid() {
  const { data: courses, error } = await getCourses();

  if (error || !courses) {
    return <ErrorTile message={error ?? "Could not load courses."} />;
  }

  if (courses.length === 0) {
    return (
      <section
        className={cn(
          "relative overflow-hidden",
          "md:col-span-2 lg:col-span-3",
          "rounded-3xl border border-white/10",
          "bg-gradient-to-br from-zinc-950 via-zinc-900 to-black",
          "shadow-2xl shadow-cyan-500/5",
          "backdrop-blur-xl",
          "p-8",
          "flex flex-col items-center justify-center gap-5",
          "text-center min-h-[260px]",
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_35%)] pointer-events-none" />

        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

        <div className="absolute bottom-0 left-0 h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "url('/noise.svg')",
            backgroundSize: "180px 180px",
          }}
        />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <div
            className={cn(
              "relative flex items-center justify-center",
              "w-16 h-16 rounded-2xl",
              "border border-cyan-400/20",
              "bg-cyan-400/10",
              "shadow-lg shadow-cyan-500/10",
              "backdrop-blur-md",
            )}
          >
            <div className="absolute inset-0 rounded-2xl bg-cyan-400/5 blur-xl" />

            <BookOpen className="relative z-10 w-7 h-7 text-cyan-300" />
          </div>

          <div className="space-y-2 max-w-md">
            <h3 className="font-display text-lg font-semibold tracking-tight text-white">
              No Courses Found
            </h3>

            <p className="text-sm leading-relaxed text-zinc-400">
              Add some rows to your{" "}
              <code
                className={cn(
                  "rounded-lg border border-cyan-400/10",
                  "bg-cyan-400/10 px-2 py-1",
                  "font-mono text-cyan-300 text-xs",
                )}
              >
                courses
              </code>{" "}
              table in Supabase to start building your learning dashboard.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 font-mono">
              Waiting for data
            </span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {courses.map((course, i) => (
        <CourseCard key={course.id} course={course} index={i} colorIndex={i} />
      ))}
    </>
  );
}
