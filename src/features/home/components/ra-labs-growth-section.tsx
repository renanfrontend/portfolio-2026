import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { ShareSaveActions } from "./share-save-actions";

/**
 * RA Labs — técnicas do prompt de crescimento aplicadas ao site:
 * regra zero (nicho/oferta/público/objetivo/transformação), marketing de
 * intenção (desejo/identificação/curiosidade), sinais que distribuem
 * (permanência, salvamento, compartilhamento) e CTA único no WhatsApp.
 */
export const RA_LABS_WHATSAPP =
  "https://wa.me/5511935165951?text=AUTOMA%C3%87%C3%83O&utm_source=site&utm_medium=cta&utm_campaign=ra-labs";

const intentions = [
  {
    id: "site-que-vende",
    title: "Site que vende, não só site bonito",
    pain: "Você posta, o cliente entra no perfil… e some. Sem site, não tem onde fechar.",
    offer: "Site profissional a partir de R$ 497, com botão de WhatsApp, prova do seu trabalho e página rápida no celular. Site + IA no atendimento: R$ 697.",
    cta: "Quero meu site",
    href: "/pt-BR/pacotes?utm_source=site&utm_medium=intencao&utm_campaign=site-que-vende",
  },
  {
    id: "automacao-whatsapp",
    title: "Automação no WhatsApp, com consentimento",
    pain: "Cliente chama fora do horário, você demora e ele compra do concorrente.",
    offer: "Atendimento e agendamento no automático, com LGPD e compliance — não é só sair fazendo. Você aprova o fluxo antes de ligar.",
    cta: "Automatizar meu atendimento",
    href: RA_LABS_WHATSAPP,
  },
  {
    id: "agendamento-online",
    title: "Agendamento online sem perder horário",
    pain: "Cliente quer marcar, você está atendendo e a conversa fica para depois.",
    offer: "Agenda RA Labs: Essencial R$ 49,90/mês, Profissional R$ 119,90/mês e Premium R$ 229,90/mês. Demo aberta para testar antes de contratar.",
    cta: "Testar a agenda",
    href: "https://ra-agenda-demo.vercel.app",
  },
  {
    id: "gestao-redes",
    title: "Gestão de redes pra quem posta e não vende",
    pain: "Sem tempo pra planejar, você posta no escuro e o algoritmo não distribui.",
    offer: "Conteúdo planejado por intenção: salvamento, compartilhamento, comentário e lead no WhatsApp. Planos de R$ 497, R$ 897 e R$ 1.497/mês.",
    cta: "Parar de postar no escuro",
    href: RA_LABS_WHATSAPP,
  },
] as const;

const proof = [
  { name: "ContentForge IA", text: "Estúdio de conteúdo que transforma nicho e objetivo em calendário, roteiros e legendas.", href: "https://contentforge-ia.vercel.app" },
  { name: "IdeaForge 3D", text: "Prévia 3D interativa do produto com MVP, roadmap e estimativa — pra fechar cliente mostrando, não prometendo.", href: "https://ideaforge-3d-site.vercel.app" },
  { name: "Agendamento white-label", text: "Sistema de agendamento para barbearias, studios e serviços com hora marcada, com demo aberta.", href: "https://ra-agenda-demo.vercel.app" },
  { name: "Luísa Rodrigues Sobrancelhas", text: "Case real no ar: studio com site próprio e agendamento online.", href: "https://luisarodrigues.com.br" },
] as const;

export const raLabsFaq = [
  {
    q: "Quanto custa um site para meu negócio?",
    a: "Site profissional a partir de R$ 497 (pagamento único). Site com IA no atendimento pelo WhatsApp: R$ 697. Agenda online: R$ 49,90, R$ 119,90 e R$ 229,90 por mês. Gestão de redes sociais: planos de R$ 497, R$ 897 e R$ 1.497 por mês. O escopo é combinado antes de começar, sem surpresa.",
  },
  {
    q: "Como funciona a agenda online?",
    a: "Seu cliente escolhe serviço e horário pelo celular e confirma pelo WhatsApp. Planos Essencial R$ 49,90/mês, Profissional R$ 119,90/mês e Premium R$ 229,90/mês, com atendimento online para todo o Brasil.",
  },
  {
    q: "A automação no WhatsApp é permitida? E a LGPD?",
    a: "Sim, quando feita com consentimento do cliente e dentro das regras da plataforma. A RA Labs trabalha com LGPD e compliance: nada de disparo em massa sem permissão.",
  },
  {
    q: "Em quanto tempo meu site fica pronto?",
    a: "Sites dos pacotes costumam ficar prontos em 48–72 horas após o envio do material (logo, fotos e textos), conforme o escopo combinado.",
  },
  {
    q: "Preciso entender de tecnologia para contratar?",
    a: "Não. Você cuida do seu negócio; a RA Labs cuida do site, da automação e do conteúdo, explicando cada passo em linguagem simples.",
  },
] as const;

export function RaLabsGrowthSection() {
  return (
    <Section aria-labelledby="ra-labs-title" className="border-y border-border bg-surface/40">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-strong">RA Labs · IA e automação para negócios</p>
      <h2 id="ra-labs-title" className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        Você posta e não vende? O problema não é o post. É não ter para onde o cliente ir.
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-fg-muted">
        Site que fecha, WhatsApp que responde e conteúdo planejado por intenção — atendimento e
        conteúdo no automático, com LGPD. Online para todo o Brasil.
      </p>

      <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {intentions.map((item) => (
          <li key={item.id} id={item.id} className="flex flex-col rounded-2xl border border-border bg-bg-elevated p-6">
            <h3 className="text-lg font-bold text-fg">{item.title}</h3>
            <p className="mt-2 text-sm text-fg-muted">{item.pain}</p>
            <p className="mt-3 flex-1 text-sm text-fg">{item.offer}</p>
            <ButtonLink href={item.href} className="mt-6 self-start">{item.cta}</ButtonLink>
          </li>
        ))}
      </ul>

      <h3 className="mt-16 text-xl font-bold text-fg">Prova, não promessa: abre e confere</h3>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {proof.map((item) => (
          <li key={item.name} className="rounded-2xl border border-border p-6">
            <a href={item.href} target="_blank" rel="noreferrer" className="font-bold text-fg underline-offset-4 hover:underline">
              {item.name} ↗
            </a>
            <p className="mt-2 text-sm text-fg-muted">{item.text}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-16 text-xl font-bold text-fg">Perguntas de quem está decidindo</h3>
      <div className="mt-6 divide-y divide-border">
        {raLabsFaq.map((item) => (
          <details key={item.q} className="group py-4">
            <summary className="cursor-pointer font-semibold text-fg">{item.q}</summary>
            <p className="mt-2 max-w-3xl text-sm text-fg-muted">{item.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-12">
        <ButtonLink href={RA_LABS_WHATSAPP} size="lg">Chamar no WhatsApp com AUTOMAÇÃO</ButtonLink>
        <ShareSaveActions />
      </div>
    </Section>
  );
}
