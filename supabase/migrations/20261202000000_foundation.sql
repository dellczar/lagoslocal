-- Phase 0 foundation: core tables for neighbourhoods, businesses and posts.
-- Later phases add the rest of CLAUDE.md Section 6 in their own migrations.

create extension if not exists pgcrypto;

-- profiles ------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  phone text,
  avatar_url text,
  role text not null default 'customer' check (role in ('customer', 'business', 'admin')),
  created_at timestamptz not null default now()
);

-- neighbourhoods ------------------------------------------------------------
create table public.neighbourhoods (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order smallint not null default 0  -- order of the header pills
);

create table public.user_neighbourhoods (
  user_id uuid not null references auth.users (id) on delete cascade,
  neighbourhood_id uuid not null references public.neighbourhoods (id) on delete cascade,
  primary key (user_id, neighbourhood_id)
);

-- businesses ----------------------------------------------------------------
create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null,
  neighbourhood_id uuid not null references public.neighbourhoods (id),
  address text,
  lat double precision,
  lng double precision,
  hours jsonb,
  price_level smallint check (price_level between 1 and 4),
  whatsapp_number text,
  verified boolean not null default false,
  cac_number text,
  owner_id uuid references auth.users (id),
  avg_reply_minutes integer,
  created_at timestamptz not null default now()
);
create index businesses_neighbourhood_idx on public.businesses (neighbourhood_id);

create table public.business_members (
  business_id uuid not null references public.businesses (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('owner', 'staff')),
  permissions jsonb not null default '{}'::jsonb,
  primary key (business_id, user_id)
);

create table public.follows (
  user_id uuid not null references auth.users (id) on delete cascade,
  business_id uuid not null references public.businesses (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, business_id)
);

-- posts ---------------------------------------------------------------------
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  type text not null check (type in ('update', 'deal', 'new_item', 'event', 'reel')),
  caption text not null default '',
  tags text[] not null default '{}',
  neighbourhood_id uuid not null references public.neighbourhoods (id),
  expires_at timestamptz,
  source text not null default 'native' check (source in ('native', 'instagram', 'facebook', 'tiktok')),
  external_id text,
  created_at timestamptz not null default now(),
  unique (source, external_id)
);
create index posts_feed_idx on public.posts (neighbourhood_id, created_at desc);
create index posts_business_idx on public.posts (business_id, created_at desc);

create table public.post_media (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  url text not null,
  kind text not null check (kind in ('image', 'video')),
  width integer,
  height integer,
  position smallint not null default 0
);

-- helpers -------------------------------------------------------------------
create or replace function public.is_business_member(b uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from business_members where business_id = b and user_id = auth.uid());
$$;

-- Row Level Security --------------------------------------------------------
-- Admin work uses the service role key server-side, which bypasses RLS.
alter table public.profiles enable row level security;
alter table public.neighbourhoods enable row level security;
alter table public.user_neighbourhoods enable row level security;
alter table public.businesses enable row level security;
alter table public.business_members enable row level security;
alter table public.follows enable row level security;
alter table public.posts enable row level security;
alter table public.post_media enable row level security;

-- profiles: owner reads/updates own row
create policy "profiles: read own" on public.profiles for select using (id = auth.uid());
create policy "profiles: update own" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
-- users may only edit their name and avatar; role and phone are set server-side
revoke update on public.profiles from anon, authenticated;
grant update (display_name, avatar_url) on public.profiles to authenticated;
create policy "profiles: insert own" on public.profiles for insert with check (id = auth.uid() and role = 'customer');

-- public directory data
create policy "neighbourhoods: public read" on public.neighbourhoods for select using (true);
create policy "businesses: public read" on public.businesses for select using (true);
create policy "posts: public read" on public.posts for select using (true);
create policy "post_media: public read" on public.post_media for select using (true);

-- members write only to their own business's posts
create policy "posts: members insert" on public.posts for insert with check (public.is_business_member(business_id));
create policy "posts: members update" on public.posts for update using (public.is_business_member(business_id));
create policy "posts: members delete" on public.posts for delete using (public.is_business_member(business_id));
create policy "post_media: members write" on public.post_media for all
  using (public.is_business_member((select business_id from public.posts p where p.id = post_id)))
  with check (public.is_business_member((select business_id from public.posts p where p.id = post_id)));

-- members can see who else is on their business
create policy "business_members: read own business" on public.business_members for select using (public.is_business_member(business_id));

-- customers own their follows and neighbourhood picks
create policy "follows: read own" on public.follows for select using (user_id = auth.uid());
create policy "follows: insert own" on public.follows for insert with check (user_id = auth.uid());
create policy "follows: delete own" on public.follows for delete using (user_id = auth.uid());
create policy "user_neighbourhoods: read own" on public.user_neighbourhoods for select using (user_id = auth.uid());
create policy "user_neighbourhoods: insert own" on public.user_neighbourhoods for insert with check (user_id = auth.uid());
create policy "user_neighbourhoods: delete own" on public.user_neighbourhoods for delete using (user_id = auth.uid());
