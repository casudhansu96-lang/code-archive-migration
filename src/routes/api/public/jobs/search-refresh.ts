import { createFileRoute } from '@tanstack/react-router';
import { authenticateCronRequest } from '@/integrations/supabase/cron-auth';
export const Route = createFileRoute('/api/public/jobs/search-refresh')({server:{handlers:{POST:async({request})=>{
 const failure=await authenticateCronRequest(request);if(failure)return failure;
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data:config,error}=await supabaseAdmin.from('search_dashboard').select('site_url').eq('id','main').maybeSingle();if(error)return Response.json({error:error.message},{status:500});
 if(!config?.site_url)return Response.json({status:'paused',reason:'No verified property selected.'});
 const {refreshSearchSnapshot,SearchProviderError}=await import('@/lib/search-sync.server');
 try{const snapshot=await refreshSearchSnapshot(config.site_url);const {error:saveError}=await supabaseAdmin.from('search_dashboard').update({snapshot:JSON.parse(JSON.stringify(snapshot)),refreshed_at:new Date().toISOString(),last_error:null}).eq('id','main');if(saveError)throw new Error(saveError.message);return Response.json({status:'ok'});}
 catch(error){const message=error instanceof Error?error.message:'Refresh failed';await supabaseAdmin.from('search_dashboard').update({last_error:message}).eq('id','main');return Response.json({error:message},{status:error instanceof SearchProviderError?error.status:500});}
}}}});