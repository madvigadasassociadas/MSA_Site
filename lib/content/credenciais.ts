/**
 * Fonte única das credenciais da Gláucia, usada na home e na página Sobre.
 * O que ainda estiver como [PREENCHER] aparece destacado em rosa no site,
 * para não ir ao ar por engano.
 */
export type Credencial = { rotulo: string; valor: string };

export const credenciais: Credencial[] = [
  { rotulo: "Inscrição", valor: "OAB/PR 104.444" },
  { rotulo: "Graduação", valor: "Direito, FAE Curitiba" },
  { rotulo: "Pós-graduação", valor: "Direito Empresarial, FAE Curitiba" },
  {
    rotulo: "Atuação",
    valor: "Direito de Família/Sucessões e Direito Empresarial",
  },
];

/** Versão estendida da página Sobre. */
export const credenciaisCompletas: Credencial[] = [
  ...credenciais.slice(0, 3),
  { rotulo: "Associações", valor: "[PREENCHER: IBDFAM ou outras, se houver]" },
  {
    rotulo: "Atuação",
    valor: "Direito de Família/Sucessões e Direito Empresarial",
  },
];

export const pendente = (valor: string) => valor.includes("[PREENCHER");
