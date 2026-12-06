import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeading } from "@/components/shared/section-heading";
import { getWhatsappNumber } from "@/config/contact";
import { managedMaintenance } from "@/content/local-business-packages";
import { demoStudio, triageScript } from "@/content/pt-BR/demo-studio";
import { localBusinessPage } from "@/content/pt-BR/local-business";
import { AuthoritySection } from "@/features/local-business/components/authority-section";
import { FaqAccordion } from "@/features/local-business/components/faq-accordion";
import { FinalCtaSection } from "@/features/local-business/components/final-cta-section";
import { HeroSection } from "@/features/local-business/components/hero-section";
import { PacotesViewTracker } from "@/features/local-business/components/pacotes-view-tracker";
import { PainsSection } from "@/features/local-business/components/pains-section";
import { PlansSection, type MaintenanceCta, type PlanView } from "@/features/local-business/components/plans-section";
import { SimulatorSection } from "@/features/local-business/components/simulator-section";
import { fillTemplate, formatBrl } from "@/features/local-business/format";
import { CheckoutCanceledNotice } from "@/features/packages/components/checkout-canceled-notice";
import { HireDialogProvider } from "@/features/packages/components/hire-dialog";
import { getLocalBusinessPackages, hireHref } from "@/features/packages/packages";
import { canCheckoutOnline, getStripePriceIds } from "@/features/packages/server/payments";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getServerEnv } from "@/lib/server/env";
import { localePath, whatsappHref } from "@/lib/links";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/structured-data";

/** Oferta para negócios locais de Guarulhos e SP: existe só em português (o proxy redireciona /en/pacotes). */
const PAGE_LOCALE = "pt-BR" satisfies Locale;
const PATH = "/pacotes";

export async function generateMetadata({ params }: PageProps<"/[locale]/pacotes">): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== PAGE_LOCALE) return {};
  const { meta } = localBusinessPage;
  return buildPageMetadata({
    locale,
    path: PATH,
    title: meta.title,
    description: meta.description,
    availableLocales: [PAGE_LOCALE],
    image: { url: `/${locale}${PATH}/opengraph-image`, width: 1200, height: 630, alt: meta.ogAlt },
  });
}

export default async function PacotesPage({ params }: PageProps<"/[locale]/pacotes">) {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== PAGE_LOCALE) notFound();

  const dict = getDictionary(locale);
  const t = localBusinessPage;
  const whatsapp = getWhatsappNumber();
  const contactHref = localePath(locale, "/contato");
  const demoHref = localePath(locale, `${PATH}/demo-studio`);
  const newTabHint = t.plans.whatsappHint;

  // Decidido no servidor, a cada build: com a chave e o Price ID, o botão abre o checkout; sem eles, o WhatsApp.
  const env = getServerEnv();
  const priceIds = getStripePriceIds(env);
  const packages = getLocalBusinessPackages(locale);

  const plans: PlanView[] = packages.map((item) => {
    const priceText = formatBrl(item.price ?? 0);
    const message = fillTemplate(t.plans.whatsappMessage, { package: item.name, price: priceText, deadline: item.deadline ?? "" });
    const online = canCheckoutOnline(item, env, priceIds);
    return {
      item,
      priceText,
      checkout:
        online || !whatsapp
          ? { mode: "stripe", fallbackHref: hireHref(item, locale) }
          : { mode: "whatsapp", href: whatsappHref(whatsapp, message), newTabHint },
    };
  });
  // Sem checkout online e sem WhatsApp, o modal registra o pedido por e-mail (nunca um botão morto).
  const hasCheckoutModal = plans.some((plan) => plan.checkout.mode === "stripe");

  const maintenancePrice = formatBrl(managedMaintenance.price);
  const maintenanceCta: MaintenanceCta = whatsapp
    ? { kind: "whatsapp", href: whatsappHref(whatsapp, fillTemplate(t.plans.maintenance.whatsappMessage, { price: maintenancePrice })) }
    : { kind: "link", href: `${contactHref}?servico=desenvolvimento-web` };
  const startingPrice = formatBrl(Math.min(...packages.map((item) => item.price ?? Number.POSITIVE_INFINITY)));

  const plansSection = (
    <PlansSection
      copy={t.plans}
      plans={plans}
      maintenance={{ priceText: maintenancePrice, cta: maintenanceCta }}
      newTabHint={newTabHint}
      notice={
        <Suspense>
          <CheckoutCanceledNotice title={t.canceled.title} text={t.canceled.text} />
        </Suspense>
      }
    />
  );

  const structuredData = jsonLd(
    {
      "@type": "Service",
      name: t.meta.title,
      description: t.meta.description,
      serviceType: "Criação de site e automação de WhatsApp com IA",
      provider: { "@id": absoluteUrl("/#renan") },
      areaServed: [
        { "@type": "City", name: "Guarulhos" },
        { "@type": "City", name: "São Paulo" },
      ],
      url: absoluteUrl(`/${locale}${PATH}`),
      offers: packages.map((item) => ({
        "@type": "Offer",
        name: item.name,
        description: item.description,
        price: item.price,
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
        url: absoluteUrl(`/${locale}${PATH}#pacote-${item.id}`),
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: t.faq.items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    },
    breadcrumbSchema([
      { name: dict.common.home, path: `/${locale}` },
      { name: t.breadcrumb, path: `/${locale}${PATH}` },
    ]),
  );

  return (
    <>
      <JsonLd data={structuredData} />
      <PacotesViewTracker />

      <HeroSection
        copy={t.hero}
        startingPrice={startingPrice}
        breadcrumbs={<Breadcrumbs label={dict.common.breadcrumb} items={[{ label: dict.common.home, href: localePath(locale) }, { label: t.breadcrumb }]} />}
      />

      <SimulatorSection copy={t.simulator} studio={demoStudio} script={triageScript} demoHref={demoHref} />

      <PainsSection copy={t.pains} />

      {hasCheckoutModal ? (
        <HireDialogProvider
          packages={plans.map(({ item, priceText }) => ({
            id: item.id,
            name: item.name,
            description: item.description,
            priceText: `${priceText} · ${t.plans.oneTime}`,
            installments: Boolean(item.installments),
          }))}
          labels={{ ...dict.hire.modal, message: t.hireModal.message, messageHint: t.hireModal.messageHint }}
          priceOnRequest={dict.hire.priceOnRequest}
          installmentsLabel={dict.hire.installments}
          privacyHref={localePath(locale, "/privacidade")}
          whatsappNumber={whatsapp}
          locale={locale}
        >
          {plansSection}
        </HireDialogProvider>
      ) : (
        plansSection
      )}

      <AuthoritySection copy={t.authority} photoSrc="/images/profile/renan-github.jpg" aboutHref={localePath(locale, "/sobre")} />

      <section aria-labelledby="faq-title" className="py-20 sm:py-28">
        <Container className="max-w-3xl">
          <SectionHeading id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} align="center" />
          <div className="mt-10">
            <FaqAccordion items={t.faq.items} />
          </div>
        </Container>
      </section>

      <FinalCtaSection
        copy={t.finalCta}
        whatsappHref={whatsapp ? whatsappHref(whatsapp, t.finalCta.whatsappMessage) : null}
        contactHref={contactHref}
        demoHref={demoHref}
        newTabHint={newTabHint}
      />
    </>
  );
}
