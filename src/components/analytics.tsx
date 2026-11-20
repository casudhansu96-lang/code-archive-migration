import { useEffect } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { OWNER_SETUP } from '@/content/local-seo';
declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }
// GA4 stays off until the owner provides a real measurement ID and approves tracking.
export function Analytics() {
 const pathname = useRouterState({ select: s => s.location.pathname });
 useEffect(() => {
  const id = OWNER_SETUP.googleAnalyticsId;
  if (!/^G-[A-Z0-9]+$/.test(id)) return;
  if (!window.gtag) {
   window.dataLayer = window.dataLayer || [];
   window.gtag = function () { window.dataLayer?.push(arguments); };
   window.gtag('js', new Date());
   window.gtag('config', id, { send_page_view: false });
   const script = document.createElement('script');
   script.async = true; script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
   document.head.appendChild(script);
  }
  window.gtag('event', 'page_view', { page_path: pathname, page_location: window.location.href });
 }, [pathname]);
 return null;
}
