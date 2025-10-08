# ToDo App (Next.js + Tailwind + shadcn-style + Supabase)

## Setup
- **Install deps**
```bash
pnpm i # or npm i / yarn
```
- **Create env**
Copy `.env.example` to `.env.local` and fill `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from your Supabase project.

- **Create database**
Run the SQL in `supabase/schema.sql` in your Supabase project's SQL editor.

- **Dev**
```bash
pnpm dev
```

## Features
- Add, complete, edit, delete tasks
- Categories/tags with None placeholder
- Priority: none/low/medium/high
- Due date via calendar picker
- Sidebar filters: search, category, priority, status, due date
- Category management: create, rename, delete
- Light/dark theme and whimsical background

## Notes
- RLS policies in `schema.sql` are permissive for personal use (anon full access). Tighten for production.
