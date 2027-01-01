import type { AuthorityFact, FaqItem, FeatureCard } from "@/features/local-business/types";

/**
 * Textos da página /pacotes (somente pt-BR: a oferta é para negócios de todo o Brasil, atendimento online).
 * Preços, prazos e entregáveis dos pacotes ficam em src/content/local-business-packages.ts.
 */
export const localBusinessPage = {
  meta: {
    title: "Site, agendamento e WhatsApp com IA para negócios em todo o Brasil",
    description:
      "Site profissional, agendamento online e triagem com IA no WhatsApp para studios, salões, clínicas e comércio em todo o Brasil. Atendimento online, no ar em 48h, a partir de R$ 497, com nota fiscal.",
    ogAlt: "Site e WhatsApp com IA para studios e comércio local, no ar em 48h",
  },
  breadcrumb: "Pacotes para negócios locais",
  hero: {
    badge: "Para studios, salões, clínicas e comércio · atendimento online para todo o Brasil",
    title: "Seu negócio com site profissional e WhatsApp que responde sozinho,",
    titleHighlight: "no ar em 48 horas",
    lead:
      "Uma página bonita no celular, com seus serviços e preços, e um assistente com IA que responde as perguntas repetidas e te entrega o cliente pronto para agendar.",
    primaryCta: "Ver planos e preços",
    secondaryCta: "Testar o simulador",
    trust: ["Pagamento único", "Nota fiscal (NFS-e)", "Pix ou cartão"],
    statsLabel: "Resumo da oferta",
    stats: [
      { value: "48h", label: "para a sua página entrar no ar" },
      { value: "{price}", label: "pagamento único, sem mensalidade" },
      { value: "24h", label: "IA respondendo no WhatsApp" },
    ],
  },
  simulator: {
    eyebrow: "simulador",
    title: "Veja como o seu cliente vai usar",
    description:
      "Toque no celular: navegue pela página de um studio de exemplo ou converse com a triagem por IA, do jeito que o seu cliente faria.",
    points: [
      "Procedimentos, preços e duração visíveis antes da conversa",
      "Botão de agendar abre o WhatsApp com a mensagem pronta",
      "A IA responde valor, horário e endereço a qualquer hora",
      "Você recebe só o resumo: procedimento e melhor horário",
    ],
    demoCta: "Abrir a página completa do studio",
    tabsLabel: "Modo do simulador",
    tabs: { preview: "Página no celular", chat: "Triagem IA WhatsApp" },
    preview: {
      book: "Agendar",
      bookShort: "Agendar",
      allCategories: "Todos",
      categoriesLabel: "Filtrar procedimentos",
      selectHint: "Toque em um procedimento",
      sheetTitle: "O cliente abriria o WhatsApp com:",
      sheetClose: "Voltar para a página",
      reviews: "avaliações",
      minutes: "min",
      from: "a partir de",
      /** Prévia da mensagem que o cliente do studio enviaria. */
      message: "Olá, {studio}! Quero agendar *{procedure}* ({price}). Meu melhor dia e horário: [dia e horário]",
    },
    chat: {
      online: "online",
      assistantLabel: "Assistente com IA",
      typing: "digitando…",
      quickReplies: "Respostas rápidas",
      restart: "Recomeçar conversa",
      leadTitle: "Resumo enviado para a dona do studio",
      leadProcedure: "Procedimento",
      leadPreference: "Preferência",
      leadStatus: "Situação",
      leadReady: "Pronto para agendar",
      leadBrowsing: "Só pesquisando: sem incomodar você",
      leadMissing: "A combinar",
      log: "Conversa simulada",
    },
  },
  pains: {
    eyebrow: "o que muda",
    title: "Menos mensagens repetidas, mais horários preenchidos",
    description: "Três problemas que todo studio e comércio local conhece, e o que a sua página resolve em cada um.",
    painLabel: "Hoje",
    gainLabel: "Com a página",
    items: [
      {
        icon: "message",
        title: "Preço escondido",
        pain: "O cliente pergunta \"quanto custa?\", espera a resposta e some.",
        gain: "Procedimentos, preços e duração aparecem antes da conversa: chega no WhatsApp quem já quer agendar.",
      },
      {
        icon: "clock",
        title: "Atendimento no meio do procedimento",
        pain: "Você para o atendimento para responder o celular, ou responde horas depois.",
        gain: "A IA responde na hora, de dia ou de madrugada, e te passa só o resumo: o que o cliente quer e quando.",
      },
      {
        icon: "search",
        title: "Instagram não é site",
        pain: "Quem procura no Google por um studio na sua região não encontra você.",
        gain: "Página otimizada para buscas locais, com endereço, horários e mapa, pronta para o Perfil da Empresa no Google.",
      },
    ] satisfies FeatureCard[],
  },
  plans: {
    eyebrow: "planos",
    title: "Escolha o pacote e comece esta semana",
    description: "Pagamento único, sem mensalidade obrigatória. Você aprova o texto antes de publicar.",
    oneTime: "pagamento único",
    deliverables: "O que está incluído",
    deadline: "Entrega em {deadline}",
    deadlineNote: "após o envio das informações",
    installments: "Pix, boleto ou cartão (com parcelamento)",
    badge: "Mais escolhido",
    ctaCheckout: "Contratar agora",
    ctaWhatsapp: "Contratar pelo WhatsApp",
    whatsappHint: "(abre o WhatsApp em nova aba)",
    secureNote: "Pagamento seguro pelo Stripe. Nota fiscal emitida pelo meu CNPJ.",
    whatsappNote: "Você recebe o link de pagamento (Pix ou cartão) pelo WhatsApp. Nota fiscal emitida pelo meu CNPJ.",
    whatsappMessage:
      "Olá, Renan! Quero contratar o *{package}* ({price}, pagamento único, entrega em {deadline}).\n\nNome do negócio: [nome]\nCidade: [cidade]\nInstagram: [@perfil]",
    maintenance: {
      title: "Manutenção gerenciada (opcional)",
      text: "Troca de preços, fotos e textos, ajustes nas respostas da IA e monitoramento da página. Sem fidelidade: cancele quando quiser.",
      price: "{price}/mês",
      cta: "Quero manutenção",
      whatsappMessage: "Olá, Renan! Tenho interesse na *Manutenção gerenciada* ({price}/mês) para a página do meu negócio.",
    },
  },
  authority: {
    eyebrow: "quem faz",
    title: "Feito por um engenheiro frontend sênior, não por um gerador de sites",
    description:
      "Sou Renan Augusto. Desenvolvo para a web desde 2018, hoje como engenheiro frontend sênior, e trago o mesmo cuidado de produto para o seu negócio local.",
    photoAlt: "Foto de Renan Augusto",
    facts: [
      {
        icon: "sparkles",
        title: "Engenheiro Frontend Sênior",
        text: "React, Next.js e TypeScript em produtos de e-commerce, saúde, educação e indústria.",
      },
      {
        icon: "graduation",
        title: "Pós-graduando em IA e Ciência de Dados",
        text: "A triagem por IA é pensada para responder certo e passar para você o que ela não souber.",
      },
      {
        icon: "receipt",
        title: "Nota fiscal pelo CNPJ",
        text: "Emissão de NFS-e para cada pacote, para você lançar como despesa do negócio.",
      },
    ] satisfies AuthorityFact[],
    caseStudy: {
      label: "Validado no segmento de beleza",
      title: "Luísa Rodrigues Design de Sobrancelhas",
      location: "Guarulhos/SP",
      text: "Página de um studio de design de sobrancelhas em Guarulhos, construída por mim com o mesmo modelo deste pacote: procedimentos com preço, agendamento pelo WhatsApp e localização.",
    },
    profileCta: "Conheça minha trajetória",
  },
  faq: {
    eyebrow: "dúvidas",
    title: "Perguntas frequentes",
    items: [
      {
        id: "mensalidade",
        question: "Tem mensalidade?",
        answer:
          "Não. O pacote é pagamento único. A manutenção gerenciada de R$ 79/mês é opcional e sem fidelidade. Custos de terceiros, como o domínio próprio, ficam no seu nome e eu te mostro cada um antes de contratar.",
      },
      {
        id: "dominio",
        question: "Preciso ter domínio (www.meunegocio.com.br)?",
        answer:
          "Não é obrigatório para começar: a página pode ir ao ar em um endereço gratuito. Se quiser o seu próprio domínio, eu registro e configuro no seu nome no Registro.br (cerca de R$ 40 por ano, pagos direto a eles).",
      },
      {
        id: "nota-fiscal",
        question: "Vocês emitem nota fiscal?",
        answer: "Sim. Emito NFS-e pelo meu CNPJ para todos os pacotes, com os dados do seu negócio ou do seu CPF.",
      },
      {
        id: "prazo",
        question: "Como funciona o prazo de 48 ou 72 horas?",
        answer:
          "O prazo começa quando você envia as informações: serviços, preços, horários, endereço, logo e fotos (se tiver). Eu te mando um checklist simples pelo WhatsApp logo após o pagamento.",
      },
      {
        id: "ia",
        question: "E se a IA responder algo errado?",
        answer:
          "A IA só responde o que está no roteiro que escrevemos juntos (preços, horários, endereço e cuidados). O que ela não souber, ela avisa o cliente que você vai responder e te encaminha a conversa.",
      },
      {
        id: "alteracoes",
        question: "Posso mudar preços e serviços depois?",
        answer:
          "Sim. Os primeiros 30 dias de ajustes de texto estão inclusos. Depois disso, as alterações entram na manutenção gerenciada ou são cobradas avulsas, com valor combinado antes.",
      },
      {
        id: "pagamento",
        question: "Quais as formas de pagamento?",
        answer: "Pix, boleto ou cartão de crédito, com parcelamento. O pagamento é processado pelo Stripe, com ambiente seguro.",
      },
    ] satisfies FaqItem[],
  },
  finalCta: {
    title: "Pronto para receber clientes pelo celular?",
    text: "Me chame no WhatsApp, conte sobre o seu negócio e em poucos minutos você sabe qual pacote faz mais sentido.",
    cta: "Falar no WhatsApp agora",
    secondary: "Ver a página de exemplo",
    whatsappMessage: "Olá, Renan! Vi a página de pacotes e quero uma página com WhatsApp para o meu negócio. Meu negócio é: [nome e segmento]",
    fallbackCta: "Enviar mensagem pelo site",
  },
  canceled: {
    title: "Pagamento não concluído",
    text: "Nenhuma cobrança foi feita. Escolha o pacote de novo ou fale comigo pelo WhatsApp.",
  },
  hireModal: {
    message: "Nome do seu negócio, cidade e Instagram",
    messageHint: "Ex.: Studio Aurora, Guarulhos, @studioaurora. Se quiser, conte o que mais precisa.",
  },
} as const;

