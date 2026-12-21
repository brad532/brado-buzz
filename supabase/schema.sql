-- BRADO BUZZ database schema
create extension if not exists pgcrypto;
create table if not exists public.articles (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 slug text not null unique,
 excerpt text,
 content text,
 category text not null default 'News',
 cover_image text,
 author text,
 status text not null default 'draft' check (status in ('draft','published')),
 featured boolean not null default false,
 views integer not null default 0,
 created_at timestamptz not null default now(),
 published_at timestamptz
);
create index if not exists articles_status_published_idx on public.articles(status,published_at desc);
alter table public.articles enable row level security;
drop policy if exists "Public can read published articles" on public.articles;
create policy "Public can read published articles" on public.articles for select using (status='published');
drop policy if exists "Authenticated editors can read all articles" on public.articles;
create policy "Authenticated editors can read all articles" on public.articles for select to authenticated using (true);
drop policy if exists "Authenticated editors can create articles" on public.articles;
create policy "Authenticated editors can create articles" on public.articles for insert to authenticated with check (true);
drop policy if exists "Authenticated editors can update articles" on public.articles;
create policy "Authenticated editors can update articles" on public.articles for update to authenticated using (true) with check (true);
drop policy if exists "Authenticated editors can delete articles" on public.articles;
create policy "Authenticated editors can delete articles" on public.articles for delete to authenticated using (true);
-- Automatically stamp publication time when an editor publishes.
create or replace function public.set_article_published_at()
returns trigger language plpgsql as $$
begin
 if new.status='published' and (old.status is distinct from 'published' or new.published_at is null) then
   new.published_at=now();
 end if;
 return new;
end; $$;
drop trigger if exists article_publish_timestamp on public.articles;
create trigger article_publish_timestamp before update on public.articles for each row execute function public.set_article_published_at();
