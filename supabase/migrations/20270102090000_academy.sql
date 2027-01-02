-- YD Indian Music Academy: everything the website and the admin panel keep in Supabase.
-- Visitors can only read the public details and send a form. Only people in public.admins can do the rest.

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

-- ---------- Who is an admin ----------
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create function private.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;
revoke all on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;

-- ---------- Contact details and logo (one row) ----------
create table public.site_settings (
  id int primary key default 1 check (id = 1),
  whatsapp text not null default '9354439057' check (whatsapp ~ '^[6-9][0-9]{9}$'),
  whatsapp2 text not null default '9217141257' check (whatsapp2 ~ '^([6-9][0-9]{9})?$'),
  mobile text not null default '9354439057' check (mobile ~ '^[6-9][0-9]{9}$'),
  mobile2 text not null default '9217141257' check (mobile2 ~ '^([6-9][0-9]{9})?$'),
  landline text not null default '011-45535610' check (landline ~ '^([0-9][0-9 -]{6,18})?$'),
  email text not null default 'sursadhna9310@gmail.com' check (length(email) <= 120 and email ~ '^([^[:space:]@<>"]+@[^[:space:]@<>"]+\.[A-Za-z]{2,})?$'),
  logo text not null default '' check (logo ~ '^(logo/[A-Za-z0-9._-]{1,160})?$'),
  updated_at timestamptz not null default now()
);
insert into public.site_settings default values;

-- ---------- Photos and videos (files are in the "site" storage bucket; path is the place in it) ----------
create table public.media (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('photo', 'video')),
  path text not null unique check (path ~ '^media/[A-Za-z0-9._-]{1,160}$'),
  poster text not null default '' check (poster ~ '^(media/[A-Za-z0-9._-]{1,160})?$'),
  width int not null default 0 check (width between 0 and 20000),
  height int not null default 0 check (height between 0 and 20000),
  caption text not null default '' check (length(caption) <= 120),
  -- Lowest first. The default puts every new upload before the older ones.
  position bigint not null default (-(extract(epoch from clock_timestamp()) * 1000))::bigint,
  created_at timestamptz not null default now()
);

-- ---------- Events ----------
create table public.events (
  id uuid primary key default gen_random_uuid(),
  position int not null default 0,
  title text not null check (length(title) between 1 and 100),
  kind text not null default '' check (length(kind) <= 40),
  details text not null default '' check (length(details) <= 200),
  when_text text not null default '' check (length(when_text) <= 60)
);

