import { WhatsappIcon } from "@/components/shared/icons";
import type { demoStudioPage } from "@/content/pt-BR/local-business";
import { fillTemplate, formatBrl, formatDuration } from "../format";
import type { DemoStudio } from "../types";
import { bookingHref } from "./links";

type ProceduresSectionProps = {
  studio: DemoStudio;
  copy: (typeof demoStudioPage)["procedures"];
  bookingTemplate: (typeof demoStudioPage)["bookingMessage"];
  whatsapp: string | null;
  fallbackHref: string;
};

export function ProceduresSection({ studio, copy, bookingTemplate, whatsapp, fallbackHref }: ProceduresSectionProps) {
  return (
    <section id="procedimentos" aria-labelledby="procedimentos-title" className="scroll-mt-14 bg-(--st-surface) py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--st-gold-text)">{copy.eyebrow}</p>
        <h2 id="procedimentos-title" className="studio-serif mt-3 text-4xl font-semibold sm:text-5xl">
          {copy.title}
        </h2>
        <p className="mt-3 max-w-2xl text-(--st-muted)">{copy.text}</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {studio.categories.map((category) => (
            <section key={category.id} aria-labelledby={`categoria-${category.id}`}>
              <h3 id={`categoria-${category.id}`} className="studio-serif border-b border-(--st-border) pb-3 text-2xl font-semibold">
                {category.title}
              </h3>
              <ul className="divide-y divide-(--st-border)">
                {studio.procedures
                  .filter((item) => item.category === category.id)
                  .map((item) => {
                    const price = formatBrl(item.price, item.priceFrom ? copy.from : undefined);
                    const message = fillTemplate(bookingTemplate, { studio: studio.name, procedure: item.name, price });
                    return (
                      <li key={item.id} className="flex items-start justify-between gap-4 py-4">
                        <div className="min-w-0">
                          <p className="font-semibold">{item.name}</p>
                          <p className="mt-0.5 text-sm text-(--st-muted)">{item.description}</p>
                          <p className="mt-1 text-xs text-(--st-muted)">{formatDuration(item.durationMinutes, copy.minutes)}</p>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <p className="text-right font-semibold text-(--st-accent)">{price}</p>
                          <a
                            href={bookingHref(whatsapp, message, fallbackHref)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-(--st-accent) px-3 py-1.5 text-xs font-semibold text-(--st-accent) transition-colors hover:bg-(--st-accent) hover:text-white"
                          >
                            <WhatsappIcon width={13} height={13} />
                            {copy.book}
                            <span className="sr-only">: {item.name}</span>
                          </a>
                        </div>
                      </li>
                    );
                  })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
