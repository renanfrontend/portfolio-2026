"use client";

import type { ReactNode } from "react";
import { trackEvent, type PacotesCtaLocation } from "@/lib/analytics";

/** Pacote escolhido junto com o clique (fallback de contratação pelo WhatsApp). */
export type SelectedPackage = { id: string; name: string; value: number };

type TrackedWhatsappLinkProps = {
  href: string;
  location: PacotesCtaLocation;
  /** Também registra select_pacote (checkout_mode: whatsapp). */
  selectedPackage?: SelectedPackage;
  className?: string;
  /** Texto para leitores de tela, ex.: "(abre o WhatsApp em nova aba)". */
  newTabHint: string;
  children: ReactNode;
};

/** Link do WhatsApp de /pacotes que registra de onde veio o clique, sem enviar a mensagem ao GA4. */
export function TrackedWhatsappLink({ href, location, selectedPackage, className, newTabHint, children }: TrackedWhatsappLinkProps) {
  function onClick() {
    if (selectedPackage) {
      trackEvent("select_pacote", {
        package_id: selectedPackage.id,
        package_name: selectedPackage.name,
        value: selectedPackage.value,
        currency: "BRL",
        checkout_mode: "whatsapp",
      });
    }
    trackEvent("click_whatsapp_pacotes", { cta_location: location, package_id: selectedPackage?.id });
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
      {children}
      <span className="sr-only"> {newTabHint}</span>
    </a>
  );
}
