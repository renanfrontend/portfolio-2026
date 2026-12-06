"use client";

import { useEffect, useRef } from "react";
import { BotIcon, CheckIcon, RotateIcon } from "@/components/shared/icons";
import type { localBusinessPage } from "@/content/pt-BR/local-business";
import { cn } from "@/lib/cn";
import type { DemoStudio, LeadSnapshot, TriageReply } from "../../types";
import type { ChatMessage } from "./use-triage-chat";
import { WhatsappText } from "./whatsapp-text";

type TriageChatProps<TStep extends string> = {
  studio: Pick<DemoStudio, "name" | "initials">;
  copy: (typeof localBusinessPage)["simulator"]["chat"];
  messages: ChatMessage[];
  typing: boolean;
  replies: TriageReply<TStep>[];
  finished: boolean;
  lead: LeadSnapshot;
  onReply: (reply: TriageReply<TStep>) => void;
  onRestart: () => void;
};

/** Conversa simulada no visual do WhatsApp. O estado vem de useTriageChat (no simulador). */
export function TriageChat<TStep extends string>({ studio, copy, messages, typing, replies, finished, lead, onReply, onRestart }: TriageChatProps<TStep>) {
  const logRef = useRef<HTMLDivElement>(null);

  // Rola só a conversa (nunca a página) até a última mensagem.
  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    log.scrollTo({ top: log.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [messages.length, typing, finished]);

  const ready = Boolean(lead.procedure && lead.preference);

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#efe7de] text-[#111b21]">
      <div className="flex shrink-0 items-center gap-2.5 bg-[#075e54] px-3 pb-2.5 pt-1 text-white">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 text-[0.7rem] font-bold" aria-hidden>
          {studio.initials}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">{studio.name}</span>
          <span className="flex items-center gap-1 text-[0.68rem] text-white/80">
            <BotIcon width={12} height={12} />
            {typing ? copy.typing : `${copy.assistantLabel} · ${copy.online}`}
          </span>
        </span>
        <button
          type="button"
          onClick={onRestart}
          aria-label={copy.restart}
          title={copy.restart}
          className="grid size-8 shrink-0 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"
        >
          <RotateIcon width={16} height={16} />
        </button>
      </div>

      <div ref={logRef} role="log" aria-live="polite" aria-label={copy.log} tabIndex={0} className="chat-wallpaper phone-scroll min-h-0 flex-1 overflow-y-auto px-3 py-3">
        <ol className="grid gap-2">
          {messages.map((message) => (
            <li
              key={message.id}
              className={cn(
                "animate-bubble-in max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 text-[0.78rem] leading-snug shadow-[0_1px_0.5px_rgb(0_0_0/0.13)]",
                message.from === "user" ? "ml-auto rounded-tr-sm bg-[#d9fdd3]" : "mr-auto rounded-tl-sm bg-white",
              )}
            >
              <WhatsappText text={message.text} />
            </li>
          ))}
          {typing && (
            <li className="animate-bubble-in mr-auto flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white px-3 py-3 shadow-[0_1px_0.5px_rgb(0_0_0/0.13)]">
              <span className="sr-only">{copy.typing}</span>
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="typing-dot size-1.5 rounded-full bg-[#667781]" aria-hidden />
              ))}
            </li>
          )}
        </ol>

        {finished && (
          <section aria-label={copy.leadTitle} className="animate-bubble-in mt-4 rounded-2xl border border-[#1f9d55]/30 bg-white p-3 text-[0.72rem] shadow-sm">
            <p className="flex items-center gap-1.5 font-semibold text-[#0b6b3a]">
              <CheckIcon width={14} height={14} />
              {copy.leadTitle}
            </p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
              <dt className="text-[#54656f]">{copy.leadProcedure}</dt>
              <dd className="font-semibold">{lead.procedure ?? copy.leadMissing}</dd>
              <dt className="text-[#54656f]">{copy.leadPreference}</dt>
              <dd className="font-semibold">{lead.preference ?? copy.leadMissing}</dd>
              <dt className="text-[#54656f]">{copy.leadStatus}</dt>
              <dd className={cn("font-semibold", ready ? "text-[#0b6b3a]" : "text-[#54656f]")}>{ready ? copy.leadReady : copy.leadBrowsing}</dd>
            </dl>
          </section>
        )}
      </div>

      <div className="shrink-0 border-t border-black/5 bg-[#f0f2f5] px-3 py-2.5">
        {replies.length > 0 ? (
          <div role="group" aria-label={copy.quickReplies} className="flex flex-wrap justify-end gap-1.5">
            {replies.map((reply) => (
              <button
                key={reply.id}
                type="button"
                onClick={() => onReply(reply)}
                className="animate-bubble-in rounded-full border border-[#1f9d55]/40 bg-white px-3 py-1.5 text-[0.75rem] font-semibold text-[#0b6b3a] transition-colors hover:bg-[#e7f8ee]"
              >
                {reply.label}
              </button>
            ))}
          </div>
        ) : finished ? (
          <button
            type="button"
            onClick={onRestart}
            className="flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#1f9d55] text-[0.75rem] font-semibold text-white transition-colors hover:bg-[#178246]"
          >
            <RotateIcon width={14} height={14} />
            {copy.restart}
          </button>
        ) : (
          <p className="h-9 text-center text-[0.72rem] leading-9 text-[#54656f]" aria-hidden>
            {copy.typing}
          </p>
        )}
      </div>
    </div>
  );
}
