-- POP Market beta community features. Run once in Supabase SQL Editor before testing.
create table if not exists public.watchlists (
 user_id uuid not null references auth.users(id) on delete cascade,
 figure_id text not null references public.market_figures(id),
 created_at timestamptz not null default now(),
 primary key(user_id,figure_id)
);
create table if not exists public.market_alerts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 figure_id text not null references public.market_figures(id),
 target_price numeric(18,2) not null check (target_price>0),
 direction text not null check (direction in ('above','below')),
 created_at timestamptz not null default now(),
 unique(user_id,figure_id,direction,target_price)
);
create table if not exists public.portfolio_snapshots (
 user_id uuid not null references auth.users(id) on delete cascade,
 recorded_on date not null default current_date,
 total_value numeric(18,2) not null,
 primary key(user_id,recorded_on)
);
create table if not exists public.trader_challenges (
 id text primary key,
 title text not null,
 description text not null,
 ends_on date not null
);
insert into public.trader_challenges(id,title,description,ends_on)
values ('beta-week','POP Market Beta Challenge','Build a simulated celebrity portfolio and compare unrealized performance.',current_date+30)
on conflict (id) do nothing;
alter table public.watchlists enable row level security;
alter table public.market_alerts enable row level security;
alter table public.portfolio_snapshots enable row level security;
alter table public.trader_challenges enable row level security;
create policy "watchlist own access" on public.watchlists for all to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy "alerts own access" on public.market_alerts for all to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy "snapshots own read" on public.portfolio_snapshots for select to authenticated using (user_id=(select auth.uid()));
create policy "challenges visible" on public.trader_challenges for select to authenticated using (true);
-- Server calculated snapshot and leaderboard. No client ability to post invented returns.
create or replace function public.capture_portfolio_snapshot()
returns void language plpgsql security definer set search_path='' as $$
declare v_user uuid := auth.uid(); v_total numeric(18,2);
begin
 if v_user is null then raise exception 'Authentication required'; end if;
 select w.balance + coalesce(sum(p.shares * m.price),0)
 into v_total from public.wallets w
 left join public.positions p on p.user_id=w.user_id
 left join public.market_figures m on m.id=p.figure_id
 where w.user_id=v_user group by w.balance;
 if v_total is null then raise exception 'Wallet missing'; end if;
 insert into public.portfolio_snapshots(user_id,total_value) values(v_user,v_total)
 on conflict(user_id,recorded_on) do update set total_value=excluded.total_value;
end; $$;
revoke all on function public.capture_portfolio_snapshot() from public,anon;
grant execute on function public.capture_portfolio_snapshot() to authenticated;
create or replace function public.beta_leaderboard()
returns table(nickname text,return_percent numeric,holdings_count bigint)
language sql security definer set search_path='' as $$
 select p.nickname::text,
 round(100*(w.balance + coalesce(sum(pos.shares*m.price),0)-125000)/125000,2),
 count(pos.figure_id)
 from public.profiles p
 join public.wallets w on w.user_id=p.id
 left join public.positions pos on pos.user_id=p.id
 left join public.market_figures m on m.id=pos.figure_id
 where p.privacy='public'
 group by p.id,p.nickname,w.balance
 order by 2 desc limit 50;
$$;
revoke all on function public.beta_leaderboard() from public,anon;
grant execute on function public.beta_leaderboard() to authenticated;
