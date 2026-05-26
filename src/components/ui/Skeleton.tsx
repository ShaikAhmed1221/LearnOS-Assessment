import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-bg-elevated",
        "before:absolute before:inset-0",
        "before:bg-gradient-to-r before:from-transparent before:via-white/[0.04] before:to-transparent",
        "before:animate-shimmer before:bg-[length:200%_100%]",
        className
      )}
    />
  );
}

export function CourseCardSkeleton() {
  return (
    <article className="rounded-3xl border border-bg-border bg-bg-elevated p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <Skeleton className="w-11 h-11 rounded-xl" />
        <Skeleton className="w-16 h-5 rounded-full" />
      </div>
      <div className="space-y-2 flex-1">
        <Skeleton className="w-3/4 h-5 rounded-lg" />
        <Skeleton className="w-1/2 h-4 rounded-lg" />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between">
          <Skeleton className="w-16 h-3 rounded" />
          <Skeleton className="w-8 h-3 rounded" />
        </div>
        <Skeleton className="w-full h-2 rounded-full" />
      </div>
    </article>
  );
}


export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-6">
      <Skeleton className="lg:col-span-2 h-52 rounded-3xl" />
      <Skeleton className="h-52 rounded-3xl" />
      {Array.from({ length: 4 }).map((_, i) => (
        <CourseCardSkeleton key={i} />
      ))}
    </div>
  );
}
