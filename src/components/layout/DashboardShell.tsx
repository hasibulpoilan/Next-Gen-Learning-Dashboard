"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import type { ReactNode } from "react";

interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar />
      <main className="flex-1 overflow-y-auto pb-20 pt-16 md:pb-6 md:pt-6">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}
