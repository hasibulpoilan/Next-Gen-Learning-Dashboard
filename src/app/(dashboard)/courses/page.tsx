import { Suspense } from "react";
import { CoursesContent } from "@/components/pages/CoursesContent";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";

export const dynamic = "force-dynamic";

export default function CoursesPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <CoursesContent />
    </Suspense>
  );
}
