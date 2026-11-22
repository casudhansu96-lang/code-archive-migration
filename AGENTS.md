<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Public pages share the corporate site header, footer and semantic visual tokens; keep editorial content in its browser-safe module and style changes separate from SEO and enquiry logic.
- Public page metadata and sitemap use the owner's canonical origin; keep the static sitemap and explicit prerender inventory synchronized when routes change, and omit lastmod without authoritative page-specific dates.
- Keep unverified addresses, opening hours, testimonials and project claims out of published structured data; owner setup placeholders belong in the SEO launch guide.
- The site deploys to Vercel: vercel.json uses `npm install --legacy-peer-deps` because plain `npm install` crashes on npm's peer-set resolution bug, and vite.config.ts pins `nitro: { preset: "vercel" }` so the build emits Vercel's own output format (Lovable's build ignores that preset and keeps its Cloudflare target).
- Private dashboard routes live under `_authenticated`; report functions require a database-backed report_owner role, while profile edits remain user-scoped to prevent analytics disclosure to ordinary signups.
- Search Console reports use a durable daily snapshot; re-list verified properties before each refresh, require explicit selection for multiple matches, and never treat search clicks as organic visits.
- Private account and dashboard routes are noindex and excluded from the public sitemap and prerender inventory; shared shell styling must not change their access or reporting logic.
- Homepage image slides use the existing Embla-backed carousel with reduced-motion and pause controls; process disclosures use the existing Radix accordion to retain keyboard accessibility without extra dependencies.
