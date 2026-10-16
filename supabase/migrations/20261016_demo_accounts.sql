-- POP Market: simulated balances and trading. Apply in Supabase SQL Editor.
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 nickname text not null check (length(trim(nickname)) between 1 and 40),
 privacy text not null default 'public' check (privacy in ('public','private')),
 trade_alerts boolean not null default true
);
create table if not exists public.wallets (
 user_id uuid primary key references auth.users(id) on delete cascade,
 balance numeric(18,2) not null default 125000 check (balance >= 0)
);
create table if not exists public.market_figures (
 id text primary key, ticker text not null, price numeric(18,2) not null check (price > 0)
);
insert into public.market_figures(id,ticker,price) values
('taylor-swift','TSWFT',842.5),
('beyonce','BEYON',875.0),
('cristiano-ronaldo','CR7',790.0),
('zendaya','ZNDA',460.0),
('christopher-nolan','NOLAN',680.0),
('rihanna','RIHAN',760.0),
('elon-musk','MUSK',915.2),
('kylian-mbappe','MBAP',620.0),
('leonardo-dicaprio','DICAP',512.4),
('lebron-james','KINGJ',710.0),
('lionel-messi','MESSI',810.0),
('margot-robbie','MRBIE',535.0),
('timothee-chalamet','CHALA',485.0),
('drake','DRAKE',690.0),
('serena-williams','SERNA',580.0),
('sam-altman','ALTM',720.0),
('lady-gaga','GAGA',590.0),
('dwayne-johnson','ROCK',630.0),
('dua-lipa','DLIPA',510.0),
('mrbeast','BEAST',740.0)
on conflict(id) do update set ticker=excluded.ticker,price=excluded.price;
create table if not exists public.positions (
 user_id uuid not null references auth.users(id) on delete cascade,
 figure_id text not null references public.market_figures(id),
 shares integer not null check (shares > 0),
 average_buy_price numeric(18,2) not null check (average_buy_price > 0),
 primary key(user_id,figure_id)
);
create table if not exists public.demo_transactions (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 side text not null check (side in ('BUY','SELL')),
 figure_id text not null references public.market_figures(id),
 shares integer not null check (shares > 0),
 price numeric(18,2) not null,
 total_amount numeric(18,2) not null,
 created_at timestamptz not null default now()
);
create or replace function public.create_demo_account() returns trigger language plpgsql security definer set search_path = '' as $$
begin
 insert into public.profiles(id,nickname) values(new.id,left(coalesce(nullif(trim(new.raw_user_meta_data->>'nickname'),''),'Trader-'||left(new.id::text,8)),40));
 insert into public.wallets(user_id,balance) values(new.id,125000);
 return new;
end; $$;
drop trigger if exists on_auth_user_created_demo on auth.users;
create trigger on_auth_user_created_demo after insert on auth.users for each row execute function public.create_demo_account();
alter table public.profiles enable row level security;
alter table public.wallets enable row level security;
alter table public.positions enable row level security;
alter table public.demo_transactions enable row level security;
alter table public.market_figures enable row level security;
create policy "read own profile" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "edit own profile" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "read own wallet" on public.wallets for select to authenticated using (user_id = (select auth.uid()));
create policy "read own positions" on public.positions for select to authenticated using (user_id = (select auth.uid()));
create policy "read own transactions" on public.demo_transactions for select to authenticated using (user_id = (select auth.uid()));
create policy "read demo prices" on public.market_figures for select to authenticated using (true);
-- Writes to wallet/holdings/trades are restricted to this function, not browser queries.
create or replace function public.execute_demo_trade(p_figure_id text,p_side text,p_shares integer)
returns void language plpgsql security definer set search_path = '' as $$
declare v_user uuid := auth.uid(); v_price numeric(18,2); v_cost numeric(18,2); v_balance numeric(18,2); v_owned integer; v_avg numeric(18,2);
begin
 if v_user is null then raise exception 'Authentication required'; end if;
 if p_shares is null or p_shares <= 0 or p_shares > 100000 then raise exception 'Invalid share quantity'; end if;
 if p_side not in ('BUY','SELL') then raise exception 'Invalid trade direction'; end if;
 select price into v_price from public.market_figures where id=p_figure_id;
 if v_price is null then raise exception 'Unknown figure'; end if;
 v_cost := v_price * p_shares;
 select balance into v_balance from public.wallets where user_id=v_user for update;
 if not found then raise exception 'Demo wallet missing'; end if;
 select shares,average_buy_price into v_owned,v_avg from public.positions where user_id=v_user and figure_id=p_figure_id for update;
 if p_side='BUY' then
   if v_balance < v_cost then raise exception 'Insufficient virtual funds'; end if;
   update public.wallets set balance=balance-v_cost where user_id=v_user;
   insert into public.positions(user_id,figure_id,shares,average_buy_price)
   values(v_user,p_figure_id,p_shares,v_price)
   on conflict(user_id,figure_id) do update set
     average_buy_price = round((public.positions.average_buy_price*public.positions.shares + v_cost) / (public.positions.shares+p_shares),2),
     shares=public.positions.shares+p_shares;
 else
   if coalesce(v_owned,0) < p_shares then raise exception 'Not enough shares to sell'; end if;
   update public.wallets set balance=balance+v_cost where user_id=v_user;
   if v_owned=p_shares then delete from public.positions where user_id=v_user and figure_id=p_figure_id;
   else update public.positions set shares=shares-p_shares where user_id=v_user and figure_id=p_figure_id; end if;
 end if;
 insert into public.demo_transactions(user_id,side,figure_id,shares,price,total_amount)
 values(v_user,p_side,p_figure_id,p_shares,v_price,v_cost);
end; $$;
revoke all on function public.execute_demo_trade(text,text,integer) from public,anon;
grant execute on function public.execute_demo_trade(text,text,integer) to authenticated;
-- RLS is deliberately restrictive: no INSERT/UPDATE policies for wallets, positions or transactions.
-- This is a demo-only market with fixed sample prices. Add administrative pricing controls before live simulation.
