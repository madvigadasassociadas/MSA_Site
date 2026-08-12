export type Depoimento = {
  nome: string;
  local?: string;
  texto: string;
  /**
   * true quando o cliente escreveu se referindo a duas advogadas
   * ("as Dras.", "ambas", "elas"). Todos os depoimentos herdados são assim.
   * Mantidos na íntegra: são palavras de clientes reais e não se editam.
   */
  mencionaDuasAdvogadas: boolean;
};

/*
 * Sem campo de foto por decisão: os avatares que vieram do site antigo eram
 * thumbnails de 32px com nome `unnamed.png`, a assinatura de foto de perfil
 * do Google Reviews. Rosto de pessoa real sem permissão clara não entra.
 */
export const depoimentos: Depoimento[] = [
  {
    nome: "Sérgio Carvalho",
    local: "Curitiba",
    texto:
      "Eu literalmente acreditava que o meu caso estava praticamente perdido antes de conhecer as Dras. Sou imensamente grato por todo o cuidado e atenção que elas dedicaram ao meu processo e mudando assim, toda a minha realidade.",
    mencionaDuasAdvogadas: true,
  },
  {
    nome: "Tania Bridaroli",
    texto:
      "Fizemos o inventário do meu pai e foram muito eficientes, solicitas, profissionais.. Parabéns! Ficamos muito satisfeitos. Indico sempre!",
    mencionaDuasAdvogadas: true,
  },
  {
    nome: "Ana Maria",
    texto:
      "Agradecimentos as Dras. pelo excelente trabalho de assessoria jurídica, ambas são profissionais dedicadas e competentes. As dúvidas são esclarecidas de forma transparente, com muita segurança e o atendimento é personalizado, a confiança na resolução do caso traz o conforto preciso.",
    mencionaDuasAdvogadas: true,
  },
  {
    nome: "Bruno Lima",
    texto:
      "As Dras. são muito competentes, atenciosas e esclarecedoras no atendimento ao cliente. Transparência e dinamismo na solução do meu caso. Muito satisfeito!",
    mencionaDuasAdvogadas: true,
  },
  {
    nome: "Samuel Bombílio",
    texto: "Recomendo, super atenciosas e ótimas profissionais.",
    mencionaDuasAdvogadas: true,
  },
  {
    nome: "Mariani Rodrigues",
    texto:
      "As Dras. são muito competentes, atenciosas e esclarecedoras no atendimento ao cliente. Transparência e dinamismo na solução do meu caso. Muito satisfeita!",
    mencionaDuasAdvogadas: true,
  },
];

/** Nenhum depoimento herdado fala de uma advogada só. */
export const depoimentosNoSingular = depoimentos.filter(
  (d) => !d.mencionaDuasAdvogadas
);