-- ---------- Enquiries (CRM) ----------
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('trial', 'feedback')),
  status text not null default 'new' check (status in ('new', 'contacted', 'trial', 'enrolled', 'closed')),
  name text not null default '',
  contact text not null default '',
  email text not null default '',
  course text not null default '',
  category text not null default '',
  rating int not null default 0 check (rating between 0 and 5),
  message text not null default '',
  page text not null default '',
  notes text not null default '' check (length(notes) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index leads_created_at on public.leads (created_at desc);

create function private.touch() returns trigger
language plpgsql set search_path = ''
as $$ begin new.updated_at := now(); return new; end $$;
create trigger touch before update on public.leads for each row execute function private.touch();
create trigger touch before update on public.site_settings for each row execute function private.touch();

-- ---------- Access rules ----------
alter table public.admins enable row level security;
alter table public.site_settings enable row level security;
alter table public.media enable row level security;
alter table public.events enable row level security;
alter table public.leads enable row level security;

revoke all on public.admins, public.site_settings, public.media, public.events, public.leads from public, anon, authenticated;
grant select on public.site_settings, public.media, public.events to anon, authenticated;
grant select on public.admins to authenticated;
grant update (whatsapp, whatsapp2, mobile, mobile2, landline, email, logo) on public.site_settings to authenticated;
grant insert, update, delete on public.media, public.events to authenticated;
grant select, delete on public.leads to authenticated;
grant update (status, notes) on public.leads to authenticated;

create policy "own row" on public.admins for select to authenticated using (user_id = (select auth.uid()));

create policy "everyone reads" on public.site_settings for select to anon, authenticated using (true);
create policy "everyone reads" on public.media for select to anon, authenticated using (true);
create policy "everyone reads" on public.events for select to anon, authenticated using (true);

create policy "admin changes" on public.site_settings for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin adds" on public.media for insert to authenticated with check ((select private.is_admin()));
create policy "admin changes" on public.media for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin deletes" on public.media for delete to authenticated using ((select private.is_admin()));
create policy "admin adds" on public.events for insert to authenticated with check ((select private.is_admin()));
create policy "admin changes" on public.events for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin deletes" on public.events for delete to authenticated using ((select private.is_admin()));
create policy "admin reads" on public.leads for select to authenticated using ((select private.is_admin()));
create policy "admin changes" on public.leads for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin deletes" on public.leads for delete to authenticated using ((select private.is_admin()));

-- ---------- What the website reads on every page, in one request ----------
create function public.site_data() returns json
language sql stable security invoker set search_path = ''
as $$
  select json_build_object(
    'settings', (select json_build_object('whatsapp', whatsapp, 'whatsapp2', whatsapp2, 'mobile', mobile, 'mobile2', mobile2,
                   'landline', landline, 'email', email, 'logo', logo) from public.site_settings where id = 1),
    'media', coalesce((select json_agg(json_build_object('id', id, 'kind', kind, 'path', path, 'poster', poster, 'width', width,
                   'height', height, 'caption', caption, 'position', position) order by position, created_at desc) from public.media), '[]'::json),
    'events', coalesce((select json_agg(json_build_object('id', id, 'title', title, 'kind', kind, 'details', details, 'when', when_text)
                   order by position) from public.events), '[]'::json)
  )
$$;
revoke all on function public.site_data() from public;
grant execute on function public.site_data() to anon, authenticated;

-- ---------- Saving the whole events list at once ----------
create function public.save_events(list jsonb) returns void
language plpgsql security invoker set search_path = ''
as $$
begin
  if not private.is_admin() then raise sqlstate 'PT403' using message = 'forbidden'; end if;
  if jsonb_typeof(list) is distinct from 'array' or jsonb_array_length(list) > 30 then
    raise sqlstate 'PT400' using message = 'bad-request';
  end if;
  delete from public.events where id is not null;
  insert into public.events (position, title, kind, details, when_text)
  select n, left(btrim(e ->> 'title'), 100), left(btrim(coalesce(e ->> 'kind', '')), 40),
         left(btrim(coalesce(e ->> 'details', '')), 200), left(btrim(coalesce(e ->> 'when', '')), 60)
  from jsonb_array_elements(list) with ordinality as t (e, n);
end $$;
revoke all on function public.save_events(jsonb) from public, anon;
grant execute on function public.save_events(jsonb) to authenticated;

-- ---------- The free trial and feedback forms ----------
-- Counts recent messages per visitor, so one device can't flood the list (8 in 10 minutes).
create table private.form_hits (
  visitor text primary key,
  n int not null,
  until timestamptz not null
);

create function public.submit_lead(lead jsonb) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  headers json := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::json;
  raw_ip text := coalesce(headers ->> 'cf-connecting-ip', btrim(split_part(coalesce(headers ->> 'x-forwarded-for', ''), ',', 1)));
  ip inet;
  visitor_key text;
  hits int;
  r public.leads;
begin
  if jsonb_typeof(lead) is distinct from 'object' or length(lead::text) > 16000 then
    raise sqlstate 'PT400' using message = 'bad-request';
  end if;

  begin
    ip := raw_ip::inet;
    -- One home or phone connection owns a whole /64 of IPv6 addresses.
    if family(ip) = 6 then ip := network(set_masklen(ip, 64)); end if;
  exception when others then ip := null;
  end;
  -- Only a fingerprint is kept, never the address itself.
  visitor_key := encode(sha256(convert_to('yd-form|' || coalesce(ip::text, 'unknown'), 'UTF8')), 'hex');
  delete from private.form_hits where until < now();
  insert into private.form_hits as h (visitor, n, until) values (visitor_key, 1, now() + interval '10 minutes')
    on conflict (visitor) do update set n = h.n + 1 returning h.n into hits;
  if hits > 8 then raise sqlstate 'PT429' using message = 'too-many'; end if;

  r.type := lead ->> 'type';
  r.name := left(btrim(coalesce(lead ->> 'name', '')), 100);
  r.contact := left(btrim(coalesce(lead ->> 'contact', '')), 255);
  r.email := left(btrim(coalesce(lead ->> 'email', '')), 255);
  r.course := left(btrim(coalesce(lead ->> 'course', '')), 120);
  r.category := left(btrim(coalesce(lead ->> 'category', '')), 120);
  r.message := left(btrim(coalesce(lead ->> 'message', '')), 2000);
  r.page := left(btrim(coalesce(lead ->> 'page', '')), 300);
  r.rating := 0;
  if r.email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then r.email := ''; end if;

  if r.type = 'trial' then
    if r.name = '' or length(r.contact) < 5 or r.course = '' then raise sqlstate 'PT400' using message = 'missing'; end if;
  elsif r.type = 'feedback' then
    if coalesce(lead ->> 'rating', '') !~ '^[1-5]$' or r.message = '' then raise sqlstate 'PT400' using message = 'missing'; end if;
    r.rating := (lead ->> 'rating')::int;
  else
    raise sqlstate 'PT400' using message = 'bad-request';
  end if;

  insert into public.leads (type, name, contact, email, course, category, rating, message, page)
  values (r.type, r.name, r.contact, r.email, r.course, r.category, r.rating, r.message, r.page);
end $$;
revoke all on function public.submit_lead(jsonb) from public;
grant execute on function public.submit_lead(jsonb) to anon, authenticated;

-- ---------- Uploaded files: anyone can view them, only admins can add or delete ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site', 'site', true, 52428800,
        array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/quicktime', 'video/webm']);

create policy "site: admin reads" on storage.objects for select to authenticated
  using (bucket_id = 'site' and (select private.is_admin()));
create policy "site: admin adds" on storage.objects for insert to authenticated
  with check (bucket_id = 'site' and (select private.is_admin()));
create policy "site: admin deletes" on storage.objects for delete to authenticated
  using (bucket_id = 'site' and (select private.is_admin()));
