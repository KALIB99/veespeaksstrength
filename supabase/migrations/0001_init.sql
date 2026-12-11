-- God's Grace — initial schema
-- Tables: posts, subscribers, launch_team_applications, contact_messages, admins
-- RLS: public can read published posts; public can insert into form tables; admins can do everything.

create extension if not exists "pgcrypto";

-- ────────────────────────────────────────────────
-- POSTS (the "Notes from Grace" journal)
-- ────────────────────────────────────────────────
create table if not exists public.posts (
  id              uuid primary key default gen_random_uuid(),
  slug            text unique not null,
  title           text not null,
  excerpt         text,
  content_html    text not null default '',
  cover_url       text,
  tags            text[] not null default '{}',
  status          text not null default 'draft' check (status in ('draft','published')),
  published_at    timestamptz,
  reading_minutes int not null default 1,
  og_title        text,
  og_description  text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index if not exists posts_status_published_at_idx
  on public.posts (status, published_at desc);
create index if not exists posts_tags_idx on public.posts using gin (tags);

-- ────────────────────────────────────────────────
-- FORM TABLES
-- ────────────────────────────────────────────────
create table if not exists public.subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      citext unique not null,
  source     text not null default 'home',
  created_at timestamptz not null default now()
);

create table if not exists public.launch_team_applications (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      citext not null,
  country    text,
  instagram  text,
  facebook   text,
  why_join    text,
  how_help    text,
  status     text not null default 'new' check (status in ('new','approved','declined')),
  created_at timestamptz not null default now()
);
create index if not exists launch_team_status_idx on public.launch_team_applications (status, created_at desc);

create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      citext not null,
  subject    text,
  message    text not null,
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists contact_messages_created_idx on public.contact_messages (created_at desc);

-- ────────────────────────────────────────────────
-- ADMINS (allowlist of auth.users)
-- ────────────────────────────────────────────────
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email   citext,
  created_at timestamptz not null default now()
);

-- ────────────────────────────────────────────────
-- is_admin() helper for RLS
-- ────────────────────────────────────────────────
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admins a
    where a.user_id = auth.uid()
  );
$$;

-- ────────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ────────────────────────────────────────────────
alter table public.posts                     enable row level security;
alter table public.subscribers                enable row level security;
alter table public.launch_team_applications   enable row level security;
alter table public.contact_messages           enable row level security;
alter table public.admins                    enable row level security;

-- posts: public reads only published + scheduled-to-be-live; admins everything
create policy "public read published posts"
  on public.posts for select
  using (status = 'published' and published_at is not null and published_at <= now());
create policy "admin all posts"
  on public.posts for all
  using (public.is_admin()) with check (public.is_admin());

-- subscribers: public insert only, admin read
create policy "public subscribe"
  on public.subscribers for insert with check (true);
create policy "admin read subscribers"
  on public.subscribers for select using (public.is_admin());

-- launch_team_applications: public insert only, admin all
create policy "public apply"
  on public.launch_team_applications for insert with check (true);
create policy "admin all applications"
  on public.launch_team_applications for all using (public.is_admin()) with check (public.is_admin());

-- contact_messages: public insert only, admin all
create policy "public send message"
  on public.contact_messages for insert with check (true);
create policy "admin all messages"
  on public.contact_messages for all using (public.is_admin()) with check (public.is_admin());

-- admins: only admins can read
create policy "admin read admins"
  on public.admins for select using (public.is_admin());

-- ────────────────────────────────────────────────
-- STORAGE BUCKET for blog cover images
-- ────────────────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

create policy "public read blog images"
  on storage.objects for select
  using (bucket_id = 'blog-images');
create policy "admin upload blog images"
  on storage.objects for insert with check (
    bucket_id = 'blog-images' and public.is_admin()
  );
create policy "admin update blog images"
  on storage.objects for update using (
    bucket_id = 'blog-images' and public.is_admin()
  );
create policy "admin delete blog images"
  on storage.objects for delete using (
    bucket_id = 'blog-images' and public.is_admin()
  );

-- ────────────────────────────────────────────────
-- updated_at trigger for posts
-- ────────────────────────────────────────────────
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists posts_touch_updated_at on public.posts;
create trigger posts_touch_updated_at
  before update on public.posts
  for each row execute function public.touch_updated_at();
