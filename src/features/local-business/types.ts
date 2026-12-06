/**
 * Tipos da oferta para negócios locais (/pacotes) e do studio de demonstração (/pacotes/demo-studio).
 * O conteúdo editorial fica em src/content/pt-BR; aqui ficam só os contratos.
 */

// ── Studio de demonstração ────────────────────────────────────────────────

export type ProcedureCategory = { id: string; title: string };

export type Procedure<TCategory extends string = string> = {
  id: string;
  category: TCategory;
  name: string;
  description: string;
  /** Preço em reais. */
  price: number;
  /** Mostra "a partir de" antes do preço (procedimentos com avaliação). */
  priceFrom?: boolean;
  durationMinutes: number;
  /** Destaque na prévia do simulador. */
  featured?: boolean;
};

export type Testimonial = { name: string; procedure: string; text: string };

export type OpeningHours = { days: string; time: string };

export type DemoStudio<TCategory extends string = string> = {
  name: string;
  /** Nome curto para o cabeçalho da prévia e do chat. */
  shortName: string;
  initials: string;
  segment: string;
  city: string;
  /** Endereço ilustrativo: a página é uma demonstração. */
  address: string;
  /** Busca usada no link "Como chegar" (Google Maps). */
  mapsQuery: string;
  instagram: string;
  rating: { value: string; count: number };
  hours: OpeningHours[];
  categories: (ProcedureCategory & { id: TCategory })[];
  procedures: Procedure<TCategory>[];
  testimonials: Testimonial[];
};

// ── Triagem por IA no WhatsApp (simulador) ────────────────────────────────

/** O que a IA já descobriu sobre o cliente na conversa. */
export type LeadSnapshot = {
  procedure?: string;
  preference?: string;
};

export type TriageReply<TStep extends string> = {
  /** Id fixo, enviado ao GA4 como simulator_target. */
  id: string;
  label: string;
  next: TStep;
  /** Informação que a resposta revela sobre o cliente. */
  lead?: LeadSnapshot;
};

export type TriageStep<TStep extends string> = {
  /** Mensagens enviadas pela IA ao chegar neste passo, em ordem. */
  bot: string[];
  replies: TriageReply<TStep>[];
};

/** Roteiro da conversa como máquina de estados: cada resposta aponta para um passo existente. */
export type TriageScript<TStep extends string> = {
  start: TStep;
  steps: Record<TStep, TriageStep<TStep>>;
};

/**
 * Infere os ids dos passos a partir do próprio roteiro: um `next` que aponte para um passo
 * inexistente vira erro de tipo, sem precisar declarar a união à mão.
 */
export function defineTriageScript<const TStep extends string>(script: TriageScript<TStep>): TriageScript<TStep> {
  return script;
}

// ── Página de vendas ──────────────────────────────────────────────────────

export type IconName =
  | "message"
  | "clock"
  | "search"
  | "zap"
  | "bot"
  | "map"
  | "receipt"
  | "graduation"
  | "sparkles"
  | "trending"
  | "smartphone"
  | "calendar";

export type FeatureCard = { icon: IconName; title: string; pain: string; gain: string };

export type FaqItem = { id: string; question: string; answer: string };

export type AuthorityFact = { icon: IconName; title: string; text: string };
