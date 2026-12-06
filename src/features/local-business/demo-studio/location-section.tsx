import { ClockIcon, InstagramIcon, MapPinIcon } from "@/components/shared/icons";
import type { demoStudioPage } from "@/content/pt-BR/local-business";
import type { DemoStudio } from "../types";
import { mapsSearchHref } from "./links";
import { LocationMap } from "./location-map";

type LocationSectionProps = { studio: DemoStudio; copy: (typeof demoStudioPage)["location"] };

export function LocationSection({ studio, copy }: LocationSectionProps) {
  return (
    <section id="localizacao" aria-labelledby="localizacao-title" className="scroll-mt-14 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--st-gold-text)">{copy.eyebrow}</p>
          <h2 id="localizacao-title" className="studio-serif mt-3 text-4xl font-semibold sm:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-6 flex items-start gap-2.5">
            <MapPinIcon width={20} height={20} className="mt-0.5 shrink-0 text-(--st-accent)" />
            {studio.address}
          </p>
          <p className="mt-3 flex items-center gap-2.5">
            <InstagramIcon width={20} height={20} className="shrink-0 text-(--st-accent)" />
            {studio.instagram}
          </p>
          <h3 className="mt-8 flex items-center gap-2 font-semibold">
            <ClockIcon width={18} height={18} className="text-(--st-accent)" />
            {copy.hoursTitle}
          </h3>
          <dl className="mt-3 grid max-w-sm grid-cols-[1fr_auto] gap-x-6 gap-y-2 text-sm">
            {studio.hours.map((item) => (
              <div key={item.days} className="contents">
                <dt className="text-(--st-muted)">{item.days}</dt>
                <dd className="text-right font-semibold">{item.time}</dd>
              </div>
            ))}
          </dl>
          <a
            href={mapsSearchHref(studio.mapsQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-(--st-accent) px-5 text-sm font-semibold text-(--st-accent) transition-colors hover:bg-(--st-accent) hover:text-white"
          >
            <MapPinIcon width={16} height={16} />
            {copy.directions}
          </a>
        </div>
        <div className="aspect-[8/5] overflow-hidden rounded-3xl border border-(--st-border) shadow-[0_20px_50px_-30px_rgb(43_29_26/0.5)]">
          <LocationMap label={copy.mapLabel} pinLabel={studio.name} />
        </div>
      </div>
    </section>
  );
}
