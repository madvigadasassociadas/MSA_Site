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

/**
 * A página Sobre usa a mesma lista da home. A linha de associações foi
 * removida por não haver filiação a declarar.
 */
export const credenciaisCompletas: Credencial[] = credenciais;

export const pendente = (valor: string) => valor.includes("[PREENCHER");
