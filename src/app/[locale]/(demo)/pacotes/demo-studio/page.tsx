import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsappIcon } from "@/components/shared/icons";
import { getWhatsappNumber } from "@/config/contact";
import { demoStudio } from "@/content/pt-BR/demo-studio";
import { demoStudioPage } from "@/content/pt-BR/local-business";
import { BeforeAfterSlider } from "@/features/local-business/demo-studio/before-after-slider";
import { DemoBar } from "@/features/local-business/demo-studio/demo-bar";
import { bookingHref } from "@/features/local-business/demo-studio/links";
import { LocationSection } from "@/features/local-business/demo-studio/location-section";
import { ProceduresSection } from "@/features/local-business/demo-studio/procedures-section";
import { StudioHeader } from "@/features/local-business/demo-studio/studio-header";
import { StudioHero } from "@/features/local-business/demo-studio/studio-hero";
import { TestimonialsSection } from "@/features/local-business/demo-studio/testimonials-section";
import { fillTemplate } from "@/features/local-business/format";
import { localePath } from "@/lib/links";
import { absoluteUrl } from "@/lib/seo";

/** Tipografia serifada só desta página: mostra que o modelo se adapta à identidade de cada studio. */
const studioSerif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-studio", display: "swap" });

const PAGE_LOCALE = "pt-BR";
const PATH = "/pacotes/demo-studio";

export async function generateMetadata({ params }: PageProps<"/[locale]/pacotes/demo-studio">): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== PAGE_LOCALE) return {};
  const { meta } = demoStudioPage;
  return {
    title: { absolute: `${demoStudio.name} · ${meta.title}` },
    description: meta.description,
    // Studio fictício: a página existe para ser enviada a clientes, não para aparecer no Google.
    robots: { index: false, follow: true },
    alternates: { canonical: absoluteUrl(`/${locale}${PATH}`) },
    // Imagem de ./opengraph-image.tsx, injetada pelo Next (o arquivo tem prioridade sobre este objeto).
    openGraph: { type: "website", locale: "pt_BR", url: absoluteUrl(`/${locale}${PATH}`), title: demoStudio.name, description: meta.description },
    twitter: { card: "summary_large_image", title: demoStudio.name, description: meta.description },
  };
}

export default async function DemoStudioPage({ params }: PageProps<"/[locale]/pacotes/demo-studio">) {
  const { locale } = await params;
  if (locale !== PAGE_LOCALE) notFound();

  const t = demoStudioPage;
  const whatsapp = getWhatsappNumber();
  const pacotesHref = `${localePath(locale, "/pacotes")}#planos`;
  const generalBooking = bookingHref(whatsapp, fillTemplate(t.generalMessage, { studio: demoStudio.name }), pacotesHref);

  return (
    <div className={`studio-theme ${studioSerif.variable} min-h-dvh`}>
      <DemoBar copy={t.demoBar} pacotesHref={pacotesHref} />
      <StudioHeader studio={demoStudio} nav={t.nav} bookHref={generalBooking} bookLabel={t.floating} />

      <main id="conteudo">
        <StudioHero studio={demoStudio} copy={t.hero} bookHref={generalBooking} />

        <ProceduresSection
          studio={demoStudio}
          copy={t.procedures}
          bookingTemplate={t.bookingMessage}
          whatsapp={whatsapp}
          fallbackHref={pacotesHref}
        />

        <section id="resultados" aria-labelledby="resultados-title" className="scroll-mt-14 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--st-gold-text)">{t.results.eyebrow}</p>
              <h2 id="resultados-title" className="studio-serif mt-3 text-4xl font-semibold sm:text-5xl">
                {t.results.title}
              </h2>
              <p className="mt-3 text-(--st-muted)">{t.results.text}</p>
            </div>
            <BeforeAfterSlider before={t.results.before} after={t.results.after} label={t.results.sliderLabel} />
          </div>
        </section>

        <TestimonialsSection testimonials={demoStudio.testimonials} copy={t.reviews} />
        <LocationSection studio={demoStudio} copy={t.location} />

        <section aria-labelledby="agendar-title" className="px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-4xl rounded-[2rem] bg-(--st-accent) px-6 py-12 text-center text-white sm:px-12">
            <h2 id="agendar-title" className="studio-serif text-3xl font-semibold sm:text-4xl">
              {t.finalCta.title}
            </h2>
            <a
              href={generalBooking}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-semibold text-(--st-accent) transition-colors hover:bg-(--st-soft)"
            >
              <WhatsappIcon width={18} height={18} />
              {t.finalCta.cta}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-(--st-border) px-4 py-8 pb-24 text-center text-sm text-(--st-muted) sm:px-6">
        <p>
          © {demoStudio.name}. {t.footer.rights}
        </p>
        <p className="mt-1">
          {t.footer.madeBy}{" "}
          <Link href={pacotesHref} className="font-semibold text-(--st-accent) underline-offset-4 hover:underline">
            {t.footer.author}
          </Link>
        </p>
      </footer>

      <a
        href={generalBooking}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-30 inline-flex h-14 items-center gap-2 rounded-full bg-[#25d366] px-5 font-bold text-[#06301a] shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] sm:right-6"
      >
        <WhatsappIcon width={24} height={24} />
        {t.floating}
      </a>
    </div>
  );
}
