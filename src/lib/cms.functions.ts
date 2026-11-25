import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import type { Database, Json, Tables } from '@/integrations/supabase/types';
import { cmsSchemas, cmsTable, contactSchema, applicationSchema, type CMSTable } from './cms-schema';
export type CMSRow = {id:string} & Record<string, Json | undefined>;
export type PublicCMS = {settings:Tables<'site_settings'> | null;about:Tables<'about_content'> | null;services:Tables<'services'>[];serviceImages:Tables<'service_images'>[];team:Tables<'team_members'>[];inspiration:Tables<'inspiration_items'>[];gallery:Tables<'gallery_images'>[];clients:Tables<'clients'>[];jobs:Tables<'jobs'>[];copy:Tables<'website_copy'>[];pages:Tables<'editorial_pages'>[]};
export const getPublicCMS = createServerFn({method:'GET'}).handler(async ():Promise<PublicCMS>=>{
 const url=process.env['SUPABASE_URL'], key=process.env['SUPABASE_PUBLISHABLE_KEY'];
 if(!url||!key) throw new Error('Website content connection is unavailable');
 const db=createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(key.startsWith('sb_')&&h.get('Authorization')===`Bearer ${key}`)h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
 const [settings,about,services,serviceImages,team,inspiration,gallery,clients,jobs,copy,pages]=await Promise.all([db.from('site_settings').select('*').eq('id','main').maybeSingle(),db.from('about_content').select('*').eq('id','main').maybeSingle(),db.from('services').select('*').eq('is_visible',true).order('display_order'),db.from('service_images').select('*').order('display_order'),db.from('team_members').select('*').eq('is_visible',true).order('display_order'),db.from('inspiration_items').select('*').eq('is_visible',true).order('display_order'),db.from('gallery_images').select('*').eq('is_visible',true).order('display_order'),db.from('clients').select('*').eq('is_visible',true).order('display_order'),db.from('jobs').select('*').eq('is_active',true).order('display_order'),db.from('website_copy').select('*'),db.from('editorial_pages').select('*')]);
 for(const r of [settings,about,services,serviceImages,team,inspiration,gallery,clients,jobs,copy,pages])if(r.error)throw new Error('Website content could not be loaded');
 return {settings:settings.data,about:about.data,services:services.data??[],serviceImages:serviceImages.data??[],team:team.data??[],inspiration:inspiration.data??[],gallery:gallery.data??[],clients:clients.data??[],jobs:jobs.data??[],copy:copy.data??[],pages:pages.data??[]};
});
export const checkCMSAdmin=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).handler(async({context})=>{const {data,error}=await context.supabase.rpc('is_site_admin');if(error||!data)throw new Error('Administrator access required');return true;});
export const listCMS=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((v:unknown)=>z.object({table:cmsTable}).parse(v)).handler(async({context,data})=>{
 const role=await context.supabase.rpc('is_site_admin');if(role.error||!role.data)throw new Error('Administrator access required');
 const result=await context.supabase.from(data.table).select('*');if(result.error)throw new Error(result.error.message);
 return result.data as unknown as CMSRow[];
});
export const saveCMS=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((v:unknown)=>{const input=z.object({table:cmsTable,id:z.string().max(250).optional(),values:z.record(z.unknown())}).parse(v);return {...input,values:cmsSchemas[input.table].parse(input.values)};}).handler(async({context,data})=>{
 const role=await context.supabase.rpc('is_site_admin');if(role.error||!role.data)throw new Error('Administrator access required');
 if(['job_applications','contact_messages'].includes(data.table)&&!data.id)throw new Error('Select an existing submission');
 // Schemas strip fields that administrators must not overwrite (identity and submission details).
 const result=data.id?await context.supabase.from(data.table).update(data.values).eq('id',data.id).select('id'):await context.supabase.from(data.table).insert(data.values as never).select('id');
 if(result.error)throw new Error(result.error.message);if(!result.data?.length)throw new Error('The item was not saved');return {id:result.data[0]?.id};
});
export const deleteCMS=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((v:unknown)=>z.object({table:cmsTable,id:z.string().min(1).max(250)}).parse(v)).handler(async({context,data})=>{
 const role=await context.supabase.rpc('is_site_admin');if(role.error||!role.data)throw new Error('Administrator access required');
 if(['site_settings','about_content','website_copy','editorial_pages'].includes(data.table))throw new Error('This website section cannot be deleted');
 const result=await context.supabase.from(data.table).delete().eq('id',data.id);if(result.error)throw new Error(result.error.message);return true;
});
export const imagePublishingStatus=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).handler(async({context})=>{const r=await context.supabase.rpc('is_site_admin');if(r.error||!r.data)throw new Error('Administrator access required');const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const bucket=await supabaseAdmin.storage.getBucket('site-images');return bucket.data?.public===true;});
export const submitContact=createServerFn({method:'POST'}).inputValidator((v:unknown)=>contactSchema.parse(v)).handler(async({data})=>{const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {error}=await supabaseAdmin.from('contact_messages').insert({name:data.name,phone:data.phone,email:data.email,message:data.message});if(error)throw new Error('Your message could not be sent. Please try again.');return {sent:true};});
export const submitApplication=createServerFn({method:'POST'}).inputValidator((v:unknown)=>applicationSchema.parse(v)).handler(async({data})=>{const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const job=await supabaseAdmin.from('jobs').select('id').eq('id',data.job_id).eq('is_active',true).maybeSingle();if(job.error||!job.data)throw new Error('This job is no longer accepting applications');const {error}=await supabaseAdmin.from('job_applications').insert({job_id:data.job_id,name:data.name,phone:data.phone,email:data.email,message:data.message});if(error)throw new Error('Your application could not be sent');return {sent:true};});
