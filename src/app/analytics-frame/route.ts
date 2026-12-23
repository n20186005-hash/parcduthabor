import { GA_MEASUREMENT_ID } from '@/lib/analytics';

export const dynamic = 'force-static';

export function GET() {
  return new Response(`<!doctype html>
<meta charset="utf-8">
<meta name="robots" content="noindex,nofollow">
<title>Analytics</title>
<script>
(() => {
  const measurementId = ${JSON.stringify(GA_MEASUREMENT_ID)};
  let initialized = false;
  addEventListener('message', (event) => {
    if (parent === window || event.source !== parent || event.origin !== location.origin) return;
    const view = event.data;
    if (view?.type !== 'page-view' || typeof view.location !== 'string') return;
    const page = new URL(view.location, location.origin);
    if (page.origin !== location.origin || page.pathname === location.pathname) return;
    const fields = {
      page_location: page.href,
      page_title: typeof view.title === 'string' ? view.title : '',
      page_referrer: typeof view.referrer === 'string' ? view.referrer : '',
    };
    const consent = { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
    if (!initialized) {
      initialized = true;
      window.dataLayer = [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', {
        analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
      });
      window.gtag('consent', 'update', consent);
      window.gtag('js', new Date());
      window.gtag('config', measurementId, { ...fields, send_page_view: false });
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
      document.head.append(script);
    } else {
      window.gtag('consent', 'update', consent);
    }
    window.gtag('event', 'page_view', fields);
  });
  if (parent !== window) parent.postMessage('analytics-ready', location.origin);
})();
</script>`, { headers: {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store, no-transform',
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Frame-Options': 'SAMEORIGIN',
  } });
}
