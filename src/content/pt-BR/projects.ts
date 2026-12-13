import type { ProjectCopy } from "@/features/projects/types";

export const projectsCopy: Record<string, ProjectCopy> = {
  "lunaria-plataforma-holistica": {
    title: "Lunária · Plataforma Holística",
    summary:
      "Estúdio digital para uma numeróloga e taróloga: agenda online, sala de consulta, Mesa de Tarot, mapa numerológico e Mesa Radiônica num só painel.",
    coverAlt:
      "Duas telas da plataforma em tons de creme e dourado: o Painel Geral com indicadores e a Mesa de Tarot com uma tiragem de três cartas.",
    galleryAlt: [],
    challenge:
      "Os atendimentos da cliente são 100% online, mas a agenda, as anotações e as ferramentas de cada consulta ficavam espalhadas em aplicativos diferentes. Ela precisava conduzir a sessão inteira num lugar só, sem perder o histórico de cada consulente.",
    solution:
      "Painel em React e TypeScript estrito com sete módulos: painel geral com indicadores e gráfico por modalidade, agenda com filtros por serviço e status, sala de consulta com cronômetro e prontuário em tempo real, Mesa de Tarot com os 22 Arcanos Maiores e três tiragens, mapa de Numerologia Pitagórica com radar da frequência das letras, protocolo guiado de Mesa Radiônica e gestão de consulentes, eventos e feedbacks.",
    contribution:
      "Projeto freelance: levantamento com a cliente, design de interface, regras de cálculo numerológico, conteúdo das cartas e desenvolvimento do front-end.",
    outcomes: [
      "Protótipo navegável publicado no GitHub Pages, com dados de demonstração, para validar os fluxos com a cliente.",
      "Identidade visual alinhada ao perfil dela no Instagram.",
      "Próximos passos: back-end com autenticação, prontuários protegidos pela LGPD e videochamada real.",
    ],
  },
  "lunaria-ano-pessoal": {
    title: "Lunária · Ano Pessoal",
    summary:
      "Funil de captação para uma numeróloga: a visitante informa nome e data de nascimento, deixa o contato e vê na hora o seu Ano Pessoal.",
    coverAlt:
      "Três telas da calculadora no celular: a página inicial, o resultado do Ano Pessoal 5 e o passo que pede e-mail e WhatsApp.",
    galleryAlt: [],
    challenge:
      "Transformar os seguidores do Instagram da cliente em contatos qualificados, oferecendo de graça uma amostra do trabalho dela que funcione bem no celular.",
    solution:
      "Página em React e TypeScript estrito com funil de dois passos até o resultado. O cálculo pitagórico do Ano Pessoal considera o ciclo a partir do último aniversário e mostra a conta na tela. Cada um dos 9 anos traz leitura sobre trabalho, dinheiro, amor e o padrão a quebrar. O resultado pode ser enviado pelo WhatsApp ou por e-mail, copiado ou impresso, e um painel exporta os cadastros em CSV.",
    contribution:
      "Projeto freelance: copy do funil, design mobile-first, lógica de cálculo, textos dos ciclos e desenvolvimento do front-end.",
    outcomes: [
      "Funil completo e responsivo publicado no GitHub Pages, da chamada inicial ao resultado compartilhável.",
      "Captura de e-mail e WhatsApp com máscara brasileira e opção para telefone do exterior.",
      "Próximos passos: persistir os leads e enviar o resultado automaticamente.",
    ],
  },
  "contentforge-ia": {
    title: "ContentForge IA",
    summary:
      "Estúdio de conteúdo para pequenos negócios: nicho, objetivo e tom de voz viram calendário semanal, roteiros de Reels, legendas, Stories e prévia do post.",
    coverAlt:
      "Tela do ContentForge IA em azul-marinho e ciano, com cartões do calendário da semana para Reels, post e Stories.",
    galleryAlt: [],
    challenge:
      "Donos de pequenos negócios sabem que precisam postar, mas não têm tempo de planejar conteúdo toda semana. A tela em branco vira o maior gargalo do marketing.",
    solution:
      "Aplicação que transforma nicho, objetivo, tom de voz e frequência em um plano semanal completo: calendário clicável, roteiros de Reels com gancho, cenas e CTA, legendas com hashtags, sequência de Stories e prévia visual do post, com copiar e baixar o plano.",
    contribution:
      "Projeto da RA Labs: concepção do produto, design da interface, regras de geração de conteúdo e desenvolvimento.",
    outcomes: [
      "Demo publicada e código aberto no GitHub.",
      "Seis nichos atendidos: restaurante, salão de beleza, academia, pet shop, clínica e loja.",
      "Base para o serviço de gestão de conteúdo com IA da RA Labs.",
    ],
  },
  "ideaforge-3d": {
    title: "IdeaForge 3D",
    summary:
      "Descreva uma ideia de negócio e receba a prévia 3D interativa do produto, funcionalidades priorizadas, stack recomendada, roadmap e estimativa de investimento.",
    coverAlt:
      "Tela do IdeaForge 3D em azul-marinho e ciano, com os módulos do produto em 3D ligados a MVP, roadmap, stack e estimativa.",
    galleryAlt: [],
    challenge:
      "Boas ideias morrem porque ninguém enxerga o produto, o custo e o caminho antes de investir em desenvolvimento.",
    solution:
      "Aplicação que recebe a descrição da ideia, o tipo de produto, o público e o nível de ambição, e monta uma prévia 3D interativa com módulos por prioridade, funcionalidades, stack, roadmap em fases e estimativas que recalculam ao ajustar o escopo.",
    contribution:
      "Projeto da RA Labs: concepção do produto, visualização 3D no navegador, regras de estimativa e desenvolvimento.",
    outcomes: [
      "Demo publicada e código aberto no GitHub.",
      "Cinco exemplos clicáveis de ideias para explorar sem preencher nada.",
      "Resumo do projeto pronto para copiar e compartilhar.",
    ],
  },
  "barbershop": {
    "title": "Barber Shop",
    "summary": "Aplicação de agendamento de barbearias com identidade visual original em tema escuro e roxo, login Google e reservas persistidas em PostgreSQL.",
    "coverAlt": "Página original do RENANHARD Barber, com tema escuro, detalhes roxos e catálogo de barbearias.",
    "galleryAlt": [],
    "challenge": "Conectar clientes e barbearias em uma experiência simples, preservando a identidade visual e a autenticação do aplicativo original.",
    "solution": "Aplicação Next.js com componentes React e Tailwind CSS, autenticação Google via NextAuth e persistência com Prisma e PostgreSQL.",
    "contribution": "Evolução de um projeto educacional Full Stack Week. A aplicação original é a base do produto; a expansão da gestão comercial está em desenvolvimento e validação.",
    "outcomes": [
        "Aplicativo original disponível com login Google e fluxo de agendamento.",
        "Interface original preservada, com tema escuro e detalhes roxos.",
        "Painel de gestão e recursos comerciais em desenvolvimento; não apresentados como já disponíveis em produção."
    ]
},
  "xadrez-quest": {
    title: "Xadrez Quest",
    summary:
      "App para aprender xadrez do zero: trilha de aulas curtas, partidas contra o computador em três níveis e desafios online com convite pelo WhatsApp.",
    coverAlt:
      "Três telas do Xadrez Quest no celular: a trilha de aulas, a aula do cavalo com o percurso em L desenhado no tabuleiro e uma partida no nível iniciante.",
    galleryAlt: [],
    challenge:
      "Quem está começando no xadrez trava sempre na mesma dúvida: para onde cada peça pode ir? Vídeos e regras escritas não resolvem; é preciso ver no tabuleiro, lance a lance, e ter um adversário do seu tamanho.",
    solution:
      "App em React Native e Expo, com uma única base de código para Android e web. No nível iniciante, o tabuleiro desenha o percurso da peça (o cavalo mostra o L inteiro), pede um segundo toque para confirmar e pinta de vermelho as casas onde a peça seria capturada. O computador é um motor próprio em TypeScript (negamax com poda alfa-beta, aprofundamento iterativo e busca de capturas), com força e ajudas definidas pelo nível. O online usa Supabase Realtime para os lances e a lista de quem está conectado. Cada lance passa por funções SQL que conferem a vez e a ordem, e as telas dependem apenas de uma porta, seguindo a Clean Architecture.",
    contribution:
      "Projeto individual: game design das 21 aulas, peças desenhadas em SVG, motor de xadrez, arquitetura, interface, banco de dados, testes e publicação.",
    outcomes: [
      "Versão web publicada neste site e APK Android gerado pelo GitHub Actions.",
      "Testes que validam todas as posições das aulas e checam o motor em mate em 1, peça solta e tempo de resposta.",
      "Três níveis contra o computador, do iniciante com dica e lance desfeito ao avançado sem ajuda.",
      "Partidas online com convite direto, link e código de 6 letras.",
    ],
  },
  "violao-quest": {
    title: "Violão Quest",
    summary:
      "App para aprender violão jogando: 6 mundos e 36 fases, do primeiro acorde à improvisação, com treino de ouvido, ritmo no tempo e dicionário de acordes.",
    coverAlt:
      "Três telas do Violão Quest no celular: o mapa de fases do mundo dos primeiros acordes, um exercício de levada com setas e a aula do acorde de Sol maior no braço do violão.",
    galleryAlt: [],
    challenge:
      "Quem aprende violão sozinho desiste cedo: vídeo longo, pouco retorno sobre o que está certo e nenhum hábito diário. A ideia foi transformar a trilha de estudo em fases curtas, com retorno imediato a cada exercício.",
    solution:
      "App em React Native e Expo, com uma base de código para Android, iOS e web. São 150 exercícios em seis formatos: explicação, pergunta, treino de ouvido, montar o acorde no braço, encontrar a nota e tocar a levada no tempo, com cada batida avaliada. Vidas, combo, estrelas, XP e sequência diária mantêm o hábito. Os 42 sons do app são sintetizados por um script próprio, sem gravações. A assinatura usa RevenueCat atrás de uma porta de cobrança.",
    contribution:
      "Projeto individual: game design, trilha pedagógica, diagramas do braço em SVG, síntese de áudio, arquitetura, interface, monetização, páginas legais e publicação.",
    outcomes: [
      "Versão web publicada na Vercel e APK Android gerado pelo GitHub Actions.",
      "Dicionário com 27 acordes tocáveis, afinador de referência e metrônomo.",
      "Modelo grátis e Premium com teste de 7 dias, preparado para a Play Store.",
    ],
  },
  "lazuli-arcade": {
    title: "Lazuli Arcade",
    summary:
      "Arcade de jogos casuais para o celular, com lobby e dois jogos originais: Lazuli Blocks, um block puzzle de gemas, e Empilha, um duelo de pilhas contra um oponente em tempo real.",
    coverAlt:
      "Três telas do Lazuli Arcade no celular: o lobby com os cards dos jogos, uma jogada do Lazuli Blocks virando moedas e um duelo do Empilha limpando dez peças.",
    galleryAlt: [
      "Três telas do Empilha: partida no tema escuro com pilhas altas no tabuleiro isométrico, as regras em Como jogar e a tela de vitória com o placar final.",
    ],
    challenge:
      "Criar jogos casuais com cara de aplicativo nativo, rodando no navegador do celular, e organizar o projeto para crescer: cada jogo novo precisava entrar sem mexer nos outros nem pesar o carregamento inicial.",
    solution:
      "Um shell em React com lobby, rotas por hash e um registro de jogos: cada jogo implementa um mesmo contrato, é carregado sob demanda e salva o progresso no próprio espaço do localStorage. As regras são TypeScript puro e determinístico (gerador aleatório com seed), em camadas de domínio, aplicação, infraestrutura e interface. No Empilha, cada jogada vira uma sequência de fusões e limpezas que a interface anima peça por peça, e o oponente joga o próprio tabuleiro com as mesmas regras. O tabuleiro isométrico é feito só com CSS, e o arrastar usa Pointer Events fora do ciclo de renderização do React.",
    contribution:
      "Projeto individual: game design dos dois jogos, mascote e ícones em SVG, arquitetura, interface, efeitos sonoros sintetizados com Web Audio, testes e publicação. Jogos, personagens e código originais, com todos os direitos reservados.",
    outcomes: [
      "Dois jogos publicados no GitHub Pages como PWA instalável, que também funciona offline.",
      "125 testes automatizados de regras, saves e navegação, rodando no CI antes de cada deploy.",
      "Jogável por toque, mouse e teclado, com narração para leitores de tela, temas claro e escuro e movimento reduzido.",
      "Um jogo novo entra com um arquivo de definição e uma linha no registro.",
    ],
  },
  "logiflow-3d": {
    title: "LogiFlow 3D",
    summary:
      "Centro de distribuição interativo em 3D para simular decisões operacionais, com indicadores e cenários comparáveis.",
    coverAlt: "Tela do LogiFlow 3D com indicadores de estoque e fluxo e a maquete isométrica do centro logístico.",
    galleryAlt: [],
    challenge:
      "Tabelas isoladas nem sempre mostram onde um gargalo acontece. A proposta foi ligar uma representação espacial de um centro logístico a indicadores e cenários que possam ser comparados, como pico de demanda e doca bloqueada.",
    solution:
      "Cena isométrica procedural em React Three Fiber com armazéns, docas, caminhões e empilhadeiras selecionáveis, acompanhamento de cargas em cinco etapas e indicadores derivados das mesmas funções de domínio. As regras ficam em camadas inspiradas em Clean Architecture, sem dependência de React.",
    contribution:
      "Projeto individual de portfólio: concepção, modelagem do domínio, interface, cena 3D, testes e publicação. É uma prova de conceito visual, sem conexão com instalações reais.",
    outcomes: [
      "Demonstração publicada no GitHub Pages com pipeline de CI.",
      "Atalhos de teclado, seleção de setores por botões HTML acessíveis e preferência de movimento reduzido.",
      "Fallback para quando o navegador não oferece WebGL.",
    ],
  },
  "visionstock-ai": {
    title: "VisionStock",
    summary:
      "Prova de conceito de catálogo para e-commerce: da foto do produto ao cadastro preenchido por IA, estoque endereçado em 3D, vitrine e relatórios XML.",
    coverAlt: "Tela de cadastro do VisionStock com área para enviar foto ou vídeo do produto e formulário preenchido pela IA.",
    galleryAlt: [],
    challenge:
      "Cadastrar produtos é repetitivo: título, descrição, categoria, atributos, estoque e publicação em canais diferentes. O objetivo foi reduzir esse trabalho manual sem perder o controle humano sobre o que é publicado.",
    solution:
      "Um modelo de visão preenche o cadastro a partir de foto ou de um vídeo curto, cujos quadros são extraídos no navegador. O fluxo segue para um armazém 3D com arrastar e soltar, um quadro de publicação com requisitos por etapa e exportações em XML, CSV e JSON. A saída do modelo é tratada como entrada não confiável e validada com Zod.",
    contribution:
      "Projeto individual: arquitetura em camadas (domínio, casos de uso, infraestrutura), integração com provedores de visão por meio de uma porta substituível, interface, testes do domínio e deploy.",
    outcomes: [
      "Demonstração publicada na Vercel.",
      "Regras de negócio testadas sem renderizar a interface.",
      "Provedor de IA intercambiável (Gemini ou Anthropic) atrás de uma mesma interface.",
    ],
  },
  "gemini-beyond-prompts": {
    title: "Gemini Beyond Prompts",
    summary:
      "Protótipo de painel de IA que reúne chat com o Google Gemini e telas de análise de documentos (RAG) e de agentes em uma única interface.",
    coverAlt: "Tela inicial do Gemini Beyond Prompts com os módulos de chat, análise de documentos e assistente.",
    galleryAlt: [],
    challenge:
      "Explorar como recursos de IA generativa vão além de um campo de prompt: conversa com contexto, busca semântica em documentos próprios e tarefas executadas por agentes.",
    solution:
      "Aplicação em React, Vite e TypeScript com três módulos: chat com o Google Gemini, que mantém o contexto da conversa; uma biblioteca de documentos no estilo RAG; e um assistente com agentes de pesquisa, planejamento e execução inspirados no LangGraph. O chat chama a API de verdade; a análise de documentos e os agentes são protótipos de interface com processamento simulado, e o banco da versão completa (Supabase com pgvector) já está modelado.",
    contribution: "Projeto individual de estudo: interface, integração com a API do Gemini e organização dos módulos.",
    outcomes: [
      "Demonstração publicada na Vercel.",
      "Chat funcional com a API do Gemini, usando a chave do próprio visitante.",
      "Banco modelado no Supabase com pgvector para a próxima etapa: a busca semântica.",
    ],
  },
  "fnaf-web": {
    title: "Five Nights at Freddy's Web",
    summary:
      "Remaster no navegador de um projeto de fã do clássico de terror, com motor de jogo novo, testes automatizados e deploy contínuo.",
    coverAlt: "Menu do Five Nights at Freddy's Web com Freddy, Bonnie, Chica e Foxy e o botão Começar.",
    galleryAlt: [],
    challenge:
      "O projeto de fã original (Wendell de Sousa, 2021) não rodava mais com o Node atual e tinha falhas de estado: timers que nunca eram limpos, animatrônicos que ignoravam o que acontecia e telas que não atualizavam.",
    solution:
      "Migração para Vite 6 e React 18 e um motor de jogo novo baseado em ticks, sem setTimeout, no lugar dos reducers do Redux e dos timers soltos: ele pode ser pausado, reiniciado e testado de forma determinística. O comportamento ficou mais fiel ao original: rotas aleatórias, dificuldade crescente, blecaute em três fases.",
    contribution:
      "Remaster individual: diagnóstico e correção dos bugs, reescrita do motor, 20 testes automatizados com Vitest, acessibilidade (teclado, aria-label, movimento reduzido) e deploy automático no GitHub Pages. Five Nights at Freddy's © Scott Cawthon; projeto de fã, sem fins lucrativos.",
    outcomes: [
      "Jogo publicado no GitHub Pages, com deploy a cada push.",
      "Motor testável com 20 testes automatizados.",
      "Pausa automática ao trocar de aba, progresso salvo e atalhos de teclado.",
    ],
  },
  "upbeats-karaoke-player": {
    title: "UP! BEATS Karaokê",
    summary:
      "Karaokê que roda no navegador: letra sincronizada, remoção da voz original em tempo real e microfone com eco, tudo processado no próprio aparelho.",
    coverAlt: "Modo karaokê do UP! BEATS com a voz original removida, os controles de voz e de microfone, o visualizador de áudio e a letra sincronizada preenchendo a linha cantada.",
    galleryAlt: [],
    challenge:
      "Fazer karaokê de verdade sem servidor de áudio: tirar a voz de músicas comuns, mostrar a letra no tempo certo e deixar a pessoa ouvir a própria voz junto, sem atraso nem microfonia, em qualquer navegador.",
    solution:
      "Um único grafo da Web Audio API mistura música e microfone. A voz sai pela diferença entre os canais esquerdo e direito, e grave e brilho voltam por filtros em cascata fora da faixa vocal, com controle contínuo entre Original, Guia e Karaokê. As letras vêm sincronizadas do LRCLIB e podem ser calibradas tocando na linha cantada, com o ajuste salvo por música. O microfone tem compressor, eco e dois modos: caixas de som (com cancelamento de eco) e fones.",
    contribution:
      "Projeto pessoal: motor de áudio, integração com as APIs do iTunes (busca e prévias) e do LRCLIB (letras), calibração da letra, reprodução de arquivos do próprio aparelho, interface em três idiomas e deploy automático no GitHub Pages.",
    outcomes: [
      "Publicado no GitHub Pages, com deploy a cada push.",
      "Remoção de voz e microfone processados no navegador, sem servidor.",
      "Interface em português, inglês e espanhol.",
    ],
  },
  "manor-escape": {
    title: "Manor Escape",
    summary:
      "Escape room vitoriano jogável no navegador, com quatro enigmas encadeados e um cofre interativo em 3D.",
    coverAlt: "Enigma do relógio de pêndulo no Manor Escape, com o mostrador em algarismos romanos, o ajuste de horas e minutos e o botão de dica.",
    galleryAlt: [],
    challenge:
      "Modelar um jogo com fluxo não linear, temporizador, dicas e progresso salvo sem espalhar regras pela interface.",
    solution:
      "Fluxo do jogo em uma máquina de estados XState, estado de interface em Zustand com persistência, cofre 3D em React Three Fiber e enigmas validados por funções puras, tudo organizado em Clean Architecture.",
    contribution: "Projeto individual de estudo: arquitetura, interface, cena 3D, testes unitários e um walkthrough E2E completo com Playwright.",
    outcomes: ["Jogo publicado no GitHub Pages.", "Recarregar a página não apaga o progresso da partida."],
  },
  "escudo-cidadao": {
    title: "Escudo Cidadão",
    summary: "Aplicação B2C de cibersegurança para ajudar o cidadão a se proteger de fraudes digitais.",
    coverAlt: "Painel do Escudo Cidadão com score de segurança e verificação de links em tema escuro.",
    galleryAlt: [],
    challenge: "Tornar recursos de proteção contra golpes, como a verificação de links suspeitos, acessíveis a quem não é técnico.",
    solution:
      "Interface em React, TypeScript e Material UI com painel de score de segurança, verificação de links e monitoramento, consumindo uma API Node.js e Express dedicada.",
    contribution: "Projeto individual: frontend completo, API em Node.js e publicação no Netlify (frontend) e no Render (API).",
    outcomes: ["Aplicação publicada e acessível.", "Configuração por ambiente para alternar entre a API local e a de produção."],
  },
  "aster-ct": {
    title: "Aster Centro Terapêutico",
    summary: "Site institucional para uma clínica terapêutica, com blog, contato e cuidados de SEO e LGPD.",
    coverAlt: "Página inicial do site do Aster Centro Terapêutico.",
    galleryAlt: [],
    challenge: "Apresentar a clínica e os seus serviços de forma acolhedora e facilitar o contato de pacientes e familiares.",
    solution:
      "Landing page responsiva com tema claro e escuro, galeria da estrutura, blog com páginas de artigo e compartilhamento, formulário de contato, banner de consentimento de cookies, sitemap e metadados Open Graph.",
    contribution: "Desenvolvimento do site completo, do layout à publicação.",
    outcomes: ["Site publicado no GitHub Pages.", "Sitemap, robots e Open Graph configurados para busca e compartilhamento."],
  },
  "helios-lab": {
    title: "HELIOS Lab",
    summary:
      "Protótipo jogável de suspense e terror em câmera fixa, em que os puzzles são sistemas físicos reais simulados no navegador.",
    coverAlt: "Console do pêndulo duplo no HELIOS Lab, com a trajetória caótica em tela verde, a telemetria de energia e frequência e três mostradores.",
    galleryAlt: [],
    challenge:
      "Criar puzzles que dependem de física de verdade, como um pêndulo duplo caótico e convecção de fluidos, sem engine de jogo e rodando bem no navegador.",
    solution:
      "Vite e TypeScript estrito sem dependências de execução: renderer próprio em Canvas 2D pseudo-3D, áudio 100% procedural com Web Audio e integradores numéricos (Runge-Kutta 4) isolados em uma camada de domínio pura, também usada em scripts de calibragem.",
    contribution:
      "Projeto individual de estudo: arquitetura em camadas, simulações físicas, renderer, áudio e scripts de playtest automatizados. O build final é um único arquivo HTML.",
    outcomes: ["Três sistemas físicos jogáveis: pêndulo duplo, centrífuga e placa de Galton.", "Domínio de física testável sem DOM nem Canvas."],
  },
  gascontrol: {
    title: "GasControl",
    summary: "Interface para gestão de consumo de gás em condomínios, com KPIs, gráficos, gasômetros e alertas.",
    coverAlt: "Dashboard do GasControl com indicadores de gasômetros, leituras e alertas e um gráfico de consumo.",
    galleryAlt: [],
    challenge: "Dar visibilidade ao consumo de gás e aos alertas de cada condomínio em uma interface simples de operar.",
    solution:
      "Dashboard em React e TypeScript com KPIs, gráfico de consumo diário, telas de gasômetros e alertas, rotas protegidas, menu lateral retrátil e tema claro, escuro ou do sistema.",
    contribution:
      "Projeto individual de frontend. Funciona com uma API simulada; a integração com o backend e os testes E2E são os próximos passos.",
    outcomes: ["Interface completa para todos os fluxos previstos, operando com dados simulados."],
  },
};
