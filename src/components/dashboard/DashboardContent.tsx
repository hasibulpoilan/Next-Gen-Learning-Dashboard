import { BentoGrid } from "@/components/bento/BentoGrid";
import { getCourses } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export async function DashboardContent() {
  const courses = await getCourses();
  return <BentoGrid courses={courses} />;
}
