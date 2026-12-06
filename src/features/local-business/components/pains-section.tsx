import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import type { localBusinessPage } from "@/content/pt-BR/local-business";
import { FeatureIcon } from "./feature-icon";

export function PainsSection({ copy }: { copy: (typeof localBusinessPage)["pains"] }) {
  return (
    <Section aria-labelledby="dores-title" className="border-y border-border bg-bg-elevated">
      <SectionHeading id="dores-title" eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {copy.items.map((item, index) => (
          <li key={item.title}>
            <Reveal style={{ transitionDelay: `${index * 80}ms` }} className="h-full">
              <article className="flex h-full flex-col rounded-2xl card-neon p-6 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none">
                <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent-strong">
                  <FeatureIcon name={item.icon} width={22} height={22} />
                </span>
                <h3 className="mt-5 text-xl font-bold text-fg">{item.title}</h3>
                <p className="mt-4 text-sm text-fg-muted">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-danger">{copy.painLabel}: </span>
                  {item.pain}
                </p>
                <p className="mt-3 text-sm text-fg">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-success">{copy.gainLabel}: </span>
                  {item.gain}
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
