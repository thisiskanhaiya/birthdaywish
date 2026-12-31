create table public.worlds (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 3 and 80),
 nickname text not null check (char_length(nickname) between 2 and 50),
 description text not null check (char_length(description) between 15 and 200),
 mood text not null check (mood in ('Dreamy','Peaceful','Curious','Playful','Nostalgic')),
 story text not null check (char_length(story) between 50 and 5000),
 illustration_path text,
 status text not null default 'pending' check (status in ('pending','approved','rejected')),
 created_at timestamptz not null default now()
);
create index worlds_public_created on public.worlds(created_at desc) where status='approved';
alter table public.worlds enable row level security;
revoke all on public.worlds from anon, authenticated;
grant select on public.worlds to anon, authenticated;
create policy "Only approved worlds are readable" on public.worlds for select to anon, authenticated using (status='approved');

create table public.introductions (
 id uuid primary key default gen_random_uuid(),
 nickname text not null check (char_length(nickname) between 2 and 50),
 introduction text not null check (char_length(introduction) between 10 and 1000),
 special text not null check (char_length(special) between 10 and 1000),
 message text not null default '' check (char_length(message)<=1000),
 created_at timestamptz not null default now()
);
alter table public.introductions enable row level security;
revoke all on public.introductions from anon, authenticated;

create table public.submission_limits (
 fingerprint text primary key,
 window_start timestamptz not null,
 attempts integer not null default 1
);
alter table public.submission_limits enable row level security;
revoke all on public.submission_limits from anon, authenticated;

create or replace function public.consume_submission_limit(client_fingerprint text)
returns boolean language plpgsql security definer set search_path=public as $$
declare current_attempts integer;
begin
 insert into public.submission_limits(fingerprint,window_start,attempts)
 values(client_fingerprint,date_trunc('hour',now()),1)
 on conflict(fingerprint) do update set
 attempts=case when submission_limits.window_start<date_trunc('hour',now()) then 1 else submission_limits.attempts+1 end,
 window_start=date_trunc('hour',now())
 returning attempts into current_attempts;
 return current_attempts<=5;
end;
$$;
revoke all on function public.consume_submission_limit(text) from public,anon,authenticated;
grant execute on function public.consume_submission_limit(text) to service_role;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('world-illustrations','world-illustrations',false,2097152,array['image/png','image/jpeg','image/webp']);
create policy "Approved world artwork only" on storage.objects for select to anon, authenticated using (
 bucket_id='world-illustrations' and exists (
  select 1 from public.worlds where status='approved' and illustration_path=storage.objects.name
 )
);
