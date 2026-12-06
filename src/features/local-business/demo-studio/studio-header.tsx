import type { demoStudioPage } from "@/content/pt-BR/local-business";
import type { DemoStudio } from "../types";

type StudioHeaderProps = { studio: DemoStudio; nav: (typeof demoStudioPage)["nav"]; bookHref: string; bookLabel: string };

export function StudioHeader({ studio, nav, bookHref, bookLabel }: StudioHeaderProps) {
  const links = [
    { href: "#procedimentos", label: nav.procedures },
    { href: "#resultados", label: nav.results },
    { href: "#avaliacoes", label: nav.reviews },
    { href: "#localizacao", label: nav.location },
  ];
  return (
    <header className="border-b border-(--st-border) bg-(--st-bg)/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
          <span className="studio-serif grid size-10 shrink-0 place-items-center rounded-full border border-(--st-gold) text-sm font-semibold text-(--st-gold-text)">
            {studio.initials}
          </span>
          <span className="studio-serif truncate text-xl font-semibold">{studio.name}</span>
        </a>
        <nav aria-label={studio.name} className="hidden items-center gap-6 text-sm text-(--st-muted) md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-(--st-ink)">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={bookHref}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-(--st-accent) px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-(--st-accent-hover)"
        >
          {bookLabel}
        </a>
      </div>
    </header>
  );
}
