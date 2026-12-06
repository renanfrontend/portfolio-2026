import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type PhoneFrameProps = {
  /** Cor da barra de status (combina com o topo do app exibido). */
  statusBar: "light" | "dark";
  className?: string;
  children: ReactNode;
};

/**
 * Moldura de smartphone em CSS puro. Largura fluida até 320px: cabe em telas de 360px
 * com o padding do container, sem rolagem horizontal.
 */
export function PhoneFrame({ statusBar, className, children }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[320px] rounded-[2.75rem] border border-border-strong bg-[#050707] p-2.5",
        "shadow-[0_30px_80px_-30px_color-mix(in_srgb,var(--accent)_45%,transparent),0_0_0_1px_rgb(255_255_255/0.04)_inset]",
        className,
      )}
    >
      {/* Botões laterais, só decorativos. */}
      <span className="absolute -left-[3px] top-28 h-12 w-[3px] rounded-l bg-border-strong" aria-hidden />
      <span className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r bg-border-strong" aria-hidden />

      <div className="relative flex h-[min(600px,78dvh)] min-h-[520px] flex-col overflow-hidden rounded-[2.2rem] bg-white">
        <div
          className={cn(
            "relative z-20 flex h-9 shrink-0 items-center justify-between px-6 text-[0.7rem] font-semibold",
            statusBar === "dark" ? "bg-[#075e54] text-white" : "bg-white text-[#2b1d1a]",
          )}
          aria-hidden
        >
          <span>9:41</span>
          <span className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-[#050707]" />
          <span className="flex items-center gap-1">
            <svg viewBox="0 0 18 12" width="16" height="11" fill="currentColor">
              <rect x="0" y="8" width="3" height="4" rx="1" />
              <rect x="5" y="5" width="3" height="7" rx="1" />
              <rect x="10" y="2.5" width="3" height="9.5" rx="1" />
              <rect x="15" y="0" width="3" height="12" rx="1" />
            </svg>
            <svg viewBox="0 0 26 12" width="22" height="11" fill="none" stroke="currentColor">
              <rect x="0.5" y="0.5" width="22" height="11" rx="3" />
              <rect x="2.5" y="2.5" width="16" height="7" rx="1.5" fill="currentColor" stroke="none" />
              <path d="M24.5 4v4" strokeLinecap="round" />
            </svg>
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
