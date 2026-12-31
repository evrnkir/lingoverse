# Meydan kurulumu (bir kez)
1. supabase.com üzerinde ücretsiz bir proje aç.
2. Authentication ayarlarında **Allow anonymous sign-ins** seçeneğini aç.
3. SQL Editor’da aşağıdaki kodu çalıştır.
4. Project URL ve **publishable** anahtarı `meydan-config.js` içine yaz, dosyayı GitHub’a yükle. Secret key asla yazma.

Yazıları Table Editor’dan silebilirsin. 3 kişinin bildirdiği yazı gizlenir. Siteye bir gizlilik metni eklemen gerekir.

```sql
create table public.posts(
 id bigint generated always as identity primary key,
 user_id uuid not null default auth.uid(),
 nick text not null check (char_length(trim(nick)) between 2 and 20),
 topic text not null check (topic in ('Genel','İstanbul','Yemek','Müzik','İngilizce')),
 body text not null check (char_length(trim(body)) between 1 and 280 and body !~* '(https?://|www\.)'),
 hidden boolean not null default false,
 created_at timestamptz not null default now());
create table public.reports(
 post_id bigint references public.posts on delete cascade,
 user_id uuid default auth.uid(),
 primary key(post_id,user_id));
alter table public.posts enable row level security;
alter table public.reports enable row level security;
revoke all on public.posts, public.reports from anon, authenticated;
grant select on public.posts to anon, authenticated;
grant insert(nick,topic,body), delete on public.posts to authenticated;
grant insert(post_id) on public.reports to authenticated;
create policy oku on public.posts for select using (not hidden or user_id=auth.uid());
create policy yaz on public.posts for insert to authenticated with check (user_id=auth.uid());
create policy sil on public.posts for delete to authenticated using (user_id=auth.uid());
create policy bildir on public.reports for insert to authenticated with check (user_id=auth.uid());
create function public.meydan_hiz() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if exists(select 1 from public.posts where user_id=new.user_id and created_at>now()-interval '30 seconds')
 then raise exception 'Yeni yazı için 30 saniye bekle.'; end if;
 return new;
end $$;
create trigger hiz before insert on public.posts for each row execute function public.meydan_hiz();
create function public.meydan_gizle() returns trigger language plpgsql security definer set search_path='' as $$
begin
 update public.posts set hidden=true where id=new.post_id and (select count(*) from public.reports where post_id=new.post_id)>=3;
 return new;
end $$;
create trigger gizle after insert on public.reports for each row execute function public.meydan_gizle();
```
