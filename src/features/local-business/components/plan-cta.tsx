"use client";

import type { ReactNode } from "react";
import { HireButton } from "@/features/packages/components/hire-dialog";
import { trackEvent } from "@/lib/analytics";
import { TrackedWhatsappLink, type SelectedPackage } from "./tracked-whatsapp-link";

/**
 * Como o pacote é contratado com o ambiente atual (decidido no servidor):
 * - stripe: abre o modal de pré-contratação, que leva ao Stripe Checkout.
 * - whatsapp: sem Price ID configurado, abre o WhatsApp com o pacote e o valor.
 */
export type PlanCheckout = { mode: "stripe"; fallbackHref: string } | { mode: "whatsapp"; href: string; newTabHint: string };

type PlanCtaProps = { item: SelectedPackage; checkout: PlanCheckout; className: string; children: ReactNode };

export function PlanCta({ item, checkout, className, children }: PlanCtaProps) {
  if (checkout.mode === "whatsapp") {
    return (
      <TrackedWhatsappLink href={checkout.href} location="plan" selectedPackage={item} newTabHint={checkout.newTabHint} className={className}>
        {children}
      </TrackedWhatsappLink>
    );
  }
  return (
    <HireButton
      packageId={item.id}
      href={checkout.fallbackHref}
      className={className}
      onOpen={() =>
        trackEvent("select_pacote", { package_id: item.id, package_name: item.name, value: item.value, currency: "BRL", checkout_mode: "stripe" })
      }
    >
      {children}
    </HireButton>
  );
}
