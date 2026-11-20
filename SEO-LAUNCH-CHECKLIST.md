# Sambhranta Dream Space — local search launch

## What changed
- Nine public pages, with real crawlable navigation in the header and footer. The original homepage appearance, fonts, palette and WhatsApp quote workflow remain.
- Five city-specific service pages plus About, Contact and design references. Each new page has over 250 words of relevant content.
- Unique titles under 60 characters and descriptions under 160 characters, one H1 per page, self-referencing HTTPS www canonical URLs, Open Graph and Twitter tags.
- A real 1200 × 630 JPEG sharing image (about 120 KB), cropped from the home interior reference shown on the website.
- HomeAndConstructionBusiness schema with the confirmed Bengaluru address, phone, email and Chennai/Bangalore service areas. Service and breadcrumb schemas on relevant pages; six visible FAQs on the homepage and each service page, with matching FAQ schema. FAQ markup does not guarantee Google rich results.
- Consistent business name, address and phone in the footer and Contact page. Locality sections for Chennai and Bangalore; availability should still be confirmed for individual sites.
- All existing crawler rules preserved and permissive; sitemap directive added. Static sitemap lists all nine URLs.
- Existing reference images converted to named local WebP files, explicit dimensions and lazy loading below the fold. The original hero is preloaded; fonts retain `display=swap`.
- Browser icon, Apple touch icon, 192/512px app icons and manifest.
- A branded 404 page; unknown URLs returned actual HTTP 404 in the preview.
- Vercel apex-to-www 301 rule preserving paths, plus basic response security headers. Existing Vercel installation and output settings preserved.
- Search Console verification placeholder in the shared document head, the correct equivalent of `index.html` in this framework. GA4 measurement-ID setup is prepared but disabled until a real ID is supplied.

## Final public URLs after Vercel deployment
1. https://www.sambhranta.com/
2. https://www.sambhranta.com/services/construction-chennai
3. https://www.sambhranta.com/services/interior-design-chennai
4. https://www.sambhranta.com/services/renovation-chennai
5. https://www.sambhranta.com/services/interior-design-bangalore
6. https://www.sambhranta.com/services/construction-bangalore
7. https://www.sambhranta.com/about
8. https://www.sambhranta.com/contact
9. https://www.sambhranta.com/projects

Crawler files: https://www.sambhranta.com/robots.txt and https://www.sambhranta.com/sitemap.xml.

## Rendering approach and checks
This project already uses TanStack Start server rendering, not a JavaScript-only SPA. All nine pages were fetched without running JavaScript: their full main text, H1, canonical and metadata are present in the returned HTML. Explicit build-time prerendering is configured for these nine pages only, with automatic discovery off; existing Vercel output settings are retained. Static artifact generation and Vercel production behavior must be confirmed on the next deployment; this session verified server-rendered HTML, not a new Vercel build.

Verified: six automated tests passed; all nine URLs returned 200 and their metadata length checks passed; sitemap returned 200 with nine entries; an unknown page returned 404; desktop and phone layouts fit their viewports; no browser errors occurred. The complete service-to-home-to-quote journey prepared the correct WhatsApp message with every submitted field. The check intercepted the outgoing window rather than sending a real message.

Existing live homepage HTTPS responded successfully. New pages and metadata are preview changes until you redeploy on Vercel. No Google indexing or ranking claim has been verified, and no Lighthouse 90+ score is claimed.

## What you must do
1. **Redeploy on Vercel.** Confirm the nine URLs open directly, and verify the build reports nine prerendered HTML pages and exits successfully. Check the production sitemap, page source, sharing image and 404 response.
2. **Apex domain:** ensure both `sambhranta.com` and `www.sambhranta.com` are attached to this Vercel project and DNS uses the records Vercel currently specifies. The code redirect cannot repair missing DNS. Check that `http://` goes to HTTPS and apex paths redirect to matching www paths.
3. **Search Console:** create/verify a domain or URL-prefix property, send the real verification code to replace `REPLACE_ME`, then redeploy. Submit `https://www.sambhranta.com/sitemap.xml`. Inspect important URLs and request indexing. Discovery and rankings are not guaranteed.
4. **Google Business Profile:** create or verify the legitimate business listing using the same business name, address, phone and website. Configure service areas and eligibility accurately; do not create a fictitious Chennai office. Supply your profile link and the verified Google Maps embed URL so the contact map can be activated without showing an unverified pin.
5. **Business facts:** provide actual opening hours, a genuine price range if applicable, and real social profile links. These are intentionally omitted from structured data until confirmed, not published as invented values.
6. **GA4:** send your `G-...` measurement ID and confirm tracking should be activated. The hook records initial and subsequent page views only after configuration. Review applicable consent/privacy requirements before activation; do not send private enquiry contents to analytics.
7. **Portfolio:** supply real project names, actual locations, scope, descriptions and permission-cleared photos. Current pictures remain clearly marked as references, not your completed work. Never label stock photographs as a real client project.
8. **Testimonials:** supply genuine customer wording and permission to publish names/locations. The public review section is held until approved material is supplied; fabricated testimonials and ratings are not published.
9. **Performance:** run mobile PageSpeed Insights or Lighthouse against the redeployed production URLs. Image compression and loading improvements are in place, but font delivery, hosting and device conditions influence the score.

## Draft replacement worksheets (not public claims)
### Project record
- Project name: [OWNER TO PROVIDE]
- Actual locality/city: [OWNER TO PROVIDE]
- Service and completed scope: [OWNER TO PROVIDE]
- Description, photos and publication permission: [OWNER TO PROVIDE]
- Significant page content change timestamp: [OWNER TO PROVIDE, if maintained]

### Testimonial record
- Exact approved customer quote: [OWNER TO PROVIDE]
- Customer name/display consent: [OWNER TO PROVIDE]
- Verified project/locality: [OWNER TO PROVIDE]

## Intentional exceptions
- **No invented sitemap lastmod:** omitted because no authoritative page-specific content timestamps were supplied. Build/generation dates would be misleading.
- No invented prices, opening hours, social URLs, project credentials or testimonials. Setup placeholders stay in this guide and owner configuration, not in search structured data.
- The map is held until a verified embed is supplied. GA4 remains inactive and Search Console unverified until IDs and external setup are complete.
- Rankings, indexing, Google Business Profile verification, Lighthouse 90+ and the live Vercel redirect are not established by preview testing.

## Maintenance for developers
Update `src/content/local-seo.ts` for owner facts and editorial content. Keep `public/sitemap.xml` and the explicit `tanstackStart.pages` inventory in `vite.config.ts` aligned with public routes. Set GA4, verification and map configuration in `OWNER_SETUP`. Use real page-specific content timestamps or omit `lastmod`. Do not change the existing WhatsApp field mapping or Vercel installation workaround.