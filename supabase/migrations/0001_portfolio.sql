-- Portfolio content. Anyone can read published rows. Nobody can write through
-- the public key: edit in the Supabase dashboard.
create table if not exists public.projects (
  slug text primary key check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  tier text not null default 'more' check (tier in ('featured', 'more', 'earlier')),
  role text,
  status text,
  year text,
  summary text not null,
  problem text,
  did text[] not null default '{}',
  system jsonb,
  stack text[] not null default '{}',
  image text,
  image_style text check (image_style in ('screen', 'icon')),
  image_bg text,
  links jsonb not null default '[]' check (jsonb_typeof(links) = 'array'),
  position integer not null default 1000,
  published boolean not null default false
);

create table if not exists public.experience (
  slug text primary key check (slug ~ '^[a-z0-9-]+$'),
  company text not null,
  title text not null,
  dates text,
  points text[] not null default '{}',
  icon text,
  icon_bg text,
  position integer not null default 1000,
  published boolean not null default false
);

alter table public.projects enable row level security;
alter table public.experience enable row level security;

revoke all on public.projects, public.experience from anon, authenticated;
grant select on public.projects, public.experience to anon, authenticated;

create policy "published projects are public" on public.projects
  for select to anon, authenticated using (published);
create policy "published experience is public" on public.experience
  for select to anon, authenticated using (published);
