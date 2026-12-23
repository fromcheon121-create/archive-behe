-- ARCHIVE BEHE — Supabase Schema & RLS Policies
-- Supabase Dashboard > SQL Editor에서 실행하세요.

create extension if not exists pgcrypto;

-- 1. posts 테이블
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('work', 'devlog')),
  title text not null,
  slug text not null unique,
  category text not null default 'app' check (category in ('app', 'game', 'web', 'book', 'product')),
  status text not null default 'released' check (status in ('released', 'in-progress')),
  client_or_project text not null default '',
  role text not null default '',
  year text not null default '',
  summary text not null default '',
  content text not null default '',
  thumbnail_url text default null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 기존 테이블에 NOT NULL 제약이 있다면 해제
alter table public.posts alter column thumbnail_url drop not null;

create index if not exists idx_posts_kind_created on public.posts (kind, created_at desc);
create index if not exists idx_posts_category on public.posts (category);

-- updated_at 자동 갱신 트리거
create or replace function public.set_posts_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_posts_updated_at on public.posts;
create trigger trg_posts_updated_at
before update on public.posts
for each row
execute function public.set_posts_updated_at();

-- 2. RLS (Row Level Security): 공개 읽기 전용, 로그인한 본인만 쓰기/수정/삭제
alter table public.posts enable row level security;

drop policy if exists "Public can read posts" on public.posts;
create policy "Public can read posts"
on public.posts
for select
to anon, authenticated
using (true);

drop policy if exists "Authenticated owner can insert posts" on public.posts;
create policy "Authenticated owner can insert posts"
on public.posts
for insert
to authenticated
with check (auth.uid() is not null);

drop policy if exists "Authenticated owner can update posts" on public.posts;
create policy "Authenticated owner can update posts"
on public.posts
for update
to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

drop policy if exists "Authenticated owner can delete posts" on public.posts;
create policy "Authenticated owner can delete posts"
on public.posts
for delete
to authenticated
using (auth.uid() is not null);

-- (선택) 특정 관리자 이메일 1명에게만 쓰기를 허용하려면 위 정책의 auth.uid() is not null 대신
-- 아래 조건으로 교체하세요:
-- (auth.jwt() ->> 'email') = 'your-admin-email@example.com'

-- 3. Storage 버킷 (archive-media): 공개 읽기, 로그인 사용자만 업로드/삭제
insert into storage.buckets (id, name, public)
values ('archive-media', 'archive-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read archive-media" on storage.objects;
create policy "Public read archive-media"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'archive-media');

drop policy if exists "Authenticated upload archive-media" on storage.objects;
create policy "Authenticated upload archive-media"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'archive-media' and auth.uid() is not null);

drop policy if exists "Authenticated update archive-media" on storage.objects;
create policy "Authenticated update archive-media"
on storage.objects
for update
to authenticated
using (bucket_id = 'archive-media' and auth.uid() is not null);

drop policy if exists "Authenticated delete archive-media" on storage.objects;
create policy "Authenticated delete archive-media"
on storage.objects
for delete
to authenticated
using (bucket_id = 'archive-media' and auth.uid() is not null);
