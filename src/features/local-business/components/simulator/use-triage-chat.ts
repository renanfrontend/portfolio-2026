"use client";

import { useCallback, useEffect, useReducer } from "react";
import { mergeLead } from "../../format";
import type { LeadSnapshot, TriageReply, TriageScript } from "../../types";

export type ChatMessage = { id: number; from: "bot" | "user"; text: string };

type ChatState<TStep extends string> = {
  step: TStep;
  messages: ChatMessage[];
  /** Mensagens da IA ainda não entregues (entram uma a uma, com "digitando…"). */
  queue: string[];
  lead: LeadSnapshot;
  nextId: number;
};

type ChatAction<TStep extends string> =
  | { type: "reply"; reply: TriageReply<TStep>; script: TriageScript<TStep> }
  | { type: "deliver" }
  | { type: "restart"; script: TriageScript<TStep> };

function initialState<TStep extends string>(script: TriageScript<TStep>): ChatState<TStep> {
  return { step: script.start, messages: [], queue: [...script.steps[script.start].bot], lead: {}, nextId: 1 };
}

function reducer<TStep extends string>(state: ChatState<TStep>, action: ChatAction<TStep>): ChatState<TStep> {
  switch (action.type) {
    case "reply":
      // Ignora toques enquanto a IA ainda está respondendo.
      if (state.queue.length > 0) return state;
      return {
        step: action.reply.next,
        messages: [...state.messages, { id: state.nextId, from: "user", text: action.reply.label }],
        queue: [...action.script.steps[action.reply.next].bot],
        lead: mergeLead(state.lead, action.reply.lead),
        nextId: state.nextId + 1,
      };
    case "deliver": {
      const [text, ...rest] = state.queue;
      if (text === undefined) return state;
      return { ...state, messages: [...state.messages, { id: state.nextId, from: "bot", text }], queue: rest, nextId: state.nextId + 1 };
    }
    case "restart":
      return initialState(action.script);
  }
}

/** Tempo de "digitação" proporcional ao tamanho da mensagem, mais curto com movimento reduzido. */
function typingDelay(text: string): number {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return 150;
  return Math.min(1600, 550 + text.length * 9);
}

/**
 * Conversa da triagem por IA como máquina de estados. `active` pausa a entrega das mensagens
 * enquanto a aba do chat não está visível; a conversa continua de onde parou ao voltar.
 */
export function useTriageChat<TStep extends string>(script: TriageScript<TStep>, active: boolean) {
  const [state, dispatch] = useReducer(reducer<TStep>, script, initialState);
  const pending = state.queue[0];
  const typing = active && pending !== undefined;

  useEffect(() => {
    if (!active || pending === undefined) return;
    const timer = window.setTimeout(() => dispatch({ type: "deliver" }), typingDelay(pending));
    return () => window.clearTimeout(timer);
  }, [active, pending, state.messages.length]);

  const reply = useCallback((choice: TriageReply<TStep>) => dispatch({ type: "reply", reply: choice, script }), [script]);
  const restart = useCallback(() => dispatch({ type: "restart", script }), [script]);
  const current = script.steps[state.step];
  const finished = current.replies.length === 0 && state.queue.length === 0;

  return {
    messages: state.messages,
    lead: state.lead,
    typing,
    /** Respostas rápidas só aparecem quando a IA terminou de falar. */
    replies: state.queue.length === 0 ? current.replies : [],
    finished,
    reply,
    restart,
  };
}
