-- Run this once in Supabase Dashboard > SQL Editor.
-- It lets the admin panel save shared website content for all visitors.

create table if not exists public.site_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "Anyone can read site content" on public.site_content;
create policy "Anyone can read site content"
on public.site_content for select
using (true);

drop policy if exists "Anyone can upsert site content" on public.site_content;
create policy "Anyone can upsert site content"
on public.site_content for insert
with check (id = 'anf_admin_data');

drop policy if exists "Anyone can update site content" on public.site_content;
create policy "Anyone can update site content"
on public.site_content for update
using (id = 'anf_admin_data')
with check (id = 'anf_admin_data');
