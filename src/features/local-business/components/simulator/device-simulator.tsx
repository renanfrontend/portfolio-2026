"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { MessageIcon, SmartphoneIcon } from "@/components/shared/icons";
import type { localBusinessPage } from "@/content/pt-BR/local-business";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import type { DemoStudio, TriageReply, TriageScript } from "../../types";
import { PhoneFrame } from "./phone-frame";
import { StudioPreview } from "./studio-preview";
import { TriageChat } from "./triage-chat";
import { useTriageChat } from "./use-triage-chat";

const TABS = ["preview", "chat"] as const;
type Tab = (typeof TABS)[number];

const tabIcons = { preview: SmartphoneIcon, chat: MessageIcon } satisfies Record<Tab, unknown>;

type DeviceSimulatorProps<TStep extends string> = {
  studio: DemoStudio;
  script: TriageScript<TStep>;
  copy: (typeof localBusinessPage)["simulator"];
};

/**
 * Celular interativo com duas abas (padrão WAI-ARIA de abas: setas, Home/End e foco itinerante).
 * A conversa da IA fica no simulador, então trocar de aba não perde o que já foi conversado.
 */
export function DeviceSimulator<TStep extends string>({ studio, script, copy }: DeviceSimulatorProps<TStep>) {
  const [tab, setTab] = useState<Tab>("preview");
  const chat = useTriageChat(script, tab === "chat");
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ preview: null, chat: null });
  const baseId = useId();
  const tabId = (value: Tab) => `${baseId}-tab-${value}`;
  const panelId = (value: Tab) => `${baseId}-panel-${value}`;

  function select(next: Tab, focus = false) {
    if (focus) tabRefs.current[next]?.focus();
    if (next === tab) return;
    setTab(next);
    trackEvent("interact_demo_simulator", { simulator_action: "tab", simulator_target: next });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = TABS.indexOf(tab);
    const target =
      event.key === "ArrowRight" ? TABS[(index + 1) % TABS.length]
      : event.key === "ArrowLeft" ? TABS[(index - 1 + TABS.length) % TABS.length]
      : event.key === "Home" ? TABS[0]
      : event.key === "End" ? TABS[TABS.length - 1]
      : null;
    if (!target) return;
    event.preventDefault();
    select(target, true);
  }

  function onReply(reply: TriageReply<TStep>) {
    chat.reply(reply);
    trackEvent("interact_demo_simulator", { simulator_action: "question", simulator_target: reply.id });
  }

  function onRestart() {
    chat.restart();
    trackEvent("interact_demo_simulator", { simulator_action: "restart", simulator_target: "chat" });
  }

  return (
    <div className="mx-auto w-full max-w-[320px]">
      <div role="tablist" aria-label={copy.tabsLabel} onKeyDown={onKeyDown} className="grid grid-cols-2 gap-1 rounded-full border border-border bg-surface p-1">
        {TABS.map((value) => {
          const Icon = tabIcons[value];
          const active = tab === value;
          return (
            <button
              key={value}
              ref={(node) => {
                tabRefs.current[value] = node;
              }}
              id={tabId(value)}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={panelId(value)}
              tabIndex={active ? 0 : -1}
              onClick={() => select(value)}
              className={cn(
                "flex min-h-10 min-w-0 items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-center text-xs font-semibold leading-tight transition-colors sm:text-[0.8rem]",
                active ? "bg-accent text-accent-fg shadow-[0_6px_20px_-10px_var(--accent)]" : "text-fg-muted hover:text-fg",
              )}
            >
              <Icon width={15} height={15} className="shrink-0" />
              <span>{copy.tabs[value]}</span>
            </button>
          );
        })}
      </div>

      <PhoneFrame statusBar={tab === "chat" ? "dark" : "light"} className="mt-5">
        {TABS.map((value) => (
          <div
            key={value}
            id={panelId(value)}
            role="tabpanel"
            aria-labelledby={tabId(value)}
            hidden={tab !== value}
            className={cn("min-h-0 flex-1 flex-col", tab === value && "animate-panel-in flex")}
          >
            {value === "preview" ? (
              <StudioPreview
                studio={studio}
                copy={copy.preview}
                onBook={(procedureId) => trackEvent("interact_demo_simulator", { simulator_action: "booking", simulator_target: procedureId })}
              />
            ) : (
              <TriageChat
                studio={studio}
                copy={copy.chat}
                messages={chat.messages}
                typing={chat.typing}
                replies={chat.replies}
                finished={chat.finished}
                lead={chat.lead}
                onReply={onReply}
                onRestart={onRestart}
              />
            )}
          </div>
        ))}
      </PhoneFrame>
    </div>
  );
}
