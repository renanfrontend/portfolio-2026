import type { Locale } from "@/i18n/config";

/** "available" aceita contratação; "limited" avisa agenda curta; "unavailable" desativa o botão. */
export type PackageStatus = "available" | "limited" | "unavailable";

export type PackageBadge = "popular" | "start-here" | "recurring";

/**
 * Variáveis de ambiente (somente servidor) com o Price ID do Stripe (`price_...`) de um pacote.
 * Pacotes ligados a uma delas cobram o preço cadastrado no painel do Stripe em vez de um valor avulso.
 */
export const STRIPE_PRICE_ENV_KEYS = ["STRIPE_PRICE_PACOTE_ESSENCIAL", "STRIPE_PRICE_PACOTE_PRO"] as const;
export type StripePriceEnvKey = (typeof STRIPE_PRICE_ENV_KEYS)[number];

/** Price IDs configurados no ambiente, por variável. Ausente = pacote sem pagamento online. */
export type StripePriceIds = Partial<Record<StripePriceEnvKey, string>>;

/** Página onde o pacote é vendido; o Stripe volta para ela quando o pagamento é cancelado. */
export type PackagePagePath = "/contratar" | "/pacotes";

/** Texto traduzido de um pacote. */
export type PackageCopy = {
  name: string;
  description: string;
  deliverables: string[];
  /** Ex.: "5 dias úteis". Ausente mostra "Combinado na proposta". */
  deadline?: string;
  /** Mensagem pronta do WhatsApp, usada quando cta = "whatsapp". */
  whatsappMessage?: string;
};

/** Um pacote de contratação, com dados fixos e textos por idioma. */
export type ServicePackage = {
  id: string;
  badge?: PackageBadge;
  /** Preço em reais (BRL). null = "Sob consulta" até o valor ser definido. */
  price: number | null;
  /** Mostra "a partir de" antes do preço. */
  priceFrom?: boolean;
  /** Período do preço, ex.: por mês. */
  pricePeriod?: "month";
  status: PackageStatus;
  /** Mostra "ou parcelado no cartão" abaixo do preço. */
  installments?: boolean;
  /** Ação do botão: formulário de contato (padrão) ou conversa no WhatsApp, para escopos muito variáveis. */
  cta?: "contact" | "whatsapp";
  /** Serviço relacionado em /servicos, usado para pré-selecionar o formulário de contato. */
  serviceSlug: string;
  /**
   * Cobra pelo Price ID do Stripe lido desta variável. Sem o Price ID configurado, o pacote
   * não vai ao checkout: a contratação segue pelo WhatsApp (nunca cobra um valor avulso).
   */
  stripePriceEnv?: StripePriceEnvKey;
  /** Página do pacote. Padrão: /contratar. */
  pagePath?: PackagePagePath;
  copy: Record<Locale, PackageCopy>;
};

/** Pacote já resolvido para um idioma. */
export type LocalizedPackage = Omit<ServicePackage, "copy"> & PackageCopy;
