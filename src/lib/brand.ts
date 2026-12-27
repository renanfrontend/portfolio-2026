import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";

const connectors: Record<Locale, string> = { "pt-BR": "por", en: "by" };

/** Assinatura da marca no idioma da página: "RA Labs por Renan Augusto". */
export function brandSignature(locale: Locale) {
  const connector = connectors[locale];
  return { connector, full: `${siteConfig.brand} ${connector} ${siteConfig.name}` } as const;
}
