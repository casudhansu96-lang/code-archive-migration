import { createContext, useContext, type ReactNode } from 'react';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { getPublicCMS, type PublicCMS } from '@/lib/cms.functions';
import { BUSINESS } from '@/content/local-seo';
export const cmsOptions=queryOptions({queryKey:['public-cms'],queryFn:()=>getPublicCMS(),staleTime:0});
const CMSContext=createContext<PublicCMS|null>(null);
export function CMSProvider({children}:{children:ReactNode}) {const {data}=useSuspenseQuery(cmsOptions);return <CMSContext.Provider value={data}>{children}</CMSContext.Provider>;}
export function useCMS(){const value=useContext(CMSContext);if(!value)throw new Error('Website content is unavailable');return value;}
export function useBusiness(){const {settings}=useCMS();return {name:settings?.business_name??BUSINESS.name,telephone:settings?.phone??BUSINESS.telephone,whatsapp:settings?.whatsapp??BUSINESS.whatsapp,email:settings?.email??BUSINESS.email,address:settings?.address??BUSINESS.address,shortAddress:settings?.address??BUSINESS.shortAddress,gstin:settings?.gstin??BUSINESS.gstin,area:settings?.service_area??BUSINESS.area};}
export function useCopy(){const {copy}=useCMS();return (key:string,fallback:string)=>copy.find(r=>r.id===key)?.value??fallback;}
