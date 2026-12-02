-- Home page sections: event start times, business ratings and reviews.

-- Events: when the event happens (expires_at stays "when the post stops showing")
alter table public.posts add column starts_at timestamptz;
create index posts_events_idx on public.posts (starts_at) where type = 'event';

-- Ratings cached on the business row so the home page can rank without scanning reviews
alter table public.businesses
  add column rating_avg numeric(2, 1),
  add column rating_count integer not null default 0;
-- Short looping video for the business cover and home page tiles
alter table public.businesses add column cover_video_url text;

create index businesses_rank_idx on public.businesses (category, rating_avg desc nulls last);

-- reviews (CLAUDE.md Section 6)
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  body text,
  created_at timestamptz not null default now(),
  unique (business_id, user_id)
);
create index reviews_business_idx on public.reviews (business_id, created_at desc);

alter table public.reviews enable row level security;
create policy "reviews: public read" on public.reviews for select using (true);
create policy "reviews: insert own" on public.reviews for insert with check (user_id = auth.uid());
create policy "reviews: update own" on public.reviews for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "reviews: delete own" on public.reviews for delete using (user_id = auth.uid());

-- Keep businesses.rating_avg / rating_count in step with reviews
create or replace function public.refresh_business_rating()
returns trigger language plpgsql security definer set search_path = public as $$
declare b uuid := coalesce(new.business_id, old.business_id);
begin
  update businesses set
    rating_avg = (select round(avg(rating)::numeric, 1) from reviews where business_id = b),
    rating_count = (select count(*) from reviews where business_id = b)
  where id = b;
  return null;
end;
$$;

create trigger reviews_refresh_rating
after insert or update or delete on public.reviews
for each row execute function public.refresh_business_rating();
