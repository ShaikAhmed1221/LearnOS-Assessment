import { cn } from "@/lib/utils";

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
        "gap-4 p-4 md:gap-5 md:p-6",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
        <div className="absolute -top-32 left-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="absolute top-1/3 right-0 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "url('/noise.svg')",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:42px_42px]" />

      <div className="relative z-10 contents">{children}</div>
    </div>
  );
}

interface BentoTileWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoTileWrapper({
  children,
  className,
}: BentoTileWrapperProps) {
  return (
    <div
      className={cn(
        "group relative transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 bg-cyan-500/5" />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
