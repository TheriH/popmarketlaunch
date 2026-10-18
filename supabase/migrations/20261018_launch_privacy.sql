-- Launch stabilization: new accounts are private until the trader explicitly opts in.
-- This intentionally does not change the privacy choices of existing accounts.
alter table public.profiles alter column privacy set default 'private';
create or replace function public.create_demo_account() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles(id,nickname,privacy)
  values(new.id,left(coalesce(nullif(trim(new.raw_user_meta_data->>'nickname'),''),'Trader-'||left(new.id::text,8)),40),'private');
  insert into public.wallets(user_id,balance) values(new.id,125000);
  return new;
end; $$;
-- Previously published anonymous listings remain opt-in only if those users themselves
-- selected Public; review existing defaults with affected users before changing them.
