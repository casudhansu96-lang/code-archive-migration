import { servicePages, SITE } from '@/content/local-seo';
export type SearchRow = { keys: string[]; clicks: number; impressions: number; ctr: number; position: number };
export type SearchSnapshot = { startDate: string; endDate: string; pages: SearchRow[]; queries: SearchRow[] };
export function coversSite(property: string, target = SITE) {
  const url = new URL(target);
  if (property.startsWith('sc-domain:')) { const domain = property.slice(10).toLowerCase(); return url.hostname === domain || url.hostname.endsWith(`.${domain}`); }
  try { return (url.href.endsWith('/') ? url.href : url.href + '/').startsWith(new URL(property).href); } catch { return false; }
}
export function resolveProperties(entries: { siteUrl: string; permissionLevel?: string }[]) { return entries.filter(e => e.permissionLevel !== 'siteUnverifiedUser' && coversSite(e.siteUrl)).map(e => e.siteUrl); }
export function isServiceUrl(url: string) { return servicePages.some(p => SITE + p.path === url); }
export function aggregate(rows: SearchRow[]) {
  const clicks = rows.reduce((s, r) => s + r.clicks, 0), impressions = rows.reduce((s, r) => s + r.impressions, 0);
  return { clicks, impressions, ctr: impressions ? clicks / impressions : 0, position: impressions ? rows.reduce((s, r) => s + r.position * r.impressions, 0) / impressions : null };
}
export function reportRange(now: Date, days = 90) {
  const end = new Date(now); end.setUTCDate(end.getUTCDate() - 3);
  const start = new Date(end); start.setUTCDate(start.getUTCDate() - days + 1);
  return { startDate: start.toISOString().slice(0, 10), endDate: end.toISOString().slice(0, 10) };
}
export function privateHead(title: string, description: string) { return { meta: [{ title: `${title} | Sambhranta` }, { name: 'description', content: description }, { name: 'robots', content: 'noindex, nofollow' }, { property: 'og:title', content: `${title} | Sambhranta` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }; }