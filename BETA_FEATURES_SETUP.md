# POP Market beta feature setup

This branch introduces the Discover hub with celebrity discovery filters, Supabase-backed watchlists, price alert preferences, portfolio snapshots and allocation, an opt-in public leaderboard, an onboarding walkthrough and trading/profile shortcuts.

## Required manual setup
1. In your Supabase project's SQL Editor, run `supabase/migrations/20261016_beta_features.sql` once (after the original demo accounts migration).
2. Verify tables `watchlists`, `market_alerts`, `portfolio_snapshots` and `trader_challenges`, and both RPC functions exist.
3. Preview the PR deployment and log in as a test user. Click **Discover** in the desktop or hamburger menu.
4. Test starring a celebrity, refreshing, and seeing the same saved list. Create/remove a price alert and verify it persists.
5. Test two users with private and public profiles, then inspect the leaderboard. Private profiles must not be shown.
6. Confirm the portfolio view shows balances, holdings, category allocations and saved daily snapshots.

## Known limitations and follow-on work
- Price alerts are **stored preferences with in-app threshold indications** only. They do not email or push notifications. A scheduled background processor and an opt-in notification channel are needed for automatic alerts.
- Portfolio snapshots are captured when accounts load, not through an independent daily scheduler. Daily prices are simulated/static until a shared price-update mechanism is added.
- Leaderboard returns use virtual balances and server prices; this is a beta comparison, not a audited performance metric. Only users with profile privacy set to `public` appear.
- Weekly challenges currently have a 30-day beta description and no real prizes, tracking, rewards or independent competition engine.
- Existing detailed celebrity profiles provide valuations, career events, charts and news, but should receive further editorial design review. Sample news and simulated prices must remain clearly labeled.
- First-run walkthrough completion is stored in that browser's local storage.
- The app should not be merged until the migration is applied and end-to-end user testing is completed.
- Password-reset redirect testing is a separate outstanding issue.
