import { defineTriageScript, type DemoStudio } from "@/features/local-business/types";

type StudioCategory = "sobrancelhas" | "cilios" | "estetica";

/**
 * Studio fictício usado no simulador de /pacotes e na página /pacotes/demo-studio.
 * Nome, endereço e depoimentos são ilustrativos: as duas páginas avisam que é uma demonstração.
 */
export const demoStudio: DemoStudio<StudioCategory> = {
  name: "Studio Bella Vista",
  shortName: "Bella Vista",
  initials: "BV",
  segment: "Design de sobrancelhas e estética",
  city: "Guarulhos/SP",
  address: "Centro, Guarulhos/SP (endereço ilustrativo)",
  mapsQuery: "Centro, Guarulhos - SP",
  instagram: "@studiobellavista",
  rating: { value: "4,9", count: 312 },
  hours: [
    { days: "Terça a sexta", time: "9h às 19h" },
    { days: "Sábado", time: "8h às 16h" },
    { days: "Domingo e segunda", time: "Fechado" },
  ],
  categories: [
    { id: "sobrancelhas", title: "Sobrancelhas" },
    { id: "cilios", title: "Cílios" },
    { id: "estetica", title: "Estética facial" },
  ],
  procedures: [
    {
      id: "design",
      category: "sobrancelhas",
      name: "Design de sobrancelhas",
      description: "Mapeamento do rosto e modelagem com pinça e linha.",
      price: 45,
      durationMinutes: 40,
      featured: true,
    },
    {
      id: "design-henna",
      category: "sobrancelhas",
      name: "Design com henna",
      description: "Design completo com preenchimento natural que dura até 15 dias.",
      price: 60,
      durationMinutes: 50,
      featured: true,
    },
    {
      id: "brow-lamination",
      category: "sobrancelhas",
      name: "Brow lamination",
      description: "Fios alinhados e volumosos por até 6 semanas.",
      price: 120,
      durationMinutes: 60,
    },
    {
      id: "micropigmentacao",
      category: "sobrancelhas",
      name: "Micropigmentação fio a fio",
      description: "Desenho feito à mão, com retoque incluso em 30 dias.",
      price: 490,
      priceFrom: true,
      durationMinutes: 150,
      featured: true,
    },
    {
      id: "lash-lifting",
      category: "cilios",
      name: "Lash lifting",
      description: "Curvatura e tintura dos cílios naturais por até 2 meses.",
      price: 110,
      durationMinutes: 60,
    },
    {
      id: "extensao-cilios",
      category: "cilios",
      name: "Extensão de cílios",
      description: "Volume brasileiro, leve e com acabamento natural.",
      price: 150,
      durationMinutes: 120,
    },
    {
      id: "limpeza-pele",
      category: "estetica",
      name: "Limpeza de pele",
      description: "Higienização profunda, extração e máscara calmante.",
      price: 130,
      durationMinutes: 80,
    },
    {
      id: "dermaplaning",
      category: "estetica",
      name: "Dermaplaning",
      description: "Esfoliação que remove a penugem e deixa a pele uniforme.",
      price: 140,
      durationMinutes: 50,
    },
  ],
  testimonials: [
    {
      name: "Camila R.",
      procedure: "Design com henna",
      text: "Atendimento pontual e o design ficou natural, do jeito que eu pedi. Agendei pelo WhatsApp em dois minutos.",
    },
    {
      name: "Juliana M.",
      procedure: "Micropigmentação fio a fio",
      text: "Tirou todas as minhas dúvidas antes, mostrou o desenho e o retoque já estava incluso. Recomendo muito.",
    },
    {
      name: "Patrícia S.",
      procedure: "Lash lifting",
      text: "Ambiente tranquilo e muito cuidado com a higiene. Os cílios duraram quase dois meses.",
    },
  ],
};

/**
 * Conversa simulada da triagem por IA. A IA responde as dúvidas repetidas e,
 * no fim, entrega para a dona do studio um resumo do cliente pronto para agendar.
 */
export const triageScript = defineTriageScript({
  start: "start",
  steps: {
    start: {
      bot: ["Oi! Sou a assistente virtual do Studio Bella Vista. Posso te ajudar com valores, horários e endereço. O que você quer saber?"],
      replies: [
        { id: "price", label: "Qual o valor do design?", next: "price", lead: { procedure: "Design de sobrancelhas" } },
        { id: "saturday", label: "Tem horário sábado?", next: "saturday" },
        { id: "location", label: "Onde fica?", next: "location" },
      ],
    },
    price: {
      bot: [
        "O design de sobrancelhas sai por R$ 45 (cerca de 40 min). Com henna fica R$ 60, e a micropigmentação fio a fio começa em R$ 490.",
        "Você prefere atendimento durante a semana ou no sábado?",
      ],
      replies: [
        { id: "weekday", label: "Semana, à tarde", next: "done", lead: { preference: "Dia de semana, à tarde" } },
        { id: "saturday-morning", label: "Sábado de manhã", next: "done", lead: { preference: "Sábado de manhã" } },
      ],
    },
    saturday: {
      bot: [
        "Tem sim! Aos sábados atendemos das 8h às 16h, e as vagas costumam acabar até quinta-feira.",
        "Qual procedimento você quer fazer?",
      ],
      replies: [
        { id: "henna", label: "Design com henna", next: "done", lead: { procedure: "Design com henna", preference: "Sábado" } },
        { id: "lash", label: "Lash lifting", next: "done", lead: { procedure: "Lash lifting", preference: "Sábado" } },
        { id: "unsure", label: "Ainda não sei", next: "suggest", lead: { preference: "Sábado" } },
      ],
    },
    suggest: {
      bot: ["Sem problema! O mais procurado é o design com henna (R$ 60): realça o formato e dura até 15 dias. Quer que eu reserve esse?"],
      replies: [
        { id: "accept", label: "Pode ser esse", next: "done", lead: { procedure: "Design com henna" } },
        { id: "later", label: "Vou pensar", next: "later" },
      ],
    },
    location: {
      bot: [
        "Ficamos no Centro de Guarulhos/SP, com estacionamento conveniado na mesma rua. O link do mapa está no nosso site.",
        "Quer que eu já veja um horário para você?",
      ],
      replies: [
        { id: "book", label: "Quero agendar", next: "saturday" },
        { id: "later", label: "Só estava vendo", next: "later" },
      ],
    },
    done: {
      bot: ["Perfeito, anotei tudo! A Bella vai confirmar o seu horário por aqui em instantes."],
      replies: [],
    },
    later: {
      bot: ["Tudo bem! Os preços e horários ficam no nosso site. Quando quiser, é só chamar por aqui."],
      replies: [],
    },
  },
});
