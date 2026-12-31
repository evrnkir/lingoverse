-- Lingoverse v0.14.1. Supabase SQL Editor'da proje sahibi olarak bir kez çalıştır.
-- Uygulama tablolarına doğrudan erişim yok. Üç RPC dışında istemci yetkisi verilmez.
begin;
create schema if not exists lingoverse_meydan;
-- Veri tabloları ve işlevleri ayrı şemalarda kalır. Data API yalnızca public'i kullanır.
create schema if not exists lingoverse_rpc;
revoke all on schema lingoverse_rpc from public, anon, authenticated;
grant usage on schema lingoverse_rpc to anon, authenticated;
revoke all on schema lingoverse_meydan from public, anon, authenticated;

create table if not exists lingoverse_meydan.posts (
 id bigint generated always as identity primary key,
 author uuid not null,
 nick text not null check (char_length(nick) between 2 and 20),
 topic text not null check (topic in ('Genel','İstanbul','Yemek','Müzik','İngilizce')),
 body text not null check (char_length(body) between 1 and 280),
 parent_id bigint references lingoverse_meydan.posts(id) on delete cascade,
 reading smallint check (reading between 1 and 9),
 created_at timestamptz not null default now(),
 hidden boolean not null default false,
 check (parent_id is null or reading is null)
);
create table if not exists lingoverse_meydan.reports (
 post_id bigint references lingoverse_meydan.posts(id) on delete cascade,
 author uuid not null,
 created_at timestamptz not null default now(),
 primary key (post_id,author)
);
create table if not exists lingoverse_meydan.likes (
 post_id bigint references lingoverse_meydan.posts(id) on delete cascade,
 author uuid not null,
 primary key (post_id,author)
);
create table if not exists lingoverse_meydan.rate_limit (
 author uuid primary key, posted_at timestamptz not null
);
-- Gizlenen yanıtların silinmesinde de üst yazı üzerinden arama yapılır.
create index if not exists parent_idx on lingoverse_meydan.posts(parent_id);
create index if not exists feed_idx on lingoverse_meydan.posts(parent_id,reading,id desc) where not hidden;
create index if not exists reading_idx on lingoverse_meydan.posts(reading,id desc) where not hidden and reading is not null;
alter table lingoverse_meydan.posts enable row level security;
alter table lingoverse_meydan.reports enable row level security;
alter table lingoverse_meydan.likes enable row level security;
alter table lingoverse_meydan.rate_limit enable row level security;
revoke all on all tables in schema lingoverse_meydan from public, anon, authenticated;
revoke all on all sequences in schema lingoverse_meydan from public, anon, authenticated;

-- Ziyaretçiler tablolara doğrudan yazamaz veya tablolardan satır okuyamaz.
-- İzinler sonradan değişse bile yazı, beğeni ve bildirimler tanımlı işlevlerden geçer.
drop policy if exists deny_direct_client on lingoverse_meydan.posts;
create policy deny_direct_client on lingoverse_meydan.posts
 as restrictive for all to anon,authenticated using (false) with check (false);
drop policy if exists deny_direct_client on lingoverse_meydan.likes;
create policy deny_direct_client on lingoverse_meydan.likes
 as restrictive for all to anon,authenticated using (false) with check (false);
drop policy if exists deny_direct_client on lingoverse_meydan.reports;
create policy deny_direct_client on lingoverse_meydan.reports
 as restrictive for all to anon,authenticated using (false) with check (false);
drop policy if exists deny_direct_client on lingoverse_meydan.rate_limit;
create policy deny_direct_client on lingoverse_meydan.rate_limit
 as restrictive for all to anon,authenticated using (false) with check (false);

-- 0 ana akış, -1…-9 okuma sohbeti, pozitif sayı bir ana yazının yanıtları.
create or replace function lingoverse_rpc.meydan_liste(p_thread bigint, p_topic text, p_before bigint)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare
 me uuid := auth.uid();
 output jsonb;
