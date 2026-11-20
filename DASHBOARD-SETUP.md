# Search dashboard

Open `/dashboard` or use **Search dashboard** in the website footer. Sign in or create an account with the confirmed report-owner email. Email confirmation is required; Google and Lovable sign-in are also enabled. Ordinary accounts can edit their own display name but cannot view report data.

## Reporting
- Google Search Console is connected. Its property listing returned no entries at setup. Verify `https://www.sambhranta.com/` in Google Search Console, then select **Refresh reports** in the dashboard. Multiple matching verified properties require an explicit choice.
- The dashboard caches 90 complete reporting days, ending three days before refresh, and offers 7/28/90-day filters, service-page filtering, daily click trends, query reports and CSV export.
- Queries can be omitted by Google for privacy; query totals need not equal page totals. Position is impression-weighted average position, not a fixed rank. Clicks are not visits.
- Organic visits are unavailable: Google Analytics connection was declined. No GA4 tracking was activated. A future Analytics reporting connection and property selection are required for this metric.
- Daily refresh is scheduled at 03:00 UTC. It pauses without a selected verified property, and stops batches on provider errors instead of blindly retrying. UI reads saved reports only; refresh is an explicit owner action or scheduled callback.

## Deployment boundary
The public site remains hosted on Vercel. This change was not deployed to Vercel. New private functionality needs the managed server environment bindings; a Git redeploy alone is not proof those bindings are available. Do not copy privileged secrets into source or browser configuration. Managed scheduling currently targets the Lovable-hosted app, so delivery remains unverified until that app is published and a property is selected. External Vercel runtime bindings and callback delivery need a supported deployment arrangement before promising production refresh there.

## Verification
Ten tests passed. Browser checks confirmed `/dashboard` redirects signed-out visitors to `/auth`, signup includes a display name, the 390px layout has no horizontal overflow, and password recovery rejects ordinary visits without a recovery session. No browser errors were observed.

Signed-in report rendering, profile save/read-back, social provider round trips, recovery email completion, live Google reports and scheduled production delivery are unverified: temporary test-account approval was declined and no verified Search Console property was available. Sign in as the report owner to finish these checks.