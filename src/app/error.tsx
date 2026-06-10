"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <section className="max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center backdrop-blur-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10">
          <AlertCircle className="h-6 w-6 text-red-400" aria-hidden="true" />
        </div>
        <h1 className="text-xl font-semibold text-zinc-100">
          Could not load dashboard
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          {error.message ||
            "Something went wrong while connecting to the database."}
        </p>
        {error.message?.includes("ngl_courses") && (
          <ol className="mt-4 space-y-2 text-left text-xs text-zinc-500">
            <li>1. Open Supabase Dashboard → SQL Editor</li>
            <li>2. Paste and run the script from <code className="text-violet-400">supabase/seed.sql</code></li>
            <li>3. Click &quot;Try again&quot; below</li>
          </ol>
        )}
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-500"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try again
        </button>
      </section>
    </main>
  );
}