begin
 if p_thread is null or p_thread < -9 then raise exception 'meydan_yok'; end if;
 if p_topic is null or p_topic not in ('','Genel','İstanbul','Yemek','Müzik','İngilizce') then raise exception 'meydan_metin'; end if;
 if p_thread>0 and not exists (
  select 1 from lingoverse_meydan.posts p
  where p.id=p_thread and p.parent_id is null and p.reading is null and not p.hidden
  and not exists(select from lingoverse_meydan.reports r where r.post_id=p.id and r.author=me)
 ) then raise exception 'meydan_yok'; end if;

 with recent as (
  select p.* from lingoverse_meydan.posts p
  where not p.hidden and (p_before is null or p.id<p_before)
  and not exists(select from lingoverse_meydan.reports r where r.post_id=p.id and r.author=me)
  and ((p_thread=0 and p.parent_id is null and p.reading is null and (p_topic='' or p.topic=p_topic))
       or (p_thread>0 and p.parent_id=p_thread)
       or (p_thread<0 and p.reading=-p_thread))
  order by p.id desc limit 21
 ), page as (
  select p.id,p.nick,p.body,p.topic,p.created_at,coalesce(p.author=me,false) as mine,
   (select count(*) from lingoverse_meydan.likes l where l.post_id=p.id) as likes,
   exists(select from lingoverse_meydan.likes l where l.post_id=p.id and l.author=me) as liked,
   (select count(*) from lingoverse_meydan.posts c where c.parent_id=p.id and not c.hidden
      and not exists(select from lingoverse_meydan.reports r where r.post_id=c.id and r.author=me)) as replies
  from recent p order by p.id desc limit 20
 ), totals as (
  select p.reading,count(*) as n from lingoverse_meydan.posts p
  where p_thread=0 and p.reading is not null and not p.hidden
  and not exists(select from lingoverse_meydan.reports r where r.post_id=p.id and r.author=me)
  group by p.reading
 )
 select jsonb_build_object(
  'posts',coalesce((select jsonb_agg(to_jsonb(q) order by q.id desc) from page q),'[]'::jsonb),
  'more',(select count(*)>20 from recent),
  'counts',coalesce((select jsonb_object_agg(t.reading,t.n) from totals t),'{}'::jsonb)
 ) into output;
 return output;
end $$;

create or replace function lingoverse_rpc.meydan_yaz(p_thread bigint,p_nick text,p_topic text,p_body text)
returns bigint language plpgsql security definer set search_path='' as $$
declare
 me uuid := auth.uid();
 new_id bigint;
 target_topic text;
begin
 if me is null then raise exception 'meydan_yetki'; end if;
 p_nick:=btrim(coalesce(p_nick,''));
 p_body:=btrim(coalesce(p_body,''),E' \n\r\t');
 if char_length(p_nick) not between 2 and 20 or
    p_nick !~ '^[[:alnum:]çğıöşüÇĞİÖŞÜ][[:alnum:]çğıöşüÇĞİÖŞÜ_ -]+$' or
    p_nick ~ '([0-9][ _-]*){7}' or lower(p_nick) in ('admin','lingoverse','moderator','moderatör','yönetici') or
    char_length(p_body) not between 1 and 280 or p_body !~ '[^[:space:]]' or
    p_body ~* '(https?:|www\.|[^[:space:]]+@[^[:space:]]+\.|([0-9][[:space:]().+-]*){10})' or
    p_body ~ U&'[\202A-\202E\2066-\2069]' then
  raise exception 'meydan_metin';
 end if;
 if p_thread is null or p_thread < -9 then raise exception 'meydan_yok'; end if;
 if p_thread>0 then
  select p.topic into target_topic from lingoverse_meydan.posts p
   where p.id=p_thread and not p.hidden and p.parent_id is null and p.reading is null
   and not exists(select from lingoverse_meydan.reports r where r.post_id=p.id and r.author=me)
   for share;
  if not found then raise exception 'meydan_yok'; end if;
 elsif p_thread<0 then
  target_topic:=(array['Genel','İstanbul','İngilizce','Yemek','Yemek','İngilizce','İstanbul','Müzik','Müzik'])[-p_thread];
 else
  target_topic:=p_topic;
 end if;
 if target_topic is null or target_topic not in ('Genel','İstanbul','Yemek','Müzik','İngilizce') then
  raise exception 'meydan_metin';
 end if;
 -- İki eşzamanlı isteğin de gönderilememesi için zaman damgasını atomik güncelle.
 insert into lingoverse_meydan.rate_limit as rl(author,posted_at) values (me,now())
 on conflict(author) do update set posted_at=excluded.posted_at
 where rl.posted_at<=now()-interval '30 seconds';
 if not found then raise exception 'meydan_hiz'; end if;
 insert into lingoverse_meydan.posts(author,nick,topic,body,parent_id,reading)
 values(me,p_nick,target_topic,p_body,case when p_thread>0 then p_thread end,case when p_thread<0 then -p_thread end)
 returning id into new_id;
 return new_id;
