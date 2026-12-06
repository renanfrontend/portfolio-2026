import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { ArrowRightIcon, MapPinIcon, SparklesIcon } from "@/components/shared/icons";
import { Reveal } from "@/components/shared/reveal";
import type { localBusinessPage } from "@/content/pt-BR/local-business";
import { FeatureIcon } from "./feature-icon";

type AuthoritySectionProps = {
  copy: (typeof localBusinessPage)["authority"];
  photoSrc: string;
  aboutHref: string;
};

export function AuthoritySection({ copy, photoSrc, aboutHref }: AuthoritySectionProps) {
  return (
    <Section aria-labelledby="autoridade-title" className="border-y border-border bg-bg-elevated">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src={photoSrc}
              alt={copy.photoAlt}
              width={72}
              height={72}
              className="size-[72px] shrink-0 rounded-full border-2 border-accent object-cover shadow-[0_0_30px_-8px_var(--accent)]"
            />
            <p className="flex items-center gap-2 font-mono text-sm text-accent-strong">
              <span className="text-fg-subtle" aria-hidden>
                {"//"}
              </span>
              <span className="lowercase">{copy.eyebrow}</span>
            </p>
          </div>
          <h2 id="autoridade-title" className="mt-6 text-3xl font-bold text-fg sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-5 text-lg text-fg-muted">{copy.description}</p>

          <ul className="mt-8 grid gap-4">
            {copy.facts.map((fact) => (
              <li key={fact.title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-strong">
                  <FeatureIcon name={fact.icon} width={20} height={20} />
                </span>
                <span>
                  <span className="block font-semibold text-fg">{fact.title}</span>
                  <span className="mt-0.5 block text-sm text-fg-muted">{fact.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <Link href={aboutHref} className="mt-8 inline-flex items-center gap-2 font-semibold text-accent-strong underline-offset-4 hover:text-fg hover:underline">
            {copy.profileCta}
            <ArrowRightIcon width={16} height={16} />
          </Link>
        </div>

        <Reveal>
          <figure className="relative overflow-hidden rounded-3xl card-neon card-neon-strong p-6 sm:p-8">
            <div
              className="absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--violet)_30%,transparent),transparent_70%)]"
              aria-hidden
            />
            <p className="relative inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 px-3 py-1 text-xs font-semibold text-fg-muted">
              <SparklesIcon width={14} height={14} className="text-violet" />
              {copy.caseStudy.label}
            </p>
            <h3 className="relative mt-5 text-2xl font-bold text-fg">{copy.caseStudy.title}</h3>
            <p className="relative mt-2 flex items-center gap-1.5 text-sm text-fg-subtle">
              <MapPinIcon width={15} height={15} />
              {copy.caseStudy.location}
            </p>
            <blockquote className="relative mt-5 border-l-2 border-accent pl-4 text-fg-muted">{copy.caseStudy.text}</blockquote>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}
