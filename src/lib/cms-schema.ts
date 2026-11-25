import { z } from 'zod';
const text = z.string().trim().max(20000);
const short = z.string().trim().max(300);
const image = z.string().max(2048).refine(v => !v || v.startsWith('/') && !v.startsWith('//') || /^https:\/\//.test(v), 'Use a secure image URL');
const link = z.string().max(2048).refine(v => !v || /^https:\/\//.test(v), 'Use an HTTPS link');
const order = z.coerce.number().int().min(0).max(10000);
const visible = z.boolean();
export const cmsSchemas = {
 site_settings: z.object({business_name:short.min(1),phone:short.min(1),whatsapp:z.string().regex(/^\d{8,15}$/),email:z.string().email(),address:text,google_maps_link:link,working_hours:short,facebook:link,instagram:link,linkedin:link,gstin:short,service_area:short}),
 services:z.object({title:short.min(1),slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),short_description:text,full_description:text,cover_image:image,city:short,display_order:order,is_visible:visible}),
 service_images:z.object({service_id:z.string().uuid(),image_url:image,caption:short,display_order:order}),
 about_content:z.object({heading:short.min(1),description:text,image,years_experience:z.number().int().min(0).nullable(),projects_completed:z.number().int().min(0).nullable()}),
 team_members:z.object({name:short.min(1),role:short,photo:image,display_order:order,is_visible:visible}),
 inspiration_items:z.object({title:short.min(1),image_url:image,category:short,description:text,display_order:order,is_visible:visible}),
 gallery_images:z.object({image_url:image,caption:short,category:short,display_order:order,is_visible:visible}),
 clients:z.object({name:short.min(1),logo:image,project_description:text,location:short,display_order:order,is_visible:visible}),
 jobs:z.object({title:short.min(1),location:short,job_type:short,description:text,requirements:text,display_order:order,is_active:visible}),
 job_applications:z.object({status:z.enum(['new','reviewed','shortlisted','rejected']),resume_url:z.string().max(2048).refine(v=>!v || /^resumes\/[a-zA-Z0-9/_.-]+\.pdf$/.test(v),'Select an uploaded PDF')}),
 contact_messages:z.object({is_read:visible}),
 website_copy:z.object({value:text}),
 editorial_pages:z.object({heading:short,intro:text,cover_image:image,sections:z.array(z.object({heading:short,paragraphs:z.array(text).max(30)})).max(30),faqs:z.array(z.object({question:short,answer:text})).max(30)}),
};
export type CMSTable = keyof typeof cmsSchemas;
export const cmsTable = z.enum(['site_settings','services','service_images','about_content','team_members','inspiration_items','gallery_images','clients','jobs','job_applications','contact_messages','website_copy','editorial_pages']);
export const contactSchema = z.object({name:z.string().trim().min(2).max(100),phone:z.string().trim().min(7).max(30),email:z.union([z.string().email().max(254),z.literal('')]),message:z.string().trim().min(5).max(5000),website:z.string().max(0)});
export const applicationSchema = contactSchema.extend({job_id:z.string().uuid(),email:z.string().email().max(254)});
export const IMAGE_LIMIT = 5 * 1024 * 1024;
export function validateImage(file: {type:string;size:number}) { return ['image/jpeg','image/png','image/webp'].includes(file.type) && file.size > 0 && file.size <= IMAGE_LIMIT; }
export function isAdminRole(roles:{role:string}[]) {return roles.some(r=>r.role==='admin');}
