import Link from "next/link";
import { Home, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-6">
      <div className="max-w-sm w-full text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-bg-elevated border border-bg-border flex items-center justify-center">
          <SearchX className="w-9 h-9 text-text-muted" />
        </div>
        <div>
          <h1 className="font-display text-5xl font-black text-text-primary tracking-tighter">
            404
          </h1>
          <p className="text-text-secondary font-body mt-2">
            This page doesn&apos;t exist in the learning matrix.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan text-sm font-semibold font-mono hover:bg-accent-cyan/15 transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
