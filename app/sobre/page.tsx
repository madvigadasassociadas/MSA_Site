import Image from "next/image";
import { GraduationCap, Phone } from "lucide-react";

export default function Sobre() {
  const whatsappUrl =
    "https://api.whatsapp.com/send?phone=5541995719206&text=Ol%C3%A1%2C%20vim%20pelo%20site%20de%20voc%C3%AAs%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es.";

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-[url('/wp-content/uploads/2022/06/pexels-pixabay-159832-2.jpg')] bg-cover bg-center bg-fixed">
        <div className="absolute inset-0 bg-brand-dark/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6">
            Sobre Nós
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 lg:py-32 bg-brand-light-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-brand-pink text-white p-4 rounded-full">
              <GraduationCap className="w-10 h-10" />
            </div>
          </div>
          <h2 className="text-3xl font-serif text-brand-dark font-bold mb-6">
            Advogadas Qualificadas
          </h2>
          <p className="text-lg md:text-xl text-brand-gray-dark">
            Acreditamos que um atendimento de excelência não poder ser rotulado
            como diferencial e sim obrigação. Por isso nos qualificamos e
            evoluímos diariamente no intuito de prestar o melhor serviço
            jurídico possível aos nossos clientes.
          </p>
        </div>
      </section>

      {/* Lawyers Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            {/* Gláucia */}
            <div className="lg:w-1/3 flex flex-col items-center">
              <div className="relative w-full max-w-md aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl mb-8">
                <Image
                  src="/wp-content/uploads/2023/05/Imagem-do-WhatsApp-de-2023-05-18-as-11.45.513-e1684530901708.jpg"
                  alt="Gláucia Miranda Pires"
                  fill
                  className="object-cover"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif text-brand-dark font-bold text-center">
                Gláucia Miranda Pires
              </h2>
            </div>

            {/* Texto Central */}
            <div className="lg:w-1/3 flex flex-col justify-center">
              <div className="w-12 border-t-2 border-brand-pink mb-6"></div>
              <p className="text-brand-pink font-semibold uppercase tracking-wider mb-6">
                Advogadas de Direito de Família Profissionais e Experientes
              </p>
              <h2 className="text-3xl md:text-4xl font-serif text-brand-dark mb-8">
                Advogadas Comprometidas
              </h2>
              <div className="prose prose-lg text-brand-gray-dark mb-8">
                <p>
                  Antes mesmo de escutar você, estamos comprometidas em trazer
                  nosso melhor nível técnico jurídico e humano para tratar de
                  cada caso. A exclusividade e profissionalismo são vitais em
                  nossa maneira de atuar e nenhum cliente sai do nosso
                  escritório sem ter o direcionamento mais adequado possível.
                </p>
              </div>
              <div className="w-full border-t border-gray-200 mb-8"></div>
              <p className="text-brand-gray-dark italic font-serif text-xl border-l-4 border-brand-pink pl-6">
                "Estratégia sem táticas é o caminho mais lento para a vitória.
                Táticas sem estratégia são o barulho antes da derrota. Tudo
                isso sem humanização, carrega apenas luta sem propósito."
              </p>
            </div>

            {/* Nádia */}
            <div className="lg:w-1/3 flex flex-col items-center">
              <div className="relative w-full max-w-md aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl mb-8">
                <Image
                  src="/wp-content/uploads/2023/05/Imagem-do-WhatsApp-de-2023-05-18-as-11.45.514-e1684530936742.jpg"
                  alt="Nádia Paula Gonçalves da Silva"
                  fill
                  className="object-cover"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif text-brand-dark font-bold text-center">
                Nádia Paula Gonçalves da Silva
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action CTA */}
      <section className="py-20 lg:py-32 bg-brand-light-bg text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h5 className="text-brand-pink font-semibold uppercase tracking-wider mb-2">
            Ligue para nós...
          </h5>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6">
            41 9.9571-9206
          </h2>
          <div className="flex items-center justify-center my-8 text-brand-gray">
            <div className="h-px bg-brand-gray/30 w-16"></div>
            <span className="mx-4 font-bold text-brand-gray-dark">OU</span>
            <div className="h-px bg-brand-gray/30 w-16"></div>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-transparent border-2 border-brand-pink text-brand-pink hover:bg-brand-pink hover:text-white px-10 py-5 rounded-full font-bold text-lg transition-all"
          >
            <Phone className="w-6 h-6 mr-3" />
            Solicite uma reunião
          </a>
        </div>
      </section>
    </div>
  );
}
