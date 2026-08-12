/**
 * Texto jurídico herdado do site original, preservado na íntegra:
 * é conteúdo substantivo do escritório, não copy de marketing.
 * Só foram corrigidos erros de digitação evidentes.
 */

export type Area = {
  id: string;
  titulo: string;
  paragrafos: string[];
  lista?: string[];
  imagem?: { src: string; alt: string; largura: number; altura: number };
};

/** A especialidade: recebe imagem e profundidade. */
export const areasFamilia: Area[] = [
  {
    id: "guarda",
    titulo: "Guarda e regulamentação de visitas",
    paragrafos: [
      "Na Ação de Divórcio ou Dissolução de União Estável, quando o casal possui filhos menores, será determinada a guarda do menor, podendo ser guarda unilateral ou compartilhada.",
      "A regulamentação de visitas é o direito de convivência para quem não é detentor da guarda do menor.",
    ],
    imagem: {
      src: "/images/areas/familia.jpg",
      alt: "Mãe e filho conversando",
      largura: 850,
      altura: 600,
    },
  },
  {
    id: "pensao",
    titulo: "Pensão alimentícia",
    paragrafos: [
      "Nos casos em que um dos genitores possui a guarda do menor, cabe ao outro contribuir com seu sustento por meio de pensão alimentícia patrocinada mensalmente.",
      "A verba alimentar inclui gastos com alimentação, habitação, assistência médica, vestuário, educação, cultura e lazer, bem como gastos com farmácia, vestuário escolar e provisão de livros educativos, entre outros.",
      "A fixação do quantum alimentício é calculada visando viabilizar ao menor uma vida digna, compatível com a sua condição social, em conformidade com a possibilidade do genitor em atender ao encargo. Ou seja, é feita a ponderação entre a necessidade de quem pleiteia e a capacidade contributiva de quem presta.",
      "Miranda Advogadas Associadas sabe que a pensão alimentícia é um direito irrenunciável e buscará junto a você o valor almejado, considerando a realidade financeira do seu filho e a possibilidade do genitor.",
    ],
  },
  {
    id: "medidas-protetivas",
    titulo: "Medidas protetivas",
    paragrafos: [
      "Os índices de violência doméstica no Brasil crescem a cada ano, em especial contra o sexo feminino, onde o percentual é de 86%.",
      "A fim de cessar as agressões cometidas, as vítimas devem buscar medidas protetivas. As medidas protetivas tratam de ordens judiciais concedidas com a finalidade de proteger a cidadã que esteja em situação de risco, perigo ou vulnerabilidade.",
      "Miranda Advogadas Associadas irá orientar e acompanhar durante todo o processo, promovendo as medidas judiciais.",
    ],
    imagem: {
      src: "/images/areas/medidas-protetivas.jpg",
      alt: "Três mulheres reunidas em torno de uma mesa",
      largura: 850,
      altura: 616,
    },
  },
  {
    id: "divorcio",
    titulo: "Divórcio",
    paragrafos: [
      "O casamento pode se dissolver por duas formas: morte ou divórcio.",
      "No divórcio, a dissolução do casamento ou da união estável pode ser consensual ou litigiosa.",
      "Miranda Advogadas Associadas possui uma equipe preparada para auxiliá-la nessa decisão tão importante.",
    ],
    imagem: {
      src: "/images/areas/divorcio.jpg",
      alt: "Alianças de casamento sobre documentos",
      largura: 850,
      altura: 600,
    },
  },
  {
    id: "sucessoes",
    titulo: "Sucessões, inventário e testamento",
    paragrafos: [
      "A morte de algum parente traz à família luto e preocupação com a transmissão da herança do falecido.",
      "Aberta a sucessão, a herança se transmite desde logo aos herdeiros legítimos e testamentários, ainda que os bens permaneçam no nome do falecido no Registro de Imóveis, havendo a necessidade de proceder ao inventário.",
      "Miranda Advogadas Associadas concilia e organiza a partilha do patrimônio entre os herdeiros.",
      "Além do inventário, auxiliamos você a elaborar um testamento que assegure que sua vontade seja devidamente respeitada, afastando as hipóteses de nulidade que inviabilizem a sucessão.",
    ],
    imagem: {
      src: "/images/areas/sucessoes.jpg",
      alt: "Documentos de inventário sobre uma mesa",
      largura: 990,
      altura: 660,
    },
  },
];

/** Atendidas pelo escritório, mas fora da especialidade. Tratamento compacto. */
export const outrasAreas: Area[] = [
  {
    id: "contratos",
    titulo: "Contratos",
    paragrafos: [
      "Os contratos nada mais são do que um acordo de vontades que visa criar, modificar ou extinguir algum direito. Ao levar essa definição em conta, percebemos que quase tudo ao nosso redor poderia ser objeto de um contrato.",
      "Por conta disso, é importante que o advogado faça uma análise de todas as cláusulas contratuais, estabelecendo e atendendo as peculiaridades de cada instrumento legal proposto.",
    ],
  },
  {
    id: "trabalhista",
    titulo: "Trabalhista empresarial",
    paragrafos: ["Prestamos completa assessoria jurídica no âmbito trabalhista empresarial:"],
    lista: [
      "Análise e elaboração de contratos trabalhistas, avaliando os riscos jurídicos com base na legislação trabalhista;",
      "Consultoria e elaboração de pareceres, analisando a solução mais vantajosa para a empresa, com estudo e implantação de rotinas operacionais fundamentadas na legislação e no posicionamento jurisprudencial atual, com vistas a evitar demandas neste setor;",
      "Defesa em ações trabalhistas, da primeira instância até os Tribunais Superiores, e em ações indenizatórias decorrentes de acidente de trabalho ou doenças ocupacionais.",
    ],
  },
  {
    id: "administrativo",
    titulo: "Administrativo",
    paragrafos: [
      "Atuamos na elaboração, formatação e implementação de projetos de infraestrutura em regime de exploração de serviços da Administração Pública, com destaque para Concessões e Parcerias Público-Privadas (PPPs), seja no setor rodoviário, do transporte, do saneamento básico ou da construção civil.",
      "Atuamos também na participação e assessoria em processo licitatório:",
    ],
    lista: [
      "Esclarecimentos e impugnações aos editais de licitação",
      "Defesa prévia e recursos administrativos",
      "Acompanhamento e elaboração de aditivos contratuais",
      "Reequilíbrio econômico-financeiro de contratos",
      "Ações judiciais (mandado de segurança, ação de cobrança, ação de anulação de ato administrativo, entre outras)",
    ],
  },
];
