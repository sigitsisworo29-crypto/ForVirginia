-- ============================================================
-- Untuk Vira Virginia — Supabase schema
-- Jalankan seluruh file ini di Supabase Dashboard > SQL Editor
-- ============================================================

-- 1) Reactions (single-row counter)
create table if not exists reactions (
  id int primary key default 1,
  count int not null default 12,
  constraint reactions_single_row check (id = 1)
);

insert into reactions (id, count)
values (1, 12)
on conflict (id) do nothing;

-- 2) Guestbook replies
create table if not exists replies (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 40),
  message text not null check (char_length(message) between 1 and 500),
  created_at timestamptz not null default now()
);

-- 3) Gallery photos
create table if not exists gallery (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  caption text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Row Level Security
-- ============================================================
alter table reactions enable row level security;
alter table replies enable row level security;
alter table gallery enable row level security;

-- Anyone can read reactions, replies, gallery
create policy "public read reactions" on reactions
  for select using (true);

create policy "public read replies" on replies
  for select using (true);

create policy "public insert replies" on replies
  for insert with check (true);

create policy "public read gallery" on gallery
  for select using (true);

-- NOTE: there is deliberately NO public update policy on `reactions`.
-- Updates only happen through the increment_reaction() function below,
-- which runs with elevated privileges (security definer). This avoids
-- visitors being able to set the counter to an arbitrary value directly.

-- ============================================================
-- Safe increment function (avoids race conditions on rapid clicks)
-- ============================================================
create or replace function increment_reaction()
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count int;
begin
  update reactions
  set count = count + 1
  where id = 1
  returning count into new_count;

  return new_count;
end;
$$;

grant execute on function increment_reaction() to anon, authenticated;

-- ============================================================
-- Realtime
-- After running this file, go to:
-- Supabase Dashboard > Database > Replication
-- and enable Realtime for the `replies` and `reactions` tables,
-- so the guestbook and reaction count update live for every visitor.
-- ============================================================

-- ============================================================
-- Optional: seed a couple of gallery rows once you have photo URLs
-- (e.g. from a public Supabase Storage bucket called "gallery")
-- ============================================================
-- insert into gallery (url, caption, sort_order) values
--   ('https://YOUR-PROJECT.supabase.co/storage/v1/object/public/gallery/photo1.jpg', 'momen 1 🤍', 1),
--   ('https://YOUR-PROJECT.supabase.co/storage/v1/object/public/gallery/photo2.jpg', 'momen 2 🤍', 2);