end $$;

create or replace function lingoverse_rpc.meydan_islem(p_id bigint,p_action text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 me uuid := auth.uid();
 owner_id uuid;
begin
 if me is null then raise exception 'meydan_yetki'; end if;
 if p_action='delete' then
  delete from lingoverse_meydan.posts where id=p_id and author=me;
  if not found then raise exception 'meydan_yetki'; end if;
  return '{"ok":true}'::jsonb;
 end if;
 select p.author into owner_id from lingoverse_meydan.posts p
 where p.id=p_id and not p.hidden
 and not exists(select from lingoverse_meydan.posts parent
  where parent.id=p.parent_id and (parent.hidden or exists(
   select from lingoverse_meydan.reports r where r.post_id=parent.id and r.author=me)))
 and (p_action='report' or not exists(
  select from lingoverse_meydan.reports r where r.post_id=p.id and r.author=me))
 for update;
 if not found then raise exception 'meydan_yok'; end if;
 if p_action='report' then
  if owner_id=me then raise exception 'meydan_yetki'; end if;
  insert into lingoverse_meydan.reports(post_id,author) values(p_id,me) on conflict do nothing;
  if (select count(*) from lingoverse_meydan.reports where post_id=p_id)>=3 then
   update lingoverse_meydan.posts set hidden=true where id=p_id;
  end if;
  return '{"ok":true}'::jsonb;
 elsif p_action='like' then
  insert into lingoverse_meydan.likes(post_id,author) values(p_id,me) on conflict do nothing;
 elsif p_action='unlike' then
  delete from lingoverse_meydan.likes where post_id=p_id and author=me;
 else
  raise exception 'meydan_yetki';
 end if;
 return jsonb_build_object('likes',(select count(*) from lingoverse_meydan.likes where post_id=p_id));
end $$;

revoke all on function lingoverse_rpc.meydan_liste(bigint,text,bigint) from public,anon,authenticated;
revoke all on function lingoverse_rpc.meydan_yaz(bigint,text,text,text) from public,anon,authenticated;
revoke all on function lingoverse_rpc.meydan_islem(bigint,text) from public,anon,authenticated;
grant execute on function lingoverse_rpc.meydan_liste(bigint,text,bigint) to anon,authenticated;
grant execute on function lingoverse_rpc.meydan_yaz(bigint,text,text,text) to authenticated;
grant execute on function lingoverse_rpc.meydan_islem(bigint,text) to authenticated;
-- Bu üç giriş noktası çağıranın yetkileriyle çalışır. Kullanıcı kimliği parametre olarak alınmaz.
create or replace function public.meydan_liste(p_thread bigint,p_topic text,p_before bigint)
returns jsonb language sql stable security invoker set search_path='' as $$
 select lingoverse_rpc.meydan_liste(p_thread,p_topic,p_before)
$$;
create or replace function public.meydan_yaz(p_thread bigint,p_nick text,p_topic text,p_body text)
returns bigint language sql security invoker set search_path='' as $$
 select lingoverse_rpc.meydan_yaz(p_thread,p_nick,p_topic,p_body)
$$;
create or replace function public.meydan_islem(p_id bigint,p_action text)
returns jsonb language sql security invoker set search_path='' as $$
 select lingoverse_rpc.meydan_islem(p_id,p_action)
$$;

revoke all on function public.meydan_liste(bigint,text,bigint) from public,anon,authenticated;
revoke all on function public.meydan_yaz(bigint,text,text,text) from public,anon,authenticated;
revoke all on function public.meydan_islem(bigint,text) from public,anon,authenticated;
grant execute on function public.meydan_liste(bigint,text,bigint) to anon,authenticated;
grant execute on function public.meydan_yaz(bigint,text,text,text) to authenticated;
grant execute on function public.meydan_islem(bigint,text) to authenticated;
notify pgrst, 'reload schema';
commit;
