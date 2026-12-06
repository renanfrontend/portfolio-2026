"use client";

import { useId, useState } from "react";
import { ChevronDownIcon } from "@/components/shared/icons";
import { cn } from "@/lib/cn";
import type { FaqItem } from "../types";

/**
 * Acordeão no padrão WAI-ARIA (botão com aria-expanded/aria-controls e região rotulada).
 * A altura anima por grid-template-rows (0fr → 1fr), sem medir o DOM; sem animação com movimento reduzido.
 * O conteúdo fechado fica `inert`: fora da ordem de foco e do leitor de tela.
 */
export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());
  const baseId = useId();

  function toggle(id: string) {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="divide-y divide-border rounded-2xl card-neon">
      {items.map((item) => {
        const expanded = open.has(item.id);
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id}>
            <h3 className="text-base">
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left font-sans font-semibold tracking-normal text-fg transition-colors hover:text-accent-strong sm:px-6"
              >
                {item.question}
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full border border-border text-fg-muted transition-transform duration-300 motion-reduce:transition-none",
                    expanded && "rotate-180 border-accent text-accent-strong",
                  )}
                  aria-hidden
                >
                  <ChevronDownIcon width={16} height={16} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!expanded}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-fg-muted sm:px-6">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
