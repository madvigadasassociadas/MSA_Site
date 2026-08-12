/**
 * Dados do escritório usados em todo o site.
 * Alterar aqui reflete em header, footer, landing e CTAs.
 */
export const site = {
  nome: "Miranda Advogadas Associadas",
  marca: "mmadvogadasassociadas",
  telefone: {
    exibicao: "41 9.9571-9206",
    e164: "5541995719206",
    /** Para links `tel:`, para ligar de verdade, em vez de abrir o WhatsApp. */
    link: "tel:+5541995719206",
  },
  email: "m.advogadasassociadas2020@gmail.com",
  endereco: {
    linha1: "Rua São Francisco, 232, sala 1305",
    linha2: "Curitiba, CEP 80.020-080",
    cidade: "Curitiba, Paraná",
    completo: "Rua São Francisco, 232, sala 1305, Curitiba, CEP 80.020-080",
  },
  horario: "Seg a Sex, das 9h às 18h",
} as const;

/** Monta o link do WhatsApp já com a mensagem pré-preenchida. */
export function whatsappLink(mensagem: string): string {
  return `https://api.whatsapp.com/send?phone=${site.telefone.e164}&text=${encodeURIComponent(mensagem)}`;
}

export const whatsappUrl = whatsappLink(
  "Olá, gostaria de falar com uma especialista"
);

export const whatsappUrlHeader = whatsappLink(
  "Olá, vim pelo site de vocês e gostaria de mais informações."
);
