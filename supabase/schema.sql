-- Categories table
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now()
);

-- Tasks table
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  notes text,
  due_date timestamptz,
  priority text not null default 'none' check (priority in ('none','low','medium','high')),
  status text not null default 'open' check (status in ('open','completed')),
  category_id uuid references public.categories(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.categories enable row level security;
alter table public.tasks enable row level security;

-- Personal-use policies: allow everything to anon
create policy "anon_categories_all" on public.categories for all using (true) with check (true);
create policy "anon_tasks_all" on public.tasks for all using (true) with check (true);
