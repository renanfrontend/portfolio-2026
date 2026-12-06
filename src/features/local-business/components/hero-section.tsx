import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { ArrowRightIcon, CheckIcon, SmartphoneIcon } from "@/components/shared/icons";
import { buttonClasses } from "@/components/ui/button";
import type { localBusinessPage } from "@/content/pt-BR/local-business";
import { fillTemplate } from "../format";

type HeroSectionProps = {
  copy: (typeof localBusinessPage)["hero"];
  /** Menor preço dos pacotes, já formatado (ex.: "R$ 497"). */
  startingPrice: string;
  breadcrumbs: ReactNode;
};

export function HeroSection({ copy, startingPrice, breadcrumbs }: HeroSectionProps) {
  return (
    <section aria-labelledby="pacotes-title" className="relative isolate overflow-hidden border-b border-border">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <div className="glow absolute inset-0 -z-10" aria-hidden />
      <div
        className="absolute -right-24 top-24 -z-10 size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--success)_18%,transparent),transparent_70%)] blur-2xl"
        aria-hidden
      />

      <Container className="pb-14 pt-10 sm:pb-20 sm:pt-14">
        <div className="mb-8">{breadcrumbs}</div>

        <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 text-xs font-medium text-fg-muted">
          <span className="size-2 shrink-0 rounded-full bg-success" aria-hidden />
          <span className="min-w-0">{copy.badge}</span>
        </p>

        <h1 id="pacotes-title" className="mt-6 max-w-4xl text-[clamp(2.1rem,7vw,4.25rem)] font-bold leading-[1.05] text-fg">
          {copy.title} <span className="text-gradient">{copy.titleHighlight}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-fg-muted">{copy.lead}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#planos" className={buttonClasses("primary", "lg", "w-full sm:w-auto")}>
            {copy.primaryCta}
            <ArrowRightIcon width={18} height={18} />
          </a>
          <a href="#simulador" className={buttonClasses("secondary", "lg", "w-full sm:w-auto")}>
            <SmartphoneIcon width={18} height={18} />
            {copy.secondaryCta}
          </a>
        </div>

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-fg-muted">
          {copy.trust.map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <CheckIcon width={16} height={16} className="shrink-0 text-success" />
              {item}
            </li>
          ))}
        </ul>

        <dl aria-label={copy.statsLabel} className="mt-12 grid gap-3 sm:grid-cols-3">
          {copy.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse rounded-2xl card-neon px-5 py-4">
              <dt className="text-sm text-fg-muted">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold text-fg">{fillTemplate(stat.value, { price: startingPrice })}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
