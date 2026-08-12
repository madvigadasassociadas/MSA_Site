/**
 * Estrutura das áreas de atuação, ditada pela própria Gláucia.
 * O texto jurídico longo herdado do site antigo foi retirado a pedido dela:
 * o que ficou é uma frase de enquadramento por área mais a lista do que atende.
 */
export type Area = {
  id: string;
  titulo: string;
  intro: string;
  itens: string[];
  imagem: { src: string; alt: string; largura: number; altura: number };
};

export const areas: Area[] = [
  {
    id: "familia",
    titulo: "Direito de Família",
    intro:
      "Orientação e atuação jurídica em questões familiares, buscando soluções seguras e adequadas para cada situação.",
    itens: [
      "Divórcio",
      "Dissolução de união estável",
      "Partilha de bens",
      "Pensão alimentícia",
      "Guarda e convivência",
      "Medidas protetivas",
    ],
    imagem: {
      src: "/images/areas/familia.jpg",
      alt: "Mãe e filho conversando",
      largura: 850,
      altura: 600,
    },
  },
  {
    id: "sucessoes",
    titulo: "Direito das Sucessões",
    intro:
      "Assessoria jurídica para organização e transmissão do patrimônio, de forma segura e adequada à realidade de cada família.",
    itens: [
      "Inventário judicial e extrajudicial",
      "Testamentos",
      "Planejamento sucessório",
    ],
    imagem: {
      src: "/images/areas/sucessoes.jpg",
      alt: "Documentos de inventário sobre uma mesa",
      largura: 990,
      altura: 660,
    },
  },
  {
    id: "empresarial",
    titulo: "Direito Empresarial",
    intro:
      "Assessoria jurídica voltada às necessidades de empresários e empresas, tanto na prevenção de problemas quanto na defesa de seus interesses.",
    itens: [
      "Elaboração, análise e revisão de contratos",
      "Acordos de sócios",
      "Cobrança e recuperação de créditos",
      "Execuções",
      "Planejamento e sucessão empresarial",
      "Consultoria e assessoria jurídica empresarial",
      "Consultoria preventiva trabalhista",
      "Defesa empresarial em demandas trabalhistas",
    ],
    imagem: {
      src: "/images/areas/contratos.jpg",
      alt: "Duas pessoas revisando um contrato",
      largura: 791,
      altura: 528,
    },
  },
];
