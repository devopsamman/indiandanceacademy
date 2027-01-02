-- Photos, videos and links can be shown in different parts of the website.
-- place: one of the ids in PLACES (assets/yd-supabase.js). Everything uploaded before stays where it was.
-- link:  a Facebook, Instagram or YouTube video, in exactly the forms readLink() makes, so nothing else can be embedded.
alter table public.media
  add column place text not null default 'home-showcase' check (place ~ '^[a-z]+(-[a-z]+)*$' and length(place) <= 40),
  add column link text check (link ~ '^https://(www\.facebook\.com/reel/[0-9]{5,25}|fb\.watch/[A-Za-z0-9_-]{5,40}|www\.instagram\.com/p/[A-Za-z0-9_-]{8,60}|www\.youtube\.com/watch\?v=[A-Za-z0-9_-]{11})$'),
  alter column path drop not null,
  drop constraint media_kind_check,
  add constraint media_kind_check check (kind in ('photo', 'video', 'link')),
  add constraint media_file_or_link check (case when kind = 'link' then link is not null and path is null else link is null and path is not null end);

create or replace function public.site_data() returns json
language sql stable security invoker set search_path = ''
as $$
  select json_build_object(
    'settings', (select json_build_object('whatsapp', whatsapp, 'whatsapp2', whatsapp2, 'mobile', mobile, 'mobile2', mobile2,
                   'landline', landline, 'email', email, 'logo', logo) from public.site_settings where id = 1),
    'media', coalesce((select json_agg(json_build_object('id', id, 'kind', kind, 'place', place, 'path', path, 'link', link, 'poster', poster,
                   'width', width, 'height', height, 'caption', caption, 'position', position) order by position, created_at desc) from public.media), '[]'::json),
    'events', coalesce((select json_agg(json_build_object('id', id, 'title', title, 'kind', kind, 'details', details, 'when', when_text)
                   order by position) from public.events), '[]'::json)
  )
$$;
