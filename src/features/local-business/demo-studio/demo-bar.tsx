import Link from "next/link";
import { ArrowRightIcon, SparklesIcon } from "@/components/shared/icons";
import type { demoStudioPage } from "@/content/pt-BR/local-business";

/** Faixa fixa que deixa claro que é uma demonstração e leva de volta aos pacotes. */
export function DemoBar({ copy, pacotesHref }: { copy: (typeof demoStudioPage)["demoBar"]; pacotesHref: string }) {
  return (
    <div className="sticky top-0 z-40 bg-[#1c1412] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 sm:text-sm">
        <p className="flex min-w-0 items-center gap-2">
          <SparklesIcon width={14} height={14} className="shrink-0 text-[#e8c9a0]" />
          <span className="min-w-0 truncate sm:hidden">{copy.labelShort}</span>
          <span className="hidden min-w-0 truncate sm:inline">{copy.label}</span>
        </p>
        <Link
          href={pacotesHref}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1 font-semibold text-[#1c1412] transition-colors hover:bg-[#f5ebe6]"
        >
          {copy.cta}
          <ArrowRightIcon width={14} height={14} />
        </Link>
      </div>
    </div>
  );
}
