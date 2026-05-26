# LearnOS — Student Dashboard

A futuristic, highly animated learning dashboard built for the Frontend Intern Challenge. Dark mode, Bento Grid layout, Supabase-powered, and buttery smooth via Framer Motion.

---

## 🚀 Getting Started

### 1. Clone & install

```bash
git clone <your-repo-url>
cd learning-dashboard
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. In the SQL Editor, paste and run **`supabase/schema.sql`** — this creates the `courses` table, enables RLS, and inserts 4 seed rows
3. Copy your project's **URL** and **anon key** from Settings → API

### 3. Environment variables

```bash
cp .env.example .env.local
# Fill in your Supabase credentials
```

### 4. Run the dev server

```bash
npm run dev
# Open http://localhost:3000
```

---

## 🏗 Architecture

### Server / Client Component Split

| Component | Type | Why |
|---|---|---|
| `app/page.tsx` | **Server** | Orchestrates layout; no browser APIs needed |
| `CourseGrid` | **Server** | Fetches from Supabase directly on the server |
| `HeroTile` | **Client** | Uses `new Date()` for dynamic greeting |
| `ActivityTile` | **Client** | Generates pseudo-random data deterministically |
| `Sidebar` | **Client** | Requires `useState` for collapse + active state |
| `CourseCard` | **Client** | Framer Motion `whileHover` and `useInView` |
| `ProgressBar` | **Client** | `useSpring`, `useInView`, `useMotionValue` |

### Data Flow

```
app/page.tsx (Server)
  └─ <Suspense fallback={<CourseCardSkeleton />}>
       └─ CourseGrid (Server) ──→ getCourses() ──→ Supabase PostgreSQL
            └─ CourseCard[] (Client, animated)
```

The `Suspense` boundary means the page shell (sidebar, hero, stats) renders immediately via SSR. Supabase course data **streams in** without blocking the initial paint — zero layout shift.

### Supabase Security

- Uses `@supabase/ssr`'s `createServerClient` (not the browser client) inside Server Components
- The anon key is exposed to the browser only via `NEXT_PUBLIC_` prefix — this is safe because Row Level Security (RLS) is enabled on the `courses` table
- The service role key is **never used** — public read is granted via a permissive RLS policy

---

## ✨ Animation System

All animations use **Framer Motion** with zero layout shifts — every effect uses only `transform` and `opacity`.

| Interaction | Technique | Physics |
|---|---|---|
| Page tile entrance | `variants` + `staggerChildren` | `spring { stiffness: 280, damping: 24 }` |
| Card hover elevation | `whileHover: { scale: 1.02 }` | `spring { stiffness: 300, damping: 20 }` |
| Sidebar active pill | `layoutId="sidebar-active-pill"` | `spring { stiffness: 400, damping: 30 }` |
| Progress bar fill | `animate` from `0%` to `value%` | Custom cubic-bezier `[0.34, 1.56, 0.64, 1]` |
| Activity graph cells | Staggered `scale` + `opacity` | `spring { stiffness: 400, damping: 25 }` |
| Skeleton shimmer | CSS `@keyframes shimmer` via Tailwind | n/a (CSS-only, GPU composited) |

---

## 📐 Responsive Breakpoints

| Viewport | Layout |
|---|---|
| `< 768px` | Single-column Bento stack; sidebar moves to **bottom tab bar** |
| `768–1024px` | 2-column Bento grid; sidebar **collapses to icon rail** |
| `> 1024px` | Full 3-column Bento grid; **full sidebar** (expandable/collapsible) |

---

## 🗂 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Google Fonts (Syne, Outfit, JetBrains Mono)
│   ├── page.tsx            # Dashboard (Server Component)
│   ├── loading.tsx         # Next.js loading UI → skeleton
│   ├── global-error.tsx    # Global error boundary
│   ├── not-found.tsx       # 404 page
│   ├── globals.css         # Tailwind base + custom keyframes
│   └── courses/
│       └── page.tsx        # /courses route
├── components/
│   ├── layout/
│   │   └── Sidebar.tsx     # Collapsible nav with layoutId animations
│   ├── dashboard/
│   │   ├── BentoGrid.tsx   # Staggered entrance container
│   │   ├── HeroTile.tsx    # Greeting + XP bar + stat chips
│   │   ├── CourseGrid.tsx  # Server Component: fetches + renders courses
│   │   ├── CourseCard.tsx  # Client Component: animated course tile
│   │   ├── ActivityTile.tsx# Contribution graph
│   │   ├── StatsTile.tsx   # Quick stats
│   │   └── ErrorTile.tsx   # Graceful error state
│   └── ui/
│       ├── DynamicIcon.tsx # Renders Lucide icons by name string
│       ├── ProgressBar.tsx # spring-animated, viewport-triggered progress
│       └── Skeleton.tsx    # Shimmer loading skeletons
├── lib/
│   ├── supabase/
│   │   ├── server.ts       # createServerClient (SSR-safe)
│   │   └── client.ts      # createBrowserClient
│   ├── data.ts             # Server-side data fetching functions
│   └── utils.ts            # cn(), mock data, nav items, helpers
└── types/
    └── index.ts            # TypeScript interfaces + Database generic type
```

---

## 🧪 Type Safety

Supabase responses are typed end-to-end via the `Database` generic:

```ts
// src/types/index.ts
export interface Database {
  public: {
    Tables: {
      courses: { Row: Course; Insert: ...; Update: ...; };
    };
  };
}

// Passed to createServerClient<Database>() — all .from('courses').select() calls are typed
```

---

## Challenges & Decisions

**Dynamic Lucide icons from a string** — The `icon_name` field in Supabase is a string like `"Layers"`. Rather than a giant `switch` statement, `DynamicIcon` does a keyed lookup on the entire `lucide-react` namespace with a normalization step (handles `snake_case`, `kebab-case`, and `PascalCase`). Fallback to `BookOpen` if unrecognized.

**Spring physics without layout shifts** — All Framer Motion animations exclusively use `transform` (scale, translateY) and `opacity`. Progress bar width is animated via `motion.div` with an `animate` prop, not by changing DOM layout properties — this keeps everything GPU-composited.

**Streaming architecture** — `CourseGrid` is a Server Component inside `<Suspense>`. This means Supabase network latency (which can be 100–400ms cold) doesn't block the initial HTML. The skeleton renders immediately; courses stream in when the async fetch completes.