/** Textos da página /pacotes/demo-studio (o conteúdo do studio fica em demo-studio.ts). */
export const demoStudioPage = {
  meta: {
    title: "Demonstração: página de studio de sobrancelhas e estética",
    description: "Exemplo de página para studio de estética com procedimentos, preços, antes e depois e agendamento pelo WhatsApp.",
  },
  demoBar: {
    label: "Página de demonstração criada por Renan Augusto",
    labelShort: "Página de demonstração",
    cta: "Quero uma assim",
  },
  nav: { procedures: "Procedimentos", results: "Resultados", reviews: "Avaliações", location: "Localização" },
  hero: {
    eyebrow: "Design de sobrancelhas e estética · Guarulhos",
    title: "Sobrancelhas que valorizam o seu olhar",
    text: "Design personalizado para o formato do seu rosto, com técnicas atuais e atendimento sem pressa. Agende em poucos toques pelo WhatsApp.",
    cta: "Agendar pelo WhatsApp",
    secondary: "Ver procedimentos",
    reviews: "avaliações",
    highlights: ["Atendimento com hora marcada", "Materiais descartáveis", "Retoque incluso na micropigmentação"],
  },
  procedures: {
    eyebrow: "Procedimentos",
    title: "Escolha o seu procedimento",
    text: "Valores e duração aproximada. Toque em agendar para abrir o WhatsApp com a mensagem pronta.",
    book: "Agendar",
    from: "a partir de",
    minutes: "min",
  },
  results: {
    eyebrow: "Antes e depois",
    title: "O resultado que você vê no espelho",
    text: "Arraste para comparar. Ilustração do efeito de um design com henna.",
    before: "Antes",
    after: "Depois",
    sliderLabel: "Comparar antes e depois",
  },
  reviews: {
    eyebrow: "Avaliações",
    title: "Quem já passou por aqui",
    note: "Depoimentos ilustrativos desta página de demonstração.",
  },
  location: {
    eyebrow: "Localização",
    title: "Venha nos visitar",
    hoursTitle: "Horários",
    directions: "Como chegar",
    mapLabel: "Mapa ilustrativo da localização no Centro de Guarulhos",
  },
  finalCta: {
    title: "Seu próximo horário está a uma mensagem de distância",
    cta: "Agendar pelo WhatsApp",
  },
  floating: "Agendar",
  footer: {
    rights: "Todos os direitos reservados.",
    madeBy: "Página criada por",
    author: "Renan Augusto",
  },
  /** Mensagem do agendamento. {procedure} e {price} são substituídos; sem procedimento, usa `generalMessage`. */
  bookingMessage:
    "Olá, {studio}! Quero agendar *{procedure}* ({price}). Meu melhor dia e horário: [dia e horário]\n\n(mensagem de teste enviada pela página de demonstração)",
  generalMessage:
    "Olá, {studio}! Vi o site e quero agendar um horário. Procedimento: [qual]\n\n(mensagem de teste enviada pela página de demonstração)",
} as const;
