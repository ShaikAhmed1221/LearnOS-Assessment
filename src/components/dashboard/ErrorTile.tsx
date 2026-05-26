import { AlertTriangle, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ErrorTileProps {
  message?: string;
}

export function ErrorTile({ message = "Failed to load data" }: ErrorTileProps) {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "relative overflow-hidden rounded-3xl",
        "border border-rose-500/20",
        "bg-gradient-to-br from-zinc-950 via-zinc-900 to-black",
        "shadow-2xl shadow-rose-500/10",
        "backdrop-blur-xl",
        "p-6 min-h-[220px]",
        "flex flex-col items-center justify-center gap-4 text-center",
      )}
      role="alert"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244,63,94,0.12),transparent_40%)] pointer-events-none" />

      <div className="absolute -top-20 right-0 h-56 w-56 rounded-full bg-rose-500/10 blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "url('/noise.svg')",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-4">
        <motion.div
          animate={{
            scale: [1, 1.04, 1],
          }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={cn(
            "relative flex items-center justify-center",
            "w-14 h-14 rounded-2xl",
            "border border-rose-400/20",
            "bg-rose-500/10",
            "shadow-lg shadow-rose-500/20",
            "backdrop-blur-md",
          )}
        >
          <div className="absolute inset-0 rounded-2xl bg-rose-400/5 blur-xl" />

          <AlertTriangle className="relative z-10 w-6 h-6 text-rose-300" />
        </motion.div>

        <div className="space-y-1.5">
          <h3 className="font-display font-semibold text-rose-200 text-sm tracking-wide">
            Database Connection Error
          </h3>

          <p className="text-xs text-zinc-400 font-mono leading-relaxed max-w-xs">
            {message}
          </p>
        </div>

        <form action="">
          <button
            type="submit"
            className={cn(
              "group inline-flex items-center gap-2",
              "rounded-xl border border-white/10",
              "bg-white/[0.03]",
              "hover:bg-white/[0.06]",
              "px-4 py-2",
              "text-xs font-mono text-rose-200",
              "transition-all duration-300",
              "shadow-lg shadow-rose-500/5",
            )}
          >
            <RefreshCw className="w-3.5 h-3.5 transition-transform duration-500 group-hover:rotate-180" />

            <span className="tracking-wide">Retry Connection</span>
          </button>
        </form>
      </div>
    </motion.section>
  );
}
