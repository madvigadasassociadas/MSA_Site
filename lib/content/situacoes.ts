import { whatsappLink } from "@/lib/site";

/**
 * O eixo da home: o visitante se reconhece por SITUAÇÃO DE VIDA,
 * não pelo nome técnico da área. Cada linha já abre o WhatsApp
 * com o assunto preenchido, para ninguém travar no "o que eu escrevo?".
 */
export type Situacao = {
  titulo: string;
  detalhe: string;
  /** Área jurídica correspondente, mostrada discretamente */
  area: string;
  href: string;
};

const conversa = (assunto: string) =>
  whatsappLink(`Olá, Gláucia. Gostaria de falar sobre ${assunto}.`);

export const situacoes: Situacao[] = [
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
    detalhe:
      "Pedido, revisão do valor e cobrança de quem deixou de pagar.",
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
];
