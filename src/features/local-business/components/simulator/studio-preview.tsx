"use client";

import { useId, useState } from "react";
import { CloseIcon, MapPinIcon, StarIcon, WhatsappIcon } from "@/components/shared/icons";
import type { localBusinessPage } from "@/content/pt-BR/local-business";
import { cn } from "@/lib/cn";
import { fillTemplate, formatBrl, formatDuration } from "../../format";
import type { DemoStudio, Procedure } from "../../types";
import { WhatsappText } from "./whatsapp-text";

type StudioPreviewProps = {
  studio: DemoStudio;
  copy: (typeof localBusinessPage)["simulator"]["preview"];
  onBook: (procedureId: string) => void;
};

const ALL = "all";

/** Mini-página navegável do studio dentro do celular: filtro por categoria, seleção e prévia da mensagem. */
export function StudioPreview({ studio, copy, onBook }: StudioPreviewProps) {
  const [category, setCategory] = useState<string>(ALL);
  const [selectedId, setSelectedId] = useState<string>(studio.procedures.find((item) => item.featured)?.id ?? studio.procedures[0].id);
  const [sheetOpen, setSheetOpen] = useState(false);
  const sheetTitleId = useId();
  const visible = category === ALL ? studio.procedures : studio.procedures.filter((item) => item.category === category);
  const selected = studio.procedures.find((item) => item.id === selectedId) ?? studio.procedures[0];
  const priceText = (item: Procedure) => formatBrl(item.price, item.priceFrom ? copy.from : undefined);
  const message = fillTemplate(copy.message, { studio: studio.name, procedure: selected.name, price: priceText(selected) });

  function book() {
    setSheetOpen(true);
    onBook(selected.id);
  }

  return (
    <div className="studio-theme relative flex min-h-0 flex-1 flex-col">
      <div className="phone-scroll min-h-0 flex-1 overflow-y-auto pb-24" tabIndex={0} aria-label={studio.name}>
        <header className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-(--st-border) bg-(--st-surface)/95 px-4 py-2.5 backdrop-blur">
          <span className="flex min-w-0 items-center gap-2">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-(--st-accent) font-display text-[0.7rem] font-bold text-white" aria-hidden>
              {studio.initials}
            </span>
            <span className="truncate font-display text-sm font-bold">{studio.shortName}</span>
          </span>
          <button type="button" onClick={book} className="shrink-0 rounded-full bg-(--st-accent) px-3 py-1.5 text-xs font-semibold text-white">
            {copy.bookShort}
          </button>
        </header>

        <div className="bg-[radial-gradient(circle_at_80%_0%,var(--st-soft),transparent_70%)] px-4 pb-4 pt-5">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-(--st-gold-text)">
            {studio.segment} · {studio.city}
          </p>
          <p className="mt-1.5 font-display text-2xl font-bold leading-tight">{studio.name}</p>
          <p className="mt-2 flex items-center gap-1 text-xs text-(--st-muted)">
            <StarIcon width={13} height={13} className="fill-(--st-gold) text-(--st-gold)" />
            <span className="font-semibold text-(--st-ink)">{studio.rating.value}</span>({studio.rating.count} {copy.reviews})
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 px-4" role="group" aria-label={copy.categoriesLabel}>
          {[{ id: ALL, title: copy.allCategories }, ...studio.categories].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[0.7rem] font-semibold transition-colors",
                category === item.id ? "border-(--st-accent) bg-(--st-accent) text-white" : "border-(--st-border) bg-(--st-surface) text-(--st-muted)",
              )}
            >
              {item.title}
            </button>
          ))}
        </div>

        <ul key={category} className="animate-panel-in mt-3 grid gap-2 px-4">
          {visible.map((item) => {
            const active = item.id === selected.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    "flex w-full items-start justify-between gap-3 rounded-2xl border p-3 text-left transition-[border-color,box-shadow]",
                    active ? "border-(--st-accent) bg-(--st-surface) shadow-[0_6px_18px_-10px_var(--st-accent)]" : "border-(--st-border) bg-(--st-surface)",
                  )}
                >
                  <span className="min-w-0">
                    <span className="block text-[0.8rem] font-semibold leading-snug">{item.name}</span>
                    <span className="mt-0.5 block text-[0.68rem] leading-snug text-(--st-muted)">{item.description}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-[0.8rem] font-bold text-(--st-accent)">{formatBrl(item.price)}</span>
                    <span className="block text-[0.65rem] text-(--st-muted)">{formatDuration(item.durationMinutes, copy.minutes)}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mx-4 mt-4 rounded-2xl bg-(--st-soft) p-3 text-[0.7rem] text-(--st-muted)">
          <p className="flex items-start gap-1.5">
            <MapPinIcon width={13} height={13} className="mt-0.5 shrink-0 text-(--st-accent)" />
            {studio.address}
          </p>
          <p className="mt-1">{studio.hours.slice(0, 2).map((item) => `${item.days}: ${item.time}`).join(" · ")}</p>
        </div>
      </div>

      {/* Barra fixa de agendamento */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-(--st-border) bg-(--st-surface) px-4 py-3">
        <button
          type="button"
          onClick={book}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-3 text-[0.8rem] font-semibold text-white transition-colors hover:bg-[#178246]"
        >
          <WhatsappIcon width={16} height={16} className="shrink-0" />
          <span className="truncate">
            {copy.book} · {selected.name} · {priceText(selected)}
          </span>
        </button>
      </div>

      {sheetOpen && (
        <div className="absolute inset-0 z-20 flex flex-col justify-end bg-black/40" role="dialog" aria-modal="false" aria-labelledby={sheetTitleId}>
          <div className="animate-sheet-in rounded-t-3xl bg-(--st-surface) p-4">
            <div className="flex items-center justify-between gap-2">
              <p id={sheetTitleId} className="text-xs font-semibold text-(--st-muted)">
                {copy.sheetTitle}
              </p>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label={copy.sheetClose}
                className="grid size-8 shrink-0 place-items-center rounded-full border border-(--st-border) text-(--st-muted)"
                autoFocus
              >
                <CloseIcon width={14} height={14} />
              </button>
            </div>
            <div className="chat-wallpaper mt-3 rounded-2xl p-3">
              <p className="animate-bubble-in ml-auto max-w-[92%] whitespace-pre-line rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[0.72rem] leading-snug text-[#111b21] shadow-sm">
                <WhatsappText text={message} />
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
