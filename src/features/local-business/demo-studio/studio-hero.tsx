import { CheckIcon, StarIcon, WhatsappIcon } from "@/components/shared/icons";
import type { demoStudioPage } from "@/content/pt-BR/local-business";
import type { DemoStudio } from "../types";

type StudioHeroProps = { studio: DemoStudio; copy: (typeof demoStudioPage)["hero"]; bookHref: string };

export function StudioHero({ studio, copy, bookHref }: StudioHeroProps) {
  return (
    <section id="inicio" aria-labelledby="studio-title" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_85%_10%,var(--st-soft),transparent_70%),radial-gradient(ellipse_40%_50%_at_0%_100%,#f8e8e0,transparent_70%)]" aria-hidden />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--st-gold-text)">{copy.eyebrow}</p>
          <h1 id="studio-title" className="studio-serif mt-4 text-[clamp(2.6rem,9vw,4.75rem)] font-semibold leading-[1.02]">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-(--st-muted)">{copy.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={bookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-(--st-accent) px-6 font-semibold text-white shadow-[0_12px_30px_-14px_var(--st-accent)] transition-colors hover:bg-(--st-accent-hover)"
            >
              <WhatsappIcon width={18} height={18} />
              {copy.cta}
            </a>
            <a
              href="#procedimentos"
              className="inline-flex h-12 items-center justify-center rounded-full border border-(--st-border) bg-(--st-surface) px-6 font-semibold transition-colors hover:border-(--st-accent)"
            >
              {copy.secondary}
            </a>
          </div>
          <p className="mt-6 flex items-center gap-1.5 text-sm text-(--st-muted)">
            {Array.from({ length: 5 }, (_, index) => (
              <StarIcon key={index} width={16} height={16} className="fill-(--st-gold) text-(--st-gold)" />
            ))}
            <span className="ml-1 font-semibold text-(--st-ink)">{studio.rating.value}</span>
            <span>
              ({studio.rating.count} {copy.reviews})
            </span>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-[conic-gradient(from_180deg,var(--st-rose),var(--st-gold),var(--st-rose))] opacity-25 blur-2xl" aria-hidden />
          <div className="rounded-[2rem] border border-(--st-border) bg-(--st-surface) p-6 shadow-[0_30px_60px_-40px_rgb(43_29_26/0.6)]">
            <p className="studio-serif text-2xl font-semibold">{studio.segment}</p>
            <ul className="mt-5 grid gap-3">
              {copy.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-(--st-soft) text-(--st-accent)">
                    <CheckIcon width={12} height={12} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-(--st-border) pt-5 text-sm">
              {studio.hours.slice(0, 2).map((item) => (
                <p key={item.days}>
                  <span className="block text-(--st-muted)">{item.days}</span>
                  <span className="font-semibold">{item.time}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
