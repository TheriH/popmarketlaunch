# POP Market launch stabilization — required operator checks

## Before merging
1. Preview Vercel build must report Ready. Confirm the Profile page saves nickname and privacy, with confirmation only after success.
2. In Supabase SQL Editor, run `supabase/migrations/20261018_launch_privacy.sql`. It changes the default for **new** accounts to private. Existing public profiles remain unchanged; contact existing testers about whether they want to appear in rankings.
3. In Supabase Authentication > URL Configuration: set Site URL to `https://www.getpopmarket.com` and allow redirects to `https://www.getpopmarket.com/**`, plus the exact Vercel preview URL used for testing. Add non-www domain as needed.
4. Confirm the password-recovery email template uses the Supabase confirmation URL / token link (not a hard-coded old site) and that Resend/SMTP deliverability is healthy. Request a reset on a test account, open the email in a private browser, set a new password, and log in with it. Until verified, this is a launch blocker.
5. With TWO test accounts, test private profiles are absent from beta_leaderboard, and verify user A cannot query B's watchlists, alerts, positions, wallet and transactions. Validate RLS from a real authenticated session, not SQL Editor privileged mode.
6. Buy one virtual share, refresh, verify the correct wallet balance, sell the share, refresh again. Test insufficient funds and trying to sell shares not owned.
7. Verify the Trading Floor post notice explains posts are local only; public community posting is not implemented. Confirm About email opens the device email app.
8. Check mobile layouts, images and trade modal on actual iOS/Android devices.

## Remaining product work (NOT solved by this branch)
- Cross-user persisted Trading Floor requires a moderated shared backend and abuse controls.
- The shared simulated pricing engine and timestamped price history need design; current market values are fixed and charts use sample history.
- Email/push price alerts require background scheduling, opt-in delivery preferences, unsubscribe and rate limits.
- Auth recovery still requires the external Supabase redirect and email-template verification above.
- Error monitoring, tests, and Terms/Privacy documentation need implementation before open beta.
- Pricing/celebrity imagery and news need a separate rights and accuracy review.
- Any real-money trading would require a separate regulatory and compliance project.

Never expose Supabase service role keys in Vite environment variables or front-end code.
