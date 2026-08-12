export type Depoimento = {
  nome: string;
  local?: string;
  texto: string;
  imagem?: string;
  /**
   * true quando o cliente escreveu se referindo a duas advogadas
   * ("as Dras.", "ambas", "elas"). Todos os depoimentos herdados são assim.
   * Mantidos na íntegra: são palavras de clientes reais e não se editam.
   */
  mencionaDuasAdvogadas: boolean;
};

export const depoimentos: Depoimento[] = [
  {
    nome: "Sérgio Carvalho",
    local: "Curitiba",
    texto:
      "Eu literalmente acreditava que o meu caso estava praticamente perdido antes de conhecer as Dras. Sou imensamente grato por todo o cuidado e atenção que elas dedicaram ao meu processo e mudando assim, toda a minha realidade.",
    imagem: "/images/depoimentos/sergio-carvalho.jpg",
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
    imagem: "/images/depoimentos/bruno-lima.png",
    mencionaDuasAdvogadas: true,
  },
  {
    nome: "Samuel Bombílio",
    texto: "Recomendo, super atenciosas e ótimas profissionais.",
    imagem: "/images/depoimentos/samuel-bombilio.png",
    mencionaDuasAdvogadas: true,
  },
  {
    nome: "Mariani Rodrigues",
    texto:
      "As Dras. são muito competentes, atenciosas e esclarecedoras no atendimento ao cliente. Transparência e dinamismo na solução do meu caso. Muito satisfeita!",
    mencionaDuasAdvogadas: true,
  },
];

/** Nenhum depoimento herdado fala de uma advogada só. Ver nota no README da seção. */
export const depoimentosNoSingular = depoimentos.filter(
  (d) => !d.mencionaDuasAdvogadas
);
