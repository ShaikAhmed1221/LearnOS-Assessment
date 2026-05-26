"use client";

import { useEffect } from "react";
import { AlertOctagon, RefreshCcw } from "lucide-react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("[Global Error Boundary]", error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="bg-bg-base min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl border border-rose-500/20 bg-bg-elevated p-8 flex flex-col items-center gap-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/10 flex items-center justify-center">
            <AlertOctagon className="w-8 h-8 text-rose-400" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-text-primary">
              Something went wrong
            </h1>
            <p className="text-sm text-text-secondary mt-2 font-mono">
              {error.message || "An unexpected error occurred."}
            </p>
          </div>
          <button
            onClick={reset}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan text-sm font-semibold font-mono hover:bg-accent-cyan/15 transition-colors"
          >
            <RefreshCcw className="w-4 h-4" />
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
