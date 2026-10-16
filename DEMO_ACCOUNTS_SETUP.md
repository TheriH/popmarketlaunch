# POP Market demo accounts — setup

This branch adds email/password authentication, per-user virtual wallets, persistent positions, transaction history and atomic buy/sell operations. The trading market uses fixed **sample prices**, not real securities. There is no real bank or withdrawal integration.

## Required manual steps (in this order)
1. At https://supabase.com/dashboard create a project. Keep the database password and service-role / secret API keys private.
2. In **SQL Editor**, paste and run `supabase/migrations/20261016_demo_accounts.sql` in full. This creates the tables, auth trigger and trade function. Do this BEFORE inviting users.
3. In **Authentication > Providers > Email**, enable Email authentication and preferably email confirmations. Configure an SMTP provider for production email delivery; built-in test email has limitations.
4. In **Authentication > URL Configuration**, set Site URL to `https://www.getpopmarket.com`, and allow redirect URLs for your production domain and any specific Vercel previews you test. Do not use permissive production redirects.
5. In **Project Settings > API** or **Connect**, copy your project URL and the **publishable** API key.
6. In Vercel project **Settings > Environment Variables**, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for Preview and Production. Redeploy after setting these.
7. Review and merge the PR, or first test its preview deployment if you set Preview variables. Do not merge until the SQL is installed and the account flow works.
8. Test: create two separate email accounts, confirm both, trade with A, sign out, log in as B. B must begin with Ᵽ125,000 and have no A positions. Sign back in as A and confirm the portfolio persists. Test rejected overspending and overselling.
9. Run `npm install`, `npm run lint`, and `npm run build` locally or inspect the Vercel preview build. The Supabase package was added to package.json. Commit a generated package-lock.json if your workflow requires deterministic installs.

## Security notes
- Never add the service_role or secret key to Vercel's VITE_* variables. Those variables are shipped to browsers.
- Tables have row-level security. Only users can read their own wallets/positions/history. The browser cannot edit wallet balances or holdings directly.
- Trades use a PostgreSQL security-definer RPC to lock the wallet, check limits and update balance, holdings and transaction in a single database transaction. All demo market prices are seeded in `market_figures`.
- The example market prices are fixed until updated by a trusted database administrator. The existing breaking-news simulation is browser-local; it does NOT change server-side trade prices.
- Sign-up provides Ᵽ125,000 in virtual currency exactly once, via a database trigger.
- Passwords are managed by Supabase Auth, not stored in POP Market tables.
- The chat feed and new public figure registration remain browser-local demos, not persistent shared data.
- Demo portfolio P&L currently reflects front-end sample prices; reconciled real-time prices and server-controlled market state are separate future work.
- Existing users in Supabase created *before* the SQL migration will not automatically receive a wallet; this is designed for a new Supabase project.

## Deployment
Your Vercel website is a Vite app. No dedicated Node server is required for login and trades. Supabase handles Auth and PostgreSQL. Changing these files on a feature branch does not change your live website before merge.

## Not yet implemented
No real-money transactions, banking, admin back office, shared live chat, server-driven breaking-news pricing or protected API for dynamic stock market listings. Demo accounts are phase one only.
