import type { ServicePackage } from "@/features/packages/types";

/** Ids estáveis dos pacotes para negócios locais (usados no Stripe, no GA4 e nos pedidos). */
export const LOCAL_BUSINESS_PACKAGE_IDS = ["pacote-essencial", "pacote-pro"] as const;
export type LocalBusinessPackageId = (typeof LOCAL_BUSINESS_PACKAGE_IDS)[number];

type LocalBusinessPackage = ServicePackage & { id: LocalBusinessPackageId };

/**
 * Pacotes fechados para studios de estética, salões e comércio local, vendidos em /pacotes.
 *
 * Pagamento único pelo Price ID do Stripe (STRIPE_PRICE_PACOTE_ESSENCIAL e STRIPE_PRICE_PACOTE_PRO).
 * O `price` daqui precisa ser igual ao valor do Price no painel do Stripe: ele aparece na página,
 * no e-mail do pedido e no GA4, mas quem define a cobrança é o Stripe.
 * Sem Price ID configurado, o botão leva ao WhatsApp com o pacote e o valor na mensagem.
 */
export const localBusinessPackages: LocalBusinessPackage[] = [
  {
    id: "pacote-essencial",
    price: 497,
    status: "available",
    installments: true,
    serviceSlug: "desenvolvimento-web",
    stripePriceEnv: "STRIPE_PRICE_PACOTE_ESSENCIAL",
    pagePath: "/pacotes",
    copy: {
      "pt-BR": {
        name: "Pacote Essencial",
        deadline: "48 horas",
        description: "Página profissional do seu negócio, pronta para receber clientes pelo WhatsApp e ser encontrada no Google.",
        deliverables: [
          "Página única responsiva, pensada primeiro para o celular",
          "Procedimentos ou produtos com preços e duração",
          "Botão de agendamento que abre o WhatsApp com a mensagem pronta",
          "Endereço, mapa, horários e link do Instagram",
          "SEO local básico para buscas na sua cidade",
          "Publicação com HTTPS e 30 dias de ajustes de texto",
        ],
      },
      en: {
        name: "Essential Package",
        deadline: "48 hours",
        description: "A professional page for your business, ready to receive customers through WhatsApp and to be found on Google.",
        deliverables: [
          "Single responsive page, designed mobile-first",
          "Services or products with prices and duration",
          "Booking button that opens WhatsApp with a ready-made message",
          "Address, map, opening hours and Instagram link",
          "Basic local SEO for searches in your city",
          "HTTPS publishing and 30 days of copy adjustments",
        ],
      },
    },
  },
  {
    id: "pacote-pro",
    badge: "popular",
    price: 697,
    status: "available",
    installments: true,
    serviceSlug: "automacao-ia",
    stripePriceEnv: "STRIPE_PRICE_PACOTE_PRO",
    pagePath: "/pacotes",
    copy: {
      "pt-BR": {
        name: "Pacote Pro + Triagem IA WhatsApp",
        deadline: "72 horas",
        description: "Tudo do Essencial, mais um assistente com IA que responde as dúvidas repetidas e entrega o cliente pronto para agendar.",
        deliverables: [
          "Tudo do Pacote Essencial",
          "Assistente com IA que responde preço, horários e endereço",
          "Perguntas de triagem: procedimento, dia e período preferidos",
          "Resumo do cliente pronto para você confirmar o horário",
          "Roteiro de respostas escrito com você, no seu tom de voz",
          "Treinamento rápido por vídeo para ajustar preços e respostas",
        ],
      },
      en: {
        name: "Pro Package + AI WhatsApp Triage",
        deadline: "72 hours",
        description: "Everything in Essential, plus an AI assistant that answers repetitive questions and hands you customers ready to book.",
        deliverables: [
          "Everything in the Essential Package",
          "AI assistant that answers prices, hours and address",
          "Triage questions: service, preferred day and time",
          "Customer summary ready for you to confirm the slot",
          "Answer script written with you, in your tone of voice",
          "Quick video training to update prices and answers",
        ],
      },
    },
  },
];

/** Manutenção gerenciada opcional, oferecida depois da entrega (combinada pelo WhatsApp). */
export const managedMaintenance = { price: 79, period: "month" } as const;
