-- ============================================================
-- إصلاح صلاحيات Business Gate (آمن، ويمكن تشغيله أكثر من مرة)
-- Supabase → SQL Editor → New query → الصق → Run
-- ============================================================
grant usage on schema public to anon, authenticated;

grant select, insert on public.requests to authenticated;
grant update (status, updated_at) on public.requests to authenticated;

grant select, insert on public.messages to authenticated;

grant select on public.profiles to authenticated;
grant update (full_name, phone, company) on public.profiles to authenticated;

grant insert on public.leads to anon, authenticated;
grant select on public.leads to authenticated;
grant update (status) on public.leads to authenticated;

grant usage, select on all sequences in schema public to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.cancel_request(bigint) to authenticated;

notify pgrst, 'reload schema';

-- النتيجة: جدول بالصلاحيات الحالية (صوّره وأرسله إذا بقيت المشكلة)
select table_name as "الجدول", grantee as "الدور", string_agg(privilege_type, ', ' order by privilege_type) as "الصلاحيات"
from information_schema.role_table_grants
where table_schema = 'public' and grantee in ('anon', 'authenticated')
group by 1, 2 order by 1, 2;
