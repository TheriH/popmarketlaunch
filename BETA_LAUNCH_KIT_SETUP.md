# POP Market Beta Launch Kit operator checklist

## Included in PR
- Post-sign-in first-use acknowledgement for simulation limitations (stored in browser localStorage)
- Footer-accessible draft Privacy Notice and Beta Terms
- Footer-accessible Report Bug form opening user's mail app with prefilled details; no server-side feedback collection or promise of delivery
- Optional Sentry browser error reporting: SDK loads when configured. Crash fallback offers support email.

## REQUIRED before broader invitations
1. **Review legal text** with qualified counsel for your jurisdiction, actual business entity name, consumer rights, data retention and deletion obligations. These are drafts, not verified legal policies; current email contact is moitherihanese19@gmail.com.
2. **Configure monitoring:** Create a Sentry browser React project, copy its public DSN, add VITE_SENTRY_DSN to the Vercel Production and Preview environments. Redeploy, and test that a deliberate controlled error in a non-production preview is captured. Do not add secret API keys or service-role keys as VITE_ variables. Determine applicable privacy and consent requirements before enabling telemetry; data minimization is enabled but not guaranteed for arbitrary error context.
3. **Set support process:** Ensure the contact mailbox is monitored. Reports require the user to complete sending in their email application; email-less devices may need a different support channel. Never ask for passwords.
4. **Verify** on iPhone, Android, desktop: popup navigation, terms/privacy links, feedback report, email app, and no obstruction to trade flows.
5. **Review privacy practices** in actual production analytics, Supabase, Vercel and any connected services, and update the notice to reflect those vendors and retention settings.
6. **Publish only after** user approves wording and Sentry settings are tested. The beta notice is only acknowledgement, not consent to specific tracking.

## Still outside scope
- Trading Floor shared community + moderation
- Push/email alert delivery
- Shared market price history, news data accuracy and celebrity image licensing review
- Account self-service deletion & verified deletion workflow
- Automated end-to-end tests and production incident response
