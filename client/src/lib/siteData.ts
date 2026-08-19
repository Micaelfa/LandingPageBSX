/** Corporate editorial dark: shared content and assets for the maintainable BSX landing page. */
import {
  BarChart3,
  Bot,
  CircleDashed,
  PenTool,
  Rocket,
  Share2,
  type LucideIcon,
} from "lucide-react";

export const whatsappLink =
  "https://wa.me/5511943424395?text=Olá%2C%20vim%20pelo%20site%20da%20BSX%20Marketing%20e%20gostaria%20de%20falar%20com%20a%20equipe.";

export const navigation = [
  ["Home", "#home"],
  ["Soluções", "#solucoes"],
  ["Sobre a BSX", "#sobre"],
  ["Clientes", "#clientes"],
  ["Blog", "#conteudo"],
  ["Contato", "#contato"],
] as const;

export type SolutionCard = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

export const solutionCards: SolutionCard[] = [
  {
    title: "Tráfego Pago e Performance",
    icon: BarChart3,
    items: [
      "Google Ads",
      "Meta Ads",
      "Campanhas locais",
      "Captação de leads",
      "Análise de performance",
    ],
  },
  {
    title: "Branding e Identidade Visual",
    icon: PenTool,
    items: [
      "Criação de marca e Logotipo",
      "Manual da marca",
      "Posicionamento digital",
    ],
  },
  {
    title: "Site",
    icon: CircleDashed,
    items: [
      "Sites institucionais",
      "Landing pages",
      "Copy para web",
      "UX/UI Design",
      "Otimização e SEO",
    ],
  },
  {
    title: "Social Media Estratégico",
    icon: Share2,
    items: [
      "Calendário editorial",
      "Criação de posts",
      "Roteiros para conteúdo",
    ],
  },
  {
    title: "CRM, WhatsApp e Automação",
    icon: Bot,
    items: [
      "Funis de atendimento",
      "Mensagens automáticas",
      "WhatsApp Business/ API",
      "CRM comercial",
      "Follow-up estratégico",
    ],
  },
  {
    title: "Educação",
    icon: Rocket,
    items: [
      "Mentorias de conversão",
      "Mentorias de agendamento",
      "Mentorias de vendas",
      "Consultoria em gestão",
      "Sucesso do Cliente",
    ],
  },
];

export const clientLogos = [
  ["Cartão de TODOS", "/manus-storage/cliente-cartao-de-todos_69e893b0.webp"],
  ["CDI Piraporinha", "/manus-storage/cliente-cdi-piraporinha_b5e419e3.webp"],
  ["AmorSaúde", "/manus-storage/cliente-amor-saude_ace4fb25.webp"],
  [
    "Essencial Estética",
    "/manus-storage/cliente-essencial-estetica_e066c2e3.webp",
  ],
  ["Grupo Evaristo", "/manus-storage/cliente-evaristo_16a3f396.webp"],
  ["Eunice Chaves", "/manus-storage/cliente-eunice_c5033d4d.webp"],
] as const;

export const articles = [
  {
    category: "MARKETING PARA SAÚDE",
    title: "Como atrair pacientes particulares com previsibilidade",
    readTime: "6 min de leitura",
    image: "/manus-storage/artigo-pacientes_eb867e3e.webp",
    href: "https://bsxmarketing.com.br/como-atrair-pacientes-particulares-com-previsibilidade/",
  },
  {
    category: "TRÁFEGO PAGO",
    title: "Tráfego pago para clínicas: como investir com inteligência",
    readTime: "5 min de leitura",
    image: "/manus-storage/artigo-trafego_994f453a.webp",
    href: "https://bsxmarketing.com.br/trafego-pago-para-clinicas-como-investir-com-inteligencia/",
  },
  {
    category: "BRANDING",
    title: "Marca forte, agenda cheia: o poder do posicionamento",
    readTime: "4 min de leitura",
    image: "/manus-storage/artigo-branding_13a2a85d.png",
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
