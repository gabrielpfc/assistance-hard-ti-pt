/**
 * ============================================================
 *  ASSISTANCE HARD TI — PORTUGAL (LISBOA E PORTO)
 *  Arquivo central de conteúdo do site.
 *
 *  Altere APENAS este arquivo para mudar textos, serviços,
 *  links, contatos e imagens. Depois basta:
 *    git commit -am "atualização" && git push
 *  O deploy na Vercel acontece automaticamente.
 * ============================================================
 */

export const siteContent = {
  // --- Identidade ---
  brand: "Assistance Hard TI",
  brandSuffix: "Portugal",
  tagline: "Desenvolvimento de Software",
  country: "Portugal",

  // --- Contato ---
  contact: {
    email: "contato@assistancehardti.com.br",
    // Email temporário usado na criação do site PT (removido quando o oficial foi publicado):
    // "gpapa.contato@gmail.com"
    // Preencha com o número oficial de WhatsApp quando disponível.
    // Exemplo: "https://wa.me/351XXXXXXXXX"
    // Deixe vazio ("") para que os botões levem ao formulário/e-mail.
    whatsappUrl: "",
    phone: "+55 41 99849-4651",
    parentSite: "https://www.assistancehardti.com.br",
    parentSiteLabel: "Assistance Hard TI Brasil",
  },

  // --- Escritórios / Localizações (dados oficiais da matriz) ---
  locations: {
    lisbon: "Rua Fialho de Almeida, Lisboa, Portugal",
    orlando: "W Pine St Ste 300, Orlando, FL, Estados Unidos",
    curitiba: "Rua Francisco Rocha, bairro Batel, Curitiba – Paraná, Brasil",
    note: "Atendimento presencial mediante agendamento prévio.",
  },

  // --- Pessoas ---
  team: {
    brazilDirector: {
      name: "Wellington",
      role: "Diretor da Assistance Hard TI Brasil",
    },
    portugalEngineer: {
      name: "Gabriel",
      role: "Engenheiro Fullstack · Base operacional em Lisboa",
    },
  },

  // --- Atendimento ---
  presence: {
    cities: ["Lisboa", "Porto", "Todo Portugal", "Internacional"],
    meetingLocation: "Coworking SBA Lisboa",
    meetingNote:
      "Reuniões presenciais em sala reservada no coworking SBA Lisboa, para alinhamento e fechamento de contratos. Para o Porto, restante de Portugal e Europa, reuniões online via Google Meet.",
    fiscalNote:
      "Faturamento totalmente regularizado em Portugal, com emissão legal de recibos e faturas locais — sem burocracia tributária internacional para o cliente português.",
  },

  // --- Badges do Hero ---
  heroBadges: ["Lisboa & Porto", "Faturamento Regularizado", "Contratação por Projeto"],

  // --- Navbar ---
  nav: [
    { label: "Soluções", href: "#solucoes" },
    { label: "Lisboa & Porto", href: "#presenca" },
    { label: "Stack Tecnológica", href: "#stack" },
    { label: "Como Trabalhamos", href: "#processo" },
    { label: "Contato", href: "#contato" },
  ],

  // --- Hero ---
  hero: {
    title: "Websites, Sistemas Web Sob Medida e Aplicativos Mobile",
    highlight: "para empresas em Lisboa, Porto e todo Portugal",
    subtitle:
      "Extensão europeia da Assistance Hard TI Brasil. Transformamos a sua ideia em software profissional, com desenvolvimento ágil, comunicação direta e entregas que podem ser acompanhadas em tempo real.",
    primaryCta: { label: "Solicitar Orçamento", href: "#contato" },
    secondaryCta: { label: "Ver Soluções", href: "#solucoes" },
    image: "/images/hero-ecossistema.webp",
    imageAlt:
      "Ecossistema digital com sites, dashboards e aplicativos mobile conectados",
  },

  // --- Soluções / Serviços ---
  solutionsIntro: {
    title: "Soluções Digitais Completas",
    subtitle:
      "Do website institucional ao sistema corporativo, do aplicativo mobile à infraestrutura cloud — tudo o que a sua empresa precisa, com um único parceiro.",
  },
  services: [
    {
      id: "websites",
      title: "Websites Institucionais & Landing Pages",
      description:
        "Design responsivo, alta performance e foco em conversão. O cartão de visita digital da sua empresa, otimizado para aparecer bem no Google.",
      image: "/images/hero-ecossistema.webp",
      imageAlt: "Website institucional e landing pages em vários dispositivos",
      features: ["Design responsivo", "SEO técnico", "Performance otimizada"],
    },
    {
      id: "sistemas",
      title: "Sistemas Web Sob Medida & Dashboards",
      description:
        "Painéis de gestão, portais corporativos e automação de processos. Software construído exatamente para a operação do seu negócio.",
      image: "/images/sistemas-dashboard.webp",
      imageAlt: "Dashboard SaaS com gráficos e painéis de gestão",
      features: ["Portais corporativos", "Automação de processos", "Painéis de gestão"],
    },
    {
      id: "mobile",
      title: "Aplicativos Mobile (Android & iOS)",
      description:
        "Desenvolvimento com React Native — uma base sólida de código para as duas plataformas, com qualidade nativa e custos otimizados.",
      image: "/images/mobile-apps.webp",
      imageAlt: "Dois smartphones com aplicativos mobile Android e iOS",
      features: ["React Native", "Android & iOS", "Publicação nas lojas"],
    },
    {
      id: "apis",
      title: "APIs, Integrações & Backend Corporativo",
      description:
        "Arquitetura escalável em Node.js, Java e Python. Conectamos os seus sistemas, integramos plataformas e sustentamos operações críticas.",
      image: "/images/arquitetura-apis.webp",
      imageAlt: "Arquitetura modular de APIs e sistemas conectados",
      features: ["Node.js, Java e Python", "Integrações corporativas", "Arquitetura escalável"],
    },
    {
      id: "cloud",
      title: "Infraestrutura Cloud AWS & Servidores Linux/FreeBSD",
      description:
        "Hospedagem de alta disponibilidade com AWS, Debian Linux e FreeBSD Server. Monitoramento, segurança e escalabilidade para o seu sistema.",
      image: "/images/cloud-servidores.webp",
      imageAlt: "Infraestrutura cloud com servidores de alta disponibilidade",
      features: ["AWS", "Debian Linux", "FreeBSD Server"],
    },
  ],

  // --- Presença Internacional & Atendimento Local ---
  presenceSection: {
    title: "Presença Internacional, Atendimento Local",
    subtitle:
      "A experiência consolidada da Assistance Hard TI Brasil, aplicada ao mercado português com proximidade e transparência total.",
    bridgeTitle: "Ponte tecnológica Brasil ↔ Portugal",
    bridgeText:
      "Projetos liderados a partir de Lisboa, atendendo clientes em Lisboa, Porto, todo o Portugal e internacionalmente — com a maturidade de engenharia da matriz brasileira.",
    meetingTitle: "Reuniões presenciais em Lisboa",
    images: {
      map: "/images/mapa-global.webp",
      mapAlt: "Mapa global conectando Brasil, Portugal e Europa",
      workspace: "/images/dev-workspace.webp",
      workspaceAlt: "Desenvolvedor fullstack no workspace em Lisboa",
    },
    fiscalTitle: "Transparência fiscal em Portugal",
  },

  // --- Stack Tecnológica ---
  stackSection: {
    title: "Stack Tecnológica",
    subtitle:
      "Tecnologias modernas e comprovadas, escolhidas para entregar estabilidade, velocidade e facilidade de manutenção.",
    coreTitle: "Núcleo principal — Web & Mobile",
    coreDescription:
      "Base tecnológica dos projetos web e mobile da Assistance Hard TI.",
    core: ["JavaScript", "TypeScript", "React", "React Native", "Node.js"],
    complementTitle: "Engenharia & Infraestrutura",
    complementDescription:
      "Capacidade complementar para projetos corporativos e de infraestrutura.",
    complement: ["Java", "Python", "MySQL", "AWS", "Debian Linux", "FreeBSD"],
  },

  // --- Como Trabalhamos ---
  processSection: {
    title: "Como Trabalhamos",
    subtitle:
      "Um processo claro, do primeiro contacto à entrega em produção — com pagamento ágil por projeto desenvolvido.",
    steps: [
      {
        number: 1,
        title: "Reunião de Alinhamento",
        description:
          "Presencial em sala reservada no coworking SBA Lisboa, ou online via Google Meet para o Porto e restante da Europa. Entendemos o seu negócio e os seus objetivos.",
      },
      {
        number: 2,
        title: "Arquitetura & Proposta por Projeto",
        description:
          "Definimos a solução técnica ideal e apresentamos uma proposta transparente, com escopo, prazos e investimento claros.",
      },
      {
        number: 3,
        title: "Desenvolvimento Ágil",
        description:
          "Sprints curtas com entregas acompanháveis. Você acompanha o progresso do projeto em tempo real, sem surpresas.",
      },
      {
        number: 4,
        title: "Publicação, Infraestrutura & Faturamento Regularizado",
        description:
          "Colocamos o sistema em produção com infraestrutura robusta e emitimos faturas legalmente regularizadas em Portugal.",
      },
    ],
  },

  // --- Contato ---
  contactSection: {
    title: "Peça o seu Orçamento",
    subtitle:
      "Conte-nos sobre o seu projeto. Respondemos com uma proposta clara, sem compromisso e sem burocracia.",
    formNote:
      "O formulário abre o seu cliente de e-mail com a mensagem já estruturada. Prefere falar direto? Copie o e-mail e escreva à vontade.",
    copyEmailFeedback: "E-mail copiado!",
    projectTypes: ["Website", "Sistema Web", "App Mobile", "API/Cloud"],
    cities: ["Lisboa", "Porto", "Outro"],
  },

  // --- Rodapé ---
  footer: {
    summary:
      "Assistance Hard TI — Brasil & Portugal. Desenvolvimento de websites, sistemas web sob medida, aplicativos mobile e infraestrutura cloud, com atendimento local em Lisboa e Porto.",
    copyrightOwner: "Assistance Hard TI",
  },
};