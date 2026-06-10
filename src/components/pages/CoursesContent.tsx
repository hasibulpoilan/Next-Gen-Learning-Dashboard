import { CourseTile } from "@/components/bento/CourseTile";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCourses } from "@/lib/supabase/queries";

export async function CoursesContent() {
  const courses = await getCourses();

  return (
    <section>
      <PageHeader
        title="My Courses"
        description="All your active learning paths in one place."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course, index) => (
          <CourseTile key={course.id} course={course} index={index} />
        ))}
      </div>
    </section>
  );
}
