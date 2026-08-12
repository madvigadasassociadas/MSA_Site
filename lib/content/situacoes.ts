import { whatsappLink } from "@/lib/site";

/**
 * O eixo da home: o visitante se reconhece por SITUAÇÃO DE VIDA,
 * não pelo nome técnico da área. Cada linha já abre o WhatsApp
 * com o assunto preenchido, para ninguém travar no "o que eu escrevo?".
 *
 * Os textos de introdução de cada grupo são da própria Gláucia.
 */
export type Situacao = {
  titulo: string;
  detalhe: string;
  /** Área jurídica correspondente, mostrada discretamente */
  area: string;
  href: string;
};

export type GrupoDeSituacoes = {
  id: string;
  titulo: string;
  intro: string;
  itens: Situacao[];
};

const conversa = (assunto: string) =>
  whatsappLink(`Olá, Gláucia. Gostaria de falar sobre ${assunto}.`);

export const gruposDeSituacoes: GrupoDeSituacoes[] = [
  {
    id: "familia",
    titulo: "Direito de Família",
    intro:
      "Atuo em questões como divórcio e dissolução de união estável, guarda, pensão alimentícia, medidas protetivas e inventários, buscando soluções jurídicas seguras para momentos que exigem cuidado, clareza e orientação.",
    itens: [
      {
        titulo: "Quero me separar ou me divorciar",
        detalhe:
          "Consensual ou litigioso, com ou sem filhos, com ou sem bens a partilhar.",
        area: "Divórcio",
        href: conversa("um divórcio"),
      },
      {
        titulo: "Estou em disputa pela guarda dos meus filhos",
        detalhe:
          "Guarda compartilhada ou unilateral e regulamentação do direito de convivência.",
        area: "Guarda e visitas",
        href: conversa("a guarda dos meus filhos"),
      },
      {
        titulo: "Preciso resolver a pensão alimentícia",
        detalhe: "Pedido, revisão do valor e cobrança de quem deixou de pagar.",
        area: "Alimentos",
        href: conversa("pensão alimentícia"),
      },
      {
        titulo: "Sofri violência doméstica",
        detalhe:
          "Medidas protetivas de urgência. Atendimento reservado e sem julgamento.",
        area: "Medidas protetivas",
        href: conversa("uma situação de violência doméstica"),
      },
      {
        titulo: "Perdi alguém da família e preciso resolver o inventário",
        detalhe:
          "Inventário, partilha de bens e testamento, em cartório ou na Justiça.",
        area: "Sucessões",
        href: conversa("um inventário"),
      },
      {
        titulo: "Vou casar ou morar junto",
        detalhe:
          "União estável, pacto antenupcial e escolha do regime de bens.",
        area: "União e casamento",
        href: conversa("união estável ou casamento"),
      },
    ],
  },
  {
    id: "empresarial",
    titulo: "Direito Empresarial",
    intro:
      "Presto assessoria a empresários, especialmente na análise e elaboração de contratos, cobranças e execuções, além da defesa de seus interesses em demandas judiciais e extrajudiciais. Assessoria jurídica empresarial completa.",
    itens: [
      {
        titulo: "Preciso de um contrato revisado ou elaborado",
        detalhe:
          "Análise de cláusulas e redação, com os riscos mapeados antes da assinatura.",
        area: "Contratos",
        href: conversa("um contrato da minha empresa"),
      },
      {
        titulo: "Um cliente não me pagou",
        detalhe:
          "Cobrança extrajudicial e execução de dívidas e títulos vencidos.",
        area: "Cobranças e execuções",
        href: conversa("uma cobrança da minha empresa"),
      },
      {
        titulo: "Minha empresa foi acionada na Justiça",
        detalhe:
          "Defesa dos interesses da empresa em demandas judiciais e extrajudiciais.",
        area: "Contencioso",
        href: conversa("uma demanda contra a minha empresa"),
      },
      {
        titulo: "Quero decidir com mais segurança no dia a dia",
        detalhe:
          "Assessoria contínua para prevenir riscos antes de eles virarem processo.",
        area: "Assessoria",
        href: conversa("assessoria jurídica para a minha empresa"),
      },
    ],
  },
];

/** Lista achatada, para quem precisa só dos itens (ex.: opções do formulário). */
export const situacoes: Situacao[] = gruposDeSituacoes.flatMap((g) => g.itens);
