import Link from "next/link";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/section";
import { CheckIcon, WhatsappIcon, WrenchIcon, ZapIcon } from "@/components/shared/icons";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonClasses } from "@/components/ui/button";
import type { localBusinessPage } from "@/content/pt-BR/local-business";
import type { LocalizedPackage } from "@/features/packages/types";
import { cn } from "@/lib/cn";
import { fillTemplate } from "../format";
import { PlanCta, type PlanCheckout } from "./plan-cta";
import { TrackedWhatsappLink } from "./tracked-whatsapp-link";

export type PlanView = { item: LocalizedPackage; priceText: string; checkout: PlanCheckout };

/** CTA da manutenção: WhatsApp quando há número configurado, senão o formulário de contato. */
export type MaintenanceCta = { kind: "whatsapp"; href: string } | { kind: "link"; href: string };

type PlansSectionProps = {
  copy: (typeof localBusinessPage)["plans"];
  plans: PlanView[];
  maintenance: { priceText: string; cta: MaintenanceCta };
  newTabHint: string;
  /** Aviso de pagamento cancelado (?cancelado=1), já dentro de <Suspense>. */
  notice?: ReactNode;
};

export function PlansSection({ copy, plans, maintenance, newTabHint, notice }: PlansSectionProps) {
  const maintenanceCtaClass = buttonClasses("secondary", "lg", "w-full shrink-0 md:w-auto");

  return (
    <Section id="planos" aria-labelledby="planos-title" className="scroll-mt-16">
      <SectionHeading id="planos-title" eyebrow={copy.eyebrow} title={copy.title} description={copy.description} align="center" />
      <div className="mx-auto mt-10 max-w-4xl">{notice}</div>

      <div className="mx-auto mt-6 grid max-w-4xl gap-6 pt-3 md:grid-cols-2">
        {plans.map(({ item, priceText, checkout }) => {
          const highlighted = item.badge === "popular";
          return (
            <article
              key={item.id}
              id={`pacote-${item.id}`}
              aria-labelledby={`pacote-${item.id}-title`}
              className={cn(
                "relative flex h-full flex-col rounded-3xl card-neon p-6 transition-transform duration-300 sm:p-8 motion-reduce:transition-none",
                highlighted ? "card-neon-strong md:-translate-y-2" : "hover:-translate-y-1 motion-reduce:hover:translate-y-0",
              )}
            >
              {highlighted && (
                <p className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-accent via-blue to-violet px-3 py-1 text-xs font-bold text-accent-fg sm:left-8">
                  {copy.badge}
                </p>
              )}
              <h3 id={`pacote-${item.id}-title`} className="mt-2 text-2xl font-bold text-fg">
                {item.name}
              </h3>
              <p className="mt-2 text-fg-muted">{item.description}</p>

              <div className="mt-6 border-y border-border py-5">
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-5xl font-bold tracking-tight text-fg">{priceText}</span>
                  <span className="text-sm font-medium text-fg-muted">{copy.oneTime}</span>
                </p>
                {item.installments && <p className="mt-1 text-xs text-fg-subtle">{copy.installments}</p>}
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[color-mix(in_srgb,var(--success)_12%,transparent)] px-3 py-1 text-sm font-semibold text-success">
                  <ZapIcon width={15} height={15} className="shrink-0" />
                  {fillTemplate(copy.deadline, { deadline: item.deadline ?? "" })}
                  <span className="sr-only">, {copy.deadlineNote}</span>
                </p>
              </div>

              <h4 className="mt-6 font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle">{copy.deliverables}</h4>
              <ul className="mt-3 grid flex-1 content-start gap-2.5 text-[0.95rem] text-fg">
                {item.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex gap-2.5">
                    <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent-strong" />
                    {deliverable}
                  </li>
                ))}
              </ul>

              <PlanCta
                item={{ id: item.id, name: item.name, value: item.price ?? 0 }}
                checkout={checkout}
                className={buttonClasses(highlighted ? "primary" : "secondary", "lg", "mt-8 w-full")}
              >
                {checkout.mode === "whatsapp" && <WhatsappIcon width={18} height={18} className="shrink-0" />}
                {checkout.mode === "whatsapp" ? copy.ctaWhatsapp : copy.ctaCheckout}
                <span className="sr-only">: {item.name}</span>
              </PlanCta>
              <p className="mt-3 text-center text-xs text-fg-subtle">{checkout.mode === "whatsapp" ? copy.whatsappNote : copy.secureNote}</p>
            </article>
          );
        })}
      </div>

      <aside
        aria-labelledby="manutencao-title"
        className="mx-auto mt-8 flex max-w-4xl flex-col gap-5 rounded-3xl border border-dashed border-border-strong bg-surface/60 p-6 sm:p-8 md:flex-row md:items-center"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-strong">
          <WrenchIcon width={22} height={22} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 id="manutencao-title" className="text-lg font-bold text-fg">
            {copy.maintenance.title}
          </h3>
          <p className="mt-1 text-sm text-fg-muted">{copy.maintenance.text}</p>
          <p className="mt-2 font-display text-2xl font-bold text-fg">{fillTemplate(copy.maintenance.price, { price: maintenance.priceText })}</p>
        </div>
        {maintenance.cta.kind === "whatsapp" ? (
          <TrackedWhatsappLink href={maintenance.cta.href} location="maintenance" newTabHint={newTabHint} className={maintenanceCtaClass}>
            <WhatsappIcon width={18} height={18} className="shrink-0" />
            {copy.maintenance.cta}
          </TrackedWhatsappLink>
        ) : (
          <Link href={maintenance.cta.href} className={maintenanceCtaClass}>
            {copy.maintenance.cta}
          </Link>
        )}
      </aside>
    </Section>
  );
}
