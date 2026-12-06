import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ArrowRightIcon, WhatsappIcon } from "@/components/shared/icons";
import { buttonClasses } from "@/components/ui/button";
import type { localBusinessPage } from "@/content/pt-BR/local-business";
import { TrackedWhatsappLink } from "./tracked-whatsapp-link";

type FinalCtaSectionProps = {
  copy: (typeof localBusinessPage)["finalCta"];
  /** null = sem WhatsApp configurado: o botão principal leva ao formulário de contato. */
  whatsappHref: string | null;
  contactHref: string;
  demoHref: string;
  newTabHint: string;
};

export function FinalCtaSection({ copy, whatsappHref, contactHref, demoHref, newTabHint }: FinalCtaSectionProps) {
  // Verde do WhatsApp (mesmo do botão flutuante), com texto escuro para contraste AA.
  const whatsappButton =
    "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 text-[0.95rem] font-semibold text-[#06301a] shadow-[0_10px_30px_-10px_#25d366] transition-colors duration-200 hover:bg-[#3ee07b] sm:w-auto";

  return (
    <section aria-labelledby="cta-final-title" className="pb-24 pt-4">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl card-neon card-neon-strong px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="glow absolute inset-0 -z-10" aria-hidden />
          <h2 id="cta-final-title" className="mx-auto max-w-2xl text-3xl font-bold text-fg sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-fg-muted">{copy.text}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {whatsappHref ? (
              <TrackedWhatsappLink href={whatsappHref} location="final" newTabHint={newTabHint} className={whatsappButton}>
                <WhatsappIcon width={20} height={20} className="shrink-0" />
                {copy.cta}
              </TrackedWhatsappLink>
            ) : (
              <Link href={contactHref} className={buttonClasses("primary", "lg", "w-full sm:w-auto")}>
                {copy.fallbackCta}
              </Link>
            )}
            <Link href={demoHref} className={buttonClasses("secondary", "lg", "w-full sm:w-auto")}>
              {copy.secondary}
              <ArrowRightIcon width={18} height={18} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
