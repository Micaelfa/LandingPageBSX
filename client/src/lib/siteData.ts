/** Corporate editorial dark: shared content and assets for the maintainable BSX landing page. */

/** Fonte de verdade do WhatsApp comercial — usada por todos os CTAs e pelo formulário. */
export const whatsappNumber = "5511943424395";

/** Monta um link wa.me codificando a mensagem uma única vez. */
export function buildWhatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappLink = buildWhatsappLink(
  "Olá, vim pelo site da BSX Marketing e gostaria de falar com a equipe."
);

export const navigation = [
  ["Home", "#home"],
  ["Soluções", "#solucoes"],
  ["Sobre a BSX", "#sobre"],
  ["Clientes", "#clientes"],
  ["Blog", "#conteudo"],
  ["Contato", "#contato"],
] as const;

export type Solution = {
  /** Usado no id da âncora e no evento de tracking. */
  id: string;
  /** Rótulo curto do índice 01–06. */
  label: string;
  /** Nome completo do serviço, preservado da versão anterior. */
  service: string;
  headline: string;
  summary: string;
  capabilities: string[];
};

export const solutions: Solution[] = [
  {
    id: "performance",
    label: "PERFORMANCE",
    service: "Tráfego Pago e Performance",
    headline: "Investimento precisa gerar oportunidade.",
    summary:
      "Campanhas construídas para alcançar quem já tem intenção, com leitura contínua dos dados para direcionar o orçamento onde ele realmente avança.",
    capabilities: [
      "Google Ads",
      "Meta Ads",
      "Campanhas locais",
      "Captação de leads",
      "Análise de performance",
    ],
  },
  {
    id: "branding",
    label: "BRANDING",
    service: "Branding e Identidade Visual",
    headline: "Antes de ser escolhido, seu negócio precisa ser entendido.",
    summary:
      "Marca, identidade e posicionamento organizados para que sua proposta seja compreendida em segundos — dentro e fora do digital.",
    capabilities: [
      "Criação de marca e Logotipo",
      "Manual da marca",
      "Posicionamento digital",
    ],
  },
  {
    id: "web",
    label: "WEB",
    service: "Site",
    headline: "A experiência digital precisa conduzir à decisão.",
    summary:
      "Sites e páginas tratados como caminho comercial: leitura clara, próximo passo evidente e base técnica preparada para busca.",
    capabilities: [
      "Sites institucionais",
      "Landing pages",
      "Copy para web",
      "UX/UI Design",
      "Otimização e SEO",
    ],
  },
  {
    id: "conteudo",
    label: "CONTEÚDO",
    service: "Social Media Estratégico",
    headline: "Conteúdo não é frequência. É posicionamento.",
    summary:
      "Calendário, criação e roteiros a serviço de uma mensagem consistente, em vez de publicações que apenas ocupam a agenda.",
    capabilities: [
      "Calendário editorial",
      "Criação de posts",
      "Roteiros para conteúdo",
    ],
  },
  {
    id: "crm",
    label: "CRM & AUTOMAÇÃO",
    service: "CRM, WhatsApp e Automação",
    headline: "Oportunidade sem processo vira desperdício.",
    summary:
      "Atendimento, automações e CRM organizados para que cada contato receba resposta, contexto e um próximo passo definido.",
    capabilities: [
      "Funis de atendimento",
      "Mensagens automáticas",
      "WhatsApp Business/ API",
      "CRM comercial",
      "Follow-up estratégico",
    ],
  },
  {
    id: "consultoria",
    label: "CONSULTORIA & MENTORIA",
    service: "Educação",
    headline: "Crescimento exige método, não apenas execução.",
    summary:
      "Mentorias e consultoria para que time, gestão e processo comercial sustentem aquilo que o marketing constrói.",
    capabilities: [
      "Mentorias de conversão",
      "Mentorias de agendamento",
      "Mentorias de vendas",
      "Consultoria em gestão",
      "Sucesso do Cliente",
    ],
  },
];

/** Jornada da WhySection: o que acontece depois que o lead chega. */
export type JourneyStage = {
  stage: string;
  note: string;
};

export const journeyStages: JourneyStage[] = [
  { stage: "ATENÇÃO", note: "Marketing gera atenção." },
  { stage: "LEAD", note: "Performance transforma atenção em oportunidade." },
  { stage: "ATENDIMENTO", note: "Operação transforma oportunidade em avanço." },
  {
    stage: "AGENDAMENTO",
    note: "Processo evita que o contato se perca no meio.",
  },
  {
    stage: "VENDA",
    note: "A decisão acontece com contexto, não com insistência.",
  },
  {
    stage: "RELACIONAMENTO",
    note: "Relacionamento amplia valor e recorrência.",
  },
];

export const clientLogos = [
  ["Cartão de TODOS", "/assets/clients/cartao-de-todos.webp"],
  ["CDI Piraporinha", "/assets/clients/cdi-piraporinha.webp"],
  ["AmorSaúde", "/assets/clients/amor-saude.webp"],
  ["Essencial Estética", "/assets/clients/essencial-estetica.webp"],
  ["Grupo Evaristo", "/assets/clients/grupo-evaristo.webp"],
  ["Eunice Chaves", "/assets/clients/eunice-chaves.webp"],
] as const;

export const articles = [
  {
    category: "MARKETING PARA SAÚDE",
    title: "Como atrair pacientes particulares com previsibilidade",
    readTime: "6 min de leitura",
    image: "/assets/blog/pacientes-particulares.webp",
    href: "https://bsxmarketing.com.br/como-atrair-pacientes-particulares-com-previsibilidade/",
  },
  {
    category: "TRÁFEGO PAGO",
    title: "Tráfego pago para clínicas: como investir com inteligência",
    readTime: "5 min de leitura",
    image: "/assets/blog/trafego-pago-clinicas.webp",
    href: "https://bsxmarketing.com.br/trafego-pago-para-clinicas-como-investir-com-inteligencia/",
  },
  {
    category: "BRANDING",
    title: "Marca forte, agenda cheia: o poder do posicionamento",
    readTime: "4 min de leitura",
    image: "/assets/blog/marca-forte-agenda-cheia.png",
    href: "https://bsxmarketing.com.br/marca-forte-agenda-cheia-o-poder-do-posicionamento/",
  },
] as const;

export const architectureSteps = [
  {
    label: "POSICIONAMENTO",
    title: "Clareza para ser escolhido antes de ser comparado.",
    copy: "Traduzimos o valor do seu negócio em uma marca, mensagem e presença que tornam sua proposta mais fácil de entender — e mais difícil de ignorar.",
    microcopy: "Marca • mensagem • experiência",
  },
  {
    label: "AQUISIÇÃO",
    title: "Atenção certa se transforma em demanda qualificada.",
    copy: "Conectamos mídia, conteúdo e páginas de conversão para atrair pessoas com contexto, intenção e maior potencial de avançar na jornada.",
    microcopy: "Mídia • conteúdo • conversão",
  },
  {
    label: "OPERAÇÃO",
    title: "Oportunidades bem conduzidas viram crescimento real.",
    copy: "Organizamos atendimento, relacionamento e acompanhamento para que cada contato encontre o próximo passo certo — sem depender de improviso.",
    microcopy: "CRM • atendimento • processo",
  },
] as const;
