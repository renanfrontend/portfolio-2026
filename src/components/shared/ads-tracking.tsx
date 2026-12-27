"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { getConsent, subscribeConsent } from "@/lib/analytics";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

/**
 * Rastreamento de ads pronto para rodar, sem gastar nada e sem ID inventado:
 * só carrega se NEXT_PUBLIC_META_PIXEL_ID / NEXT_PUBLIC_GOOGLE_ADS_ID
 * estiverem configurados na Vercel E o visitante tiver dado consentimento.
 * Conversões: clique no WhatsApp vira Lead (Meta) / conversão (Google Ads).
 */
export function AdsTracking({
  metaPixelId,
  googleAdsId,
  googleAdsConversionLabel,
}: {
  metaPixelId: string;
  googleAdsId: string;
  googleAdsConversionLabel: string;
}) {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);
  const validMeta = /^\d{10,20}$/.test(metaPixelId);
  const validGoogle = /^AW-\d+$/.test(googleAdsId);
  const conversionSendTo = /^[A-Za-z0-9_-]+$/.test(googleAdsConversionLabel)
    ? `${googleAdsId}/${googleAdsConversionLabel}`
    : googleAdsId;
  const active = consent === "granted" && (validMeta || validGoogle);

  useEffect(() => {
    if (!active) return;
    function onClick(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.origin);
      if (url.hostname !== "wa.me" && url.hostname !== "api.whatsapp.com") return;
      if (validMeta) window.fbq?.("track", "Lead", { content_name: "whatsapp_click" });
      if (validGoogle) window.gtag?.("event", "conversion", { send_to: conversionSendTo });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [active, validMeta, validGoogle, conversionSendTo]);

  if (!active) return null;
  return (
    <>
      {validMeta && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
        </Script>
      )}
      {validGoogle && (
        <>
          <Script id="google-ads" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`} />
          <Script id="google-ads-config" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${googleAdsId}');`}
          </Script>
        </>
      )}
    </>
  );
}
