"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Scale, Clock } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  const faqs = [
    {
      question: "É obrigatório realizar a partilha do patrimônio na ocasião do divórcio?",
      answer: (
        <div className="space-y-4">
          <p>
            Se o casal não desejar fazer a partilha no momento do divórcio, existe a
            possibilidade de deixar a partilha para outro momento.
          </p>
          <p>
            <strong>Atenção:</strong> Se o divórcio for realizado sem a partilha de bens, essa
            escolha influenciará o regime de bens em uma futura união, sendo aplicado o regime da
            separação obrigatória até que se realize a partilha do casamento anterior.
          </p>
          <p>
            <strong>Recomendação de especialista:</strong>
          </p>
          <p>Que a partilha seja feita junto com o divórcio, isso evita complicações futuras.</p>
        </div>
      ),
    },
    {
      question: "Meu avô faleceu. Há possibilidade de fazer inventário extrajudicial?",
      answer: (
        <div className="space-y-4">
          <p>
            O inventário extrajudicial que pode ser realizado em cartório, independente da última
            residência do “falecido”, porém devem ser observados os seguintes requisitos:
          </p>
          <ul className="list-disc list-outside ml-6 space-y-2">
            <li>Presença de Advogado(a);</li>
            <li>Falecido não tenha deixado testamento;</li>
            <li>Não tenha herdeiros incapazes;</li>
            <li>Acordo entre os herdeiros.</li>
          </ul>
        </div>
      ),
    },
  ];

  return (
    <main className="flex flex-col min-h-screen">
      {/* Banner */}
      <section className="bg-[url('/wp-content/uploads/2020/07/expertise-bg.jpg')] bg-cover bg-center bg-fixed relative py-24 md:py-40">
        <div className="absolute inset-0 bg-[#2B161B] opacity-60"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-semibold text-white">
            Perguntas Frequentes
          </h1>
        </div>
      </section>

      {/* Accordion Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300"
              >
                <button
                  className={`w-full flex items-center justify-between p-6 text-left focus:outline-none transition-colors duration-300 ${
                    openIndex === index ? "bg-[#F8F3F5]" : "hover:bg-gray-50"
                  }`}
                  onClick={() => toggleAccordion(index)}
                >
                  <span
                    className={`text-xl font-serif font-semibold ${
                      openIndex === index ? "text-[#FF6A97]" : "text-[#645659]"
                    }`}
                  >
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-[#FF6A97] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-[#645659] flex-shrink-0" />
                  )}
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="p-6 pt-0 bg-[#F8F3F5] text-lg leading-relaxed text-[#645659]">
                    <div className="mt-4">{faq.answer}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-[#F8F3F5]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-center gap-12 max-w-4xl mx-auto">
            <div className="flex-1 flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-[#FF6A97] flex items-center justify-center mb-4">
                <Scale className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-[#645659]">
                Advogadas Qualificadas
              </h3>
            </div>
            <div className="flex-1 flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-[#FF6A97] flex items-center justify-center mb-4">
                <Clock className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-[#645659]">
                15 Anos de Experiência
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 bg-white text-center">
        <div className="container mx-auto px-6 space-y-8">
          <h5 className="text-2xl font-serif font-semibold text-[#645659]">Ligue para nós...</h5>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#FF6A97]">
            41 9.9571-9206
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px bg-[#FF6A97] w-16"></div>
            <span className="text-[#645659] font-medium">OU</span>
            <div className="h-px bg-[#FF6A97] w-16"></div>
          </div>
          <Link
            href="https://api.whatsapp.com/send?phone=554195719206&text=Ol%C3%A1,%20gostaria%20de%20falar%20com%20uma%20especialista"
            target="_blank"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#FF6A97] text-white font-semibold rounded-full hover:bg-white hover:text-[#FF6A97] border-2 border-[#FF6A97] transition-colors duration-300 uppercase tracking-wider text-sm"
          >
            <svg
              className="w-5 h-5 fill-current"
              viewBox="0 0 448 512"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path>
            </svg>
            Entre em Contato Agora!
          </Link>
        </div>
      </section>
    </main>
  );
}
