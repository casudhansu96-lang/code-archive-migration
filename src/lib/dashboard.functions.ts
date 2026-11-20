import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader } from '@tanstack/react-start/server';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';

export const getDashboard = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  setResponseHeader('Cache-Control', 'no-store');
  const { data: profile } = await context.supabase.from('profiles').select('display_name').eq('id', context.userId).maybeSingle();
  const { data: role } = await context.supabase.from('user_roles').select('role').eq('user_id', context.userId).maybeSingle();
  if (role?.role !== 'report_owner') return { allowed: false as const, profile, report: null };
  const { data: report, error } = await context.supabase.from('search_dashboard').select('*').eq('id', 'main').maybeSingle();
  if (error) throw new Error(error.message);
  return { allowed: true as const, profile, report };
});
export const saveProfile = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => z.object({ displayName: z.string().trim().max(80) }).parse(input)).handler(async ({ data, context }) => {
  const { error } = await context.supabase.from('profiles').update({ display_name: data.displayName }).eq('id', context.userId); if (error) throw new Error(error.message); return { ok: true };
});
export const syncDashboard = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => z.object({ siteUrl: z.string().max(2048).optional() }).parse(input)).handler(async ({ data, context }) => {
  setResponseHeader('Cache-Control', 'no-store');
  const { data: role } = await context.supabase.from('user_roles').select('role').eq('user_id', context.userId).maybeSingle();
  if (role?.role !== 'report_owner') throw new Error('Report owner access is required.');
  const { listSearchProperties, refreshSearchSnapshot, SearchProviderError } = await import('./search-sync.server');
  try {
    const candidates = await listSearchProperties();
    if (!candidates.length) return { status: 'unverified' as const, message: 'No verified Search Console property covers www.sambhranta.com.', candidates: [] as string[] };
    const { data: saved } = await context.supabase.from('search_dashboard').select('site_url').eq('id', 'main').maybeSingle();
    const choice = data.siteUrl ?? saved?.site_url ?? (candidates.length === 1 ? candidates[0] : undefined);
    if (!choice) return { status: 'selection_required' as const, candidates, message: 'Choose the verified property to use.' };
    if (!candidates.includes(choice)) return { status: 'selection_required' as const, candidates, message: 'Choose a currently verified property.' };
    const snapshot = await refreshSearchSnapshot(choice);
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { error } = await supabaseAdmin.from('search_dashboard').upsert({ id: 'main', site_url: choice, snapshot: JSON.parse(JSON.stringify(snapshot)), refreshed_at: new Date().toISOString(), last_error: null });
    if (error) throw new Error(error.message);
    return { status: 'ok' as const, candidates: [] as string[], message: 'Search reports updated.' };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Search reports could not be updated.';
    return { status: 'error' as const, message, candidates: [] as string[], ...(error instanceof SearchProviderError ? { providerStatus: error.status, providerBody: error.body } : {}) };
  }
});