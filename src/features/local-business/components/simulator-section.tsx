import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ArrowRightIcon, CheckIcon } from "@/components/shared/icons";
import { SectionHeading } from "@/components/shared/section-heading";
import type { localBusinessPage } from "@/content/pt-BR/local-business";
import type { DemoStudio, TriageScript } from "../types";
import { DeviceSimulator } from "./simulator/device-simulator";

type SimulatorSectionProps<TStep extends string> = {
  copy: (typeof localBusinessPage)["simulator"];
  studio: DemoStudio;
  script: TriageScript<TStep>;
  demoHref: string;
};

export function SimulatorSection<TStep extends string>({ copy, studio, script, demoHref }: SimulatorSectionProps<TStep>) {
  return (
    <section id="simulador" aria-labelledby="simulador-title" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div>
          <SectionHeading id="simulador-title" eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
          <ul className="mt-8 grid gap-3">
            {copy.points.map((point) => (
              <li key={point} className="flex gap-3 text-fg">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-strong">
                  <CheckIcon width={14} height={14} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <Link
            href={demoHref}
            className="mt-8 inline-flex items-center gap-2 font-semibold text-accent-strong underline-offset-4 transition-colors hover:text-fg hover:underline"
          >
            {copy.demoCta}
            <ArrowRightIcon width={16} height={16} />
          </Link>
        </div>

        {/* Sem Reveal: o simulador é o elemento principal da seção e fica visível mesmo antes do JavaScript. */}
        <div className="w-full lg:w-[320px] lg:animate-float">
          <DeviceSimulator studio={studio} script={script} copy={copy} />
        </div>
      </Container>
    </section>
  );
}
