# NextGen Learning Dashboard

A futuristic student dashboard prototype built for the Frontend Intern Challenge. Features a Bento Grid layout, live Supabase data fetching via Next.js Server Components, and hardware-accelerated Framer Motion animations.

## Tech Stack

- **Next.js 16** (App Router)
- **Supabase** (PostgreSQL)
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**

## Getting Started

### 1. Clone and install

```bash
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Open **SQL Editor** and run the script in [`supabase/seed.sql`](./supabase/seed.sql) (creates the `ngl_courses` table)
3. Copy your project URL and anon key from **Settings → API**

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in your Supabase credentials in `.env.local`.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Architecture

### Server / Client Split

| Layer | Type | Responsibility |
|-------|------|----------------|
| `page.tsx` | Server | Composes layout shell + Suspense boundary |
| `DashboardContent.tsx` | Server | Fetches courses from Supabase |
| `BentoGrid`, `BentoTile`, `Sidebar` | Client | Framer Motion animations and interactions |
| `lib/supabase/server.ts` | Server | Supabase client via `@supabase/ssr` |

Data flows from Supabase → Server Component → props into Client Components. No course data is fetched client-side.

### Loading & Error States

- **Suspense** boundary with `DashboardSkeleton` (pulsing skeleton loaders)
- **`loading.tsx`** for route-level loading
- **`error.tsx`** for graceful database connection failures with retry

### Animations

All animations use `transform` and `opacity` only to avoid layout shifts:

- Staggered tile entrance (fade + translateY)
- Spring-based card hover (`scale: 1.02`, `stiffness: 300`, `damping: 20`)
- Sidebar `layoutId` highlight snap
- Progress bar animates via `scaleX` from 0 to target value

### Responsive Breakpoints

- **Desktop (>1024px):** Full sidebar with labels, 4-column Bento grid
- **Tablet (768–1024px):** Icon-only sidebar (`w-16`), 2-column grid
- **Mobile (<768px):** Bottom navigation bar, single-column stack

## Deploy on Vercel

1. Push to a public GitHub repository
2. Import the repo in [Vercel](https://vercel.com)
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as environment variables
4. Deploy

## Project Structure

```
src/
├── app/                  # Routes, loading, error
├── components/
│   ├── bento/            # Bento grid tiles
│   ├── dashboard/        # Server content + skeleton
│   ├── layout/           # Sidebar, shell
│   └── ui/               # ProgressBar, Skeleton, DynamicIcon
└── lib/
    ├── supabase/         # Server client + queries
    ├── types.ts          # Course interface
    └── icons.ts          # Lucide icon mapping
```

## Challenges Faced

- **Animation performance:** Used `scaleX` for progress bars and `scale` for hover instead of width/height changes to prevent layout reflows.
- **Server/Client boundary:** Kept data fetching strictly in Server Components while isolating Framer Motion to client wrappers.
- **Responsive sidebar:** Implemented three distinct navigation patterns (full, icon-only, bottom bar) within a single `Sidebar` component.
