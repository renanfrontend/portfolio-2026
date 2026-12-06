"use client";

import { useEffect } from "react";
import { onAnalyticsReady, trackEvent } from "@/lib/analytics";

/** Envia view_pacotes_page assim que o GA4 estiver pronto (depois da permissão do visitante). */
export function PacotesViewTracker() {
  useEffect(() => onAnalyticsReady(() => trackEvent("view_pacotes_page")), []);
  return null;
}
