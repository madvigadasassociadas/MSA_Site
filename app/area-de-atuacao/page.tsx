import Image from "next/image";
import { Users, Scale, FileText, Briefcase } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Áreas de Atuação - madvogadasassociadas",
  description: "Conheça nossas áreas de atuação.",
};

export default function AreasDeAtuacao() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Banner */}
      <section className="bg-[url('/wp-content/uploads/2020/05/law-image01-free-img.jpg')] bg-cover bg-center bg-fixed relative py-24 md:py-40">
        <div className="absolute inset-0 bg-[#2B161B] opacity-60"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-semibold text-white">
            Áreas de Atuação
          </h1>
        </div>
      </section>

      {/* Direito de Família */}
      <section className="py-16 md:py-24 bg-[#F8F3F5]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-8">
              <div className="flex items-center gap-4">
                <Users className="w-16 h-16 text-[#FF6A97]" />
                <h2 className="text-4xl font-serif font-semibold text-[#645659]">Direito de Família</h2>
              </div>

              <div>
                <h3 className="text-2xl font-serif font-semibold text-[#645659] mb-4">
                  GUARDA E REGULAMENTAÇÃO DE VISITA
                </h3>
                <p className="text-lg leading-relaxed text-[#645659] mb-4">
                  Na Ação de Divórcio ou Dissolução de União Estável, quando o casal possui filhos menores, será determinada a GUARDA do Menor podendo ser guarda unilateral ou compartilhada.
                </p>
                <p className="text-lg leading-relaxed text-[#645659]">
                  A regulação de visitas é o direito de convivência para quem não é detentor da guarda do Menor.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif font-semibold text-[#645659] mb-4">
                  PENSÃO ALIMENTÍCIA
                </h3>
                <p className="text-lg leading-relaxed text-[#645659] mb-4">
                  Nos casos em que um dos genitores possui a guarda do Menor, cabe ao outro contribuir com seu sustento por meio de pensão alimentícia patrocinada mensalmente.
                </p>
                <p className="text-lg leading-relaxed text-[#645659] mb-4">
                  A verba alimentar inclui gastos com alimentação, habitação, assistência médica, vestuário, educação, cultura e lazer, bem como gastos com farmácia, vestuário escolar, provisão de livros educativos, entre outros.
                </p>
                <p className="text-lg leading-relaxed text-[#645659] mb-4">
                  A fixação do quantum alimentício é calculada visando viabilizar ao menor uma vida digna, compatível com a sua condição social, em conformidade com a possibilidade do genitor(a) em atender ao encargo, ou seja, é feita a ponderação entre a necessidade de quem pleiteia e a capacidade contributiva de quem presta.
                </p>
                <p className="text-lg leading-relaxed text-[#645659]">
                  Miranda Advogadas Associadas sabe que a pensão alimentícia é um direito irrenunciável e buscará junto a você o valor almejado considerando a realidade financeira do seu filho(a) e a possibilidade do genitor(a).
                </p>
              </div>
            </div>
            <div className="flex-1">
              <div className="p-8 bg-gradient-to-r from-transparent to-[#b1976b14]">
                <img
                  src="/wp-content/uploads/2020/06/parent-child-law.jpg"
                  alt="Direito de Família"
                  className="w-full h-auto rounded shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Medidas Protetivas */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="flex-1 space-y-6">
              <h3 className="text-2xl font-serif font-semibold text-[#645659] mb-4">
                MEDIDAS PROTETIVAS
              </h3>
              <p className="text-lg leading-relaxed text-[#645659]">
                Os índices de violência doméstica no Brasil crescem a cada ano, em especial contra o sexo feminino, onde o percentual é de 86%.
              </p>
              <p className="text-lg leading-relaxed text-[#645659]">
                A fim de cessar as agressões cometidas, as vítimas devem buscas medidas protetivas. As medidas protetivas tratam de ordens judiciais concedidas com a finalidade de proteger a cidadã que esteja em situação de risco, perigo ou vulnerabilidade.
              </p>
              <p className="text-lg leading-relaxed text-[#645659]">
                Miranda Advogadas Associadas irá orientar, acompanhar durante todo o processo, promovendo as medidas judiciais.
              </p>
            </div>
            <div className="flex-1">
              <div className="p-8 bg-gradient-to-l from-transparent to-[#b1976b14]">
                <img
                  src="/wp-content/uploads/2020/06/three-women-sitting-beside-table.jpg"
                  alt="Medidas Protetivas"
                  className="w-full h-auto rounded shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divórcio */}
      <section className="py-16 md:py-24 bg-[#F8F3F5]" id="casamento">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <h3 className="text-2xl font-serif font-semibold text-[#645659] mb-4">
                DIVÓRCIO
              </h3>
              <p className="text-lg leading-relaxed text-[#645659]">
                O casamento pode se dissolver por duas formas: morte ou divórcio.
              </p>
              <p className="text-lg leading-relaxed text-[#645659]">
                No divórcio, a dissolução do casamento ou a união estável pode ser: CONSENSUAL ou LITIGIOSO.
              </p>
              <p className="text-lg leading-relaxed text-[#645659]">
                Miranda Advogadas Associadas possui uma equipe preparada para auxiliá-la nessa decisão tão importante.
              </p>
            </div>
            <div className="flex-1">
              <div className="p-8 bg-gradient-to-r from-transparent to-[#b1976b14]">
                <img
                  src="/wp-content/uploads/2020/06/court-marriage-law.jpg"
                  alt="Divórcio"
                  className="w-full h-auto rounded shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direito das Sucessões */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <Scale className="w-16 h-16 text-[#FF6A97]" />
                <h3 className="text-3xl font-serif font-semibold text-[#645659]">
                  Direito das Sucessões
                </h3>
              </div>
              <p className="text-lg leading-relaxed text-[#645659]">
                A morte de algum parente traz à família luto e preocupação com a transmissão da herança do falecido.
              </p>
              <p className="text-lg leading-relaxed text-[#645659]">
                Aberta a sucessão, a herança se transmite, desde logo, aos herdeiros legítimos e testamentários, ainda que permaneçam no nome do falecido no Registro de Imóveis, havendo a necessidade de proceder ao Inventário.
              </p>
              <p className="text-lg leading-relaxed text-[#645659]">
                Miranda Advogadas Associadas concilia e organiza a partilha do patrimônio entres os herdeiros.
              </p>
              <p className="text-lg leading-relaxed text-[#645659]">
                Além do Inventário, auxiliamos você a elaborar um testamento que assegure que sua vontade seja devidamente respeitada, afastando as hipóteses de nulidade que inviabilize a sucessão.
              </p>
              <p className="text-lg leading-relaxed text-[#645659] font-medium">
                Agende uma reunião. Será uma honra atendê-lós.
              </p>
            </div>
            <div className="flex-1">
              <div className="p-8 bg-gradient-to-l from-transparent to-[#b1976b14]">
                <img
                  src="/wp-content/uploads/2023/07/26b.png"
                  alt="Direito das Sucessões"
                  className="w-full h-auto rounded shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contratos */}
      <section className="py-16 md:py-24 bg-[#F8F3F5]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <FileText className="w-16 h-16 text-[#FF6A97]" />
                <h3 className="text-3xl font-serif font-semibold text-[#645659]">
                  Contratos
                </h3>
              </div>
              <p className="text-lg leading-relaxed text-[#645659]">
                Os contratos nada mais são do que um acordo de vontades que visa criar, modificar ou extinguir algum direito.
              </p>
              <p className="text-lg leading-relaxed text-[#645659]">
                Ao levar essa definição em conta, percebemos que quase tudo ao nosso redor poderia ser objeto de um contrato.
              </p>
              <p className="text-lg leading-relaxed text-[#645659]">
                Por conta disso, é importante que o advogado faça uma análise de todas as cláusulas contratuais, estabelecendo e atendendo as peculiaridades de cada instrumento legal proposto
              </p>
            </div>
            <div className="flex-1">
              <div className="p-8 bg-gradient-to-r from-transparent to-[#b1976b14]">
                <img
                  src="/wp-content/uploads/2023/05/descubra-como-negociar-uma-renovacao-de-contrato.jpg"
                  alt="Contratos"
                  className="w-full h-auto rounded shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direito do Trabalhista Empresarial */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <Briefcase className="w-16 h-16 text-[#FF6A97]" />
                <h3 className="text-3xl font-serif font-semibold text-[#645659]">
                  Direito Trabalhista Empresarial
                </h3>
              </div>
              <p className="text-lg leading-relaxed text-[#645659]">
                Prestamos completa assessoria jurídica no âmbito trabalhista empresarial:
              </p>
              <ul className="list-disc list-outside ml-6 space-y-2 text-lg leading-relaxed text-[#645659]">
                <li>Na análise e elaboração de contratos trabalhistas, avaliando os riscos jurídicos com base na legislação trabalhista;</li>
                <li>Consultoria e elaboração de pareceres, analisando a solução mais vantajosa para a empresa, com estudo e implantação de rotinas operacionais com fundamento na legislação e posicionamento jurisprudencial atual, com vistas a evitar demandas neste setor;</li>
                <li>Na defesa em ações trabalhistas desde primeira instância até Tribunais Superiores, ações indenizatórias decorrente de acidente de trabalho ou doenças ocupacionais.</li>
              </ul>
            </div>
            <div className="flex-1">
              <div className="p-8 bg-gradient-to-l from-transparent to-[#b1976b14]">
                <img
                  src="/wp-content/uploads/2023/05/636d05f915b737ba8d7c224a_afya-vest-direito-consumidor-areas-de-atuacao.jpg"
                  alt="Direito Trabalhista Empresarial"
                  className="w-full h-auto rounded shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direito Administrativo */}
      <section className="py-16 md:py-24 bg-[#F8F3F5]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <FileText className="w-16 h-16 text-[#FF6A97]" />
                <h3 className="text-3xl font-serif font-semibold text-[#645659]">
                  Direito Administrativo
                </h3>
              </div>
              <p className="text-lg leading-relaxed text-[#645659]">
                Contamos com profissionais altamente qualificados e experientes, que atuam na elaboração, formatação e implementação de projetos de infraestrutura em regime de exploração de serviços da Administração Pública, com destaque para Concessões e Parcerias Público Privadas (PPP&apos;s), seja no setor rodoviário, do transporte, do saneamento básico ou da construção civil.
              </p>
              <p className="text-lg leading-relaxed text-[#645659]">
                Atuamos também na participação e Assessoria em Processo Licitatório, como:
              </p>
              <ul className="list-disc list-outside ml-6 space-y-2 text-lg leading-relaxed text-[#645659]">
                <li>Esclarecimentos</li>
                <li>Impugnações aos editais de licitação</li>
                <li>Defesa prévia</li>
                <li>Recursos administrativos</li>
                <li>Acompanhamento e elaboração de aditivos contratuais</li>
                <li>Reequilíbrio econômico-financeiro de contratos</li>
                <li>Ações Judiciais (Mandado de Segurança, Ação de Cobrança, Ação de Anulação de Ato Administrativo, entre outras)</li>
              </ul>
            </div>
            <div className="flex-1">
              <div className="p-8 bg-gradient-to-r from-transparent to-[#b1976b14]">
                <img
                  src="/wp-content/uploads/2023/07/Direito-scaled-1-e1689006997336.webp"
                  alt="Direito Administrativo"
                  className="w-full h-auto rounded shadow-lg"
                />
              </div>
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
