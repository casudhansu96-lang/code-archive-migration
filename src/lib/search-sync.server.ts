import { createServerOnlyFn } from '@tanstack/react-start';
import { SITE } from '@/content/local-seo';
import { resolveProperties, reportRange, type SearchRow, type SearchSnapshot } from './search-report';

export class SearchProviderError extends Error { constructor(public status: number, public body: string) { super(`Search Console [${status}]: ${body}`); } }
export const listSearchProperties = createServerOnlyFn(async () => {
  const result = await searchRequest('/webmasters/v3/sites') as { siteEntry?: { siteUrl: string; permissionLevel?: string }[] };
  return resolveProperties(result.siteEntry ?? []);
});
const searchRequest = createServerOnlyFn(async (path: string, body?: object): Promise<unknown> => {
  const key = process.env['GOOGLE_SEARCH_CONSOLE_API_KEY'], gatewayKey = process.env['LOVABLE_API_KEY'];
  if (!key || !gatewayKey) throw new Error('Search Console connection is unavailable.');
  const response = await fetch(`https://connector-gateway.lovable.dev/google_search_console${path}`, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${gatewayKey}`, 'X-Connection-Api-Key': key, 'Content-Type': 'application/json' }, ...(body ? { body: JSON.stringify(body) } : {}) });
  if (!response.ok) { const text = await response.text(); console.error(`Search Console [${response.status}]: ${text}`); throw new SearchProviderError(response.status, text); }
  return response.json();
});
export const refreshSearchSnapshot = createServerOnlyFn(async (selected: string): Promise<SearchSnapshot> => {
  const candidates = await listSearchProperties();
  if (!candidates.includes(selected)) throw new Error('The selected property no longer has verified access to your website.');
  const range = reportRange(new Date());
  async function rows(dimensions: string[]) {
    const all: SearchRow[] = [];
    for (let startRow = 0; startRow < 100000; startRow += 25000) {
      const result = await searchRequest(`/webmasters/v3/sites/${encodeURIComponent(selected)}/searchAnalytics/query`, { ...range, dimensions, type: 'web', dataState: 'final', rowLimit: 25000, startRow, dimensionFilterGroups: [{ filters: [{ dimension: 'page', operator: 'contains', expression: SITE + '/services/' }] }] }) as { rows?: SearchRow[] };
      const batch = result.rows ?? []; all.push(...batch); if (batch.length < 25000) break;
    }
    return all;
  }
  // Serial requests stop the batch immediately on 403/429. No blind retries.
  const pages = await rows(['date', 'page']);
  const queries = await rows(['date', 'page', 'query']);
  return { ...range, pages, queries };
});