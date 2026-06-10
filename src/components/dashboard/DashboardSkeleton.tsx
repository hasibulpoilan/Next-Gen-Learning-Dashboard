import { Skeleton } from "@/components/ui/Skeleton";

export function DashboardSkeleton() {
  return (
    <section
      className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
      aria-label="Loading dashboard"
      aria-busy="true"
    >
      <Skeleton className="min-h-[220px] md:col-span-1 lg:col-span-2 lg:min-h-[280px]" />
      <Skeleton className="min-h-[220px] md:col-span-1 lg:col-span-2 lg:min-h-[280px]" />
      <Skeleton className="min-h-[180px]" />
      <Skeleton className="min-h-[180px]" />
      <Skeleton className="min-h-[180px]" />
      <Skeleton className="min-h-[180px]" />
    </section>
  );
}
