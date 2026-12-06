import { StarIcon } from "@/components/shared/icons";
import type { demoStudioPage } from "@/content/pt-BR/local-business";
import type { Testimonial } from "../types";

type TestimonialsSectionProps = { testimonials: Testimonial[]; copy: (typeof demoStudioPage)["reviews"] };

export function TestimonialsSection({ testimonials, copy }: TestimonialsSectionProps) {
  return (
    <section id="avaliacoes" aria-labelledby="avaliacoes-title" className="scroll-mt-14 bg-(--st-surface) py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--st-gold-text)">{copy.eyebrow}</p>
        <h2 id="avaliacoes-title" className="studio-serif mt-3 text-4xl font-semibold sm:text-5xl">
          {copy.title}
        </h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <li key={item.name}>
              <figure className="flex h-full flex-col rounded-3xl border border-(--st-border) bg-(--st-bg) p-6">
                <p className="flex gap-0.5" aria-hidden>
                  {Array.from({ length: 5 }, (_, index) => (
                    <StarIcon key={index} width={15} height={15} className="fill-(--st-gold) text-(--st-gold)" />
                  ))}
                </p>
                <blockquote className="mt-4 flex-1 text-(--st-ink)">“{item.text}”</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-(--st-muted)"> · {item.procedure}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-(--st-muted)">{copy.note}</p>
      </div>
    </section>
  );
}
