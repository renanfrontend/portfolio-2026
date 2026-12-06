import { formatPrice } from "@/features/packages/packages";
import type { LeadSnapshot, TriageScript } from "./types";

/** Placeholders `{nome}` de um texto literal, ex.: "Olá, {studio}! {procedure}" -> "studio" | "procedure". */
export type TemplateKeys<T extends string> = T extends `${string}{${infer Key}}${infer Rest}` ? Key | TemplateKeys<Rest> : never;

/**
 * Preenche os placeholders de um texto. Com textos `as const`, o TypeScript exige exatamente
 * as chaves usadas no texto: esquecer ou inventar um placeholder vira erro de compilação.
 */
export function fillTemplate<const T extends string>(template: T, values: Record<TemplateKeys<T>, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (Object.hasOwn(values, key) ? values[key as TemplateKeys<T>] : match));
}

/** "R$ 497", "a partir de R$ 490". */
export function formatBrl(price: number, fromLabel?: string): string {
  const value = formatPrice(price, "pt-BR") ?? "";
  return fromLabel ? `${fromLabel} ${value}` : value;
}

/** 40 -> "40 min", 60 -> "1h", 80 -> "1h20", 150 -> "2h30". */
export function formatDuration(minutes: number, minutesLabel = "min"): string {
  if (minutes < 60) return `${minutes} ${minutesLabel}`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours}h${String(rest).padStart(2, "0")}` : `${hours}h`;
}

/** Junta o que a IA descobriu em cada resposta; respostas posteriores completam (não apagam) as anteriores. */
export function mergeLead(current: LeadSnapshot, next: LeadSnapshot | undefined): LeadSnapshot {
  if (!next) return current;
  return {
    procedure: next.procedure ?? current.procedure,
    preference: next.preference ?? current.preference,
  };
}

/** Passos alcançáveis a partir do início (usado nos testes para garantir que o roteiro não tem becos). */
export function reachableSteps<TStep extends string>(script: TriageScript<TStep>): Set<TStep> {
  const seen = new Set<TStep>([script.start]);
  const queue: TStep[] = [script.start];
  for (let step = queue.shift(); step !== undefined; step = queue.shift()) {
    for (const reply of script.steps[step].replies) {
      if (!seen.has(reply.next)) {
        seen.add(reply.next);
        queue.push(reply.next);
      }
    }
  }
  return seen;
}
