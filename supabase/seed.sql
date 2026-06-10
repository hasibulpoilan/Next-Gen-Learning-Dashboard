create table if not exists ngl_courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamptz default now()
);

alter table ngl_courses enable row level security;

drop policy if exists "Allow public read access" on ngl_courses;

create policy "Allow public read access"
  on ngl_courses for select
  using (true);

insert into ngl_courses (title, progress, icon_name)
select * from (values
  ('Advanced React Patterns', 75, 'Code2'),
  ('TypeScript Mastery', 45, 'Braces'),
  ('UI/UX Design Systems', 60, 'Palette'),
  ('Node.js Backend', 30, 'Server')
) as seed(title, progress, icon_name)
where not exists (select 1 from ngl_courses limit 1);
