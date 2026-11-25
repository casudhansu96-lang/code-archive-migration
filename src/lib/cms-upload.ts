import { supabase } from '@/integrations/supabase/client';
import { validateImage } from './cms-schema';
export async function uploadSiteImage(file:File):Promise<string>{
 if(!validateImage(file))throw new Error('Choose JPG, PNG or WebP up to 5 MB');
 const bitmap=await createImageBitmap(file);const scale=Math.min(1,1920/Math.max(bitmap.width,bitmap.height));const canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);const ctx=canvas.getContext('2d');if(!ctx){bitmap.close();throw new Error('Image resizing is unavailable');}ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
 const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Image could not be resized')),'image/webp',.88));
 const path=`images/${crypto.randomUUID()}.webp`;const {error}=await supabase.storage.from('site-images').upload(path,blob,{contentType:'image/webp'});if(error)throw new Error(error.message);return supabase.storage.from('site-images').getPublicUrl(path).data.publicUrl;
}
export async function uploadResume(file:File){if(file.type!=='application/pdf'||file.size>5*1024*1024)throw new Error('Choose a PDF up to 5 MB');const path=`applications/${crypto.randomUUID()}.pdf`;const {error}=await supabase.storage.from('resumes').upload(path,file);if(error)throw new Error(error.message);return `resumes/${path}`;}
export async function downloadResume(path:string){if(!path.startsWith('resumes/'))throw new Error('Invalid resume');const {data,error}=await supabase.storage.from('resumes').createSignedUrl(path.slice(8),60,{download:true});if(error)throw new Error(error.message);if(data)window.open(data.signedUrl,'_blank','noopener');}
