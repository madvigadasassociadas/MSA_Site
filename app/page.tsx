import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Scale,
  Flag,
  Users,
  FileText,
  Briefcase,
  Quote,
  Star,
} from "lucide-react";

export default function Home() {
  const whatsappUrl =
    "https://api.whatsapp.com/send?phone=5541995719206&text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20uma%20especialista";

  const testimonials = [
    {
      name: "Sérgio Carvalho",
      location: "Brasil - Curitiba",
      text: "Eu literalmente acreditava que o meu caso estava praticamente perdido antes de conhecer as Dras. Sou imensamente grato por todo o cuidado e atenção que elas dedicaram ao meu processo e mudando assim, toda a minha realidade.",
      image: "/wp-content/uploads/2022/06/Sergio-Profile.png",
    },
    {
      name: "Ana Maria",
      location: "",
      text: "Agradecimentos as Dras. pelo excelente trabalho de assessoria jurídica, ambas são profissionais dedicadas e competentes. As dúvidas são esclarecidas de forma transparente, com muita segurança e o atendimento é personalizado, a confiança na resolução do caso traz o conforto preciso.",
      image: "",
    },
    {
      name: "Bruno Lima",
      location: "",
      text: "As Dras. são muito competentes, atenciosas e esclarecedoras no atendimento ao cliente. Transparência e dinamismo na solução do meu caso. Muito satisfeito!",
      image: "/wp-content/uploads/2023/05/unnamed.png",
    },
    {
      name: "Tania Bridaroli",
      location: "",
      text: "Fizemos o inventário do meu pai e foram muito eficientes, solicitas, profissionais.. Parabéns! Ficamos muito satisfeitos. Indico sempre!",
      image: "",
    },
    {
      name: "Samuel Bombílio",
      location: "",
      text: "Recomendo, super atenciosas e ótimas profissionais.",
      image: "/wp-content/uploads/2023/05/unnamed-1.png",
    },
    {
      name: "Mariani Rodrigues",
      location: "",
      text: "As Dras. são muito competentes, atenciosas e esclarecedoras no atendimento ao cliente. Transparência e dinamismo na solução do meu caso. Muito satisfeita!",
      image: "",
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-[url('/wp-content/uploads/2023/06/Imagem-do-WhatsApp-de-2023-05-18-as-11.45.5123-e1686325528787.jpg')] bg-cover bg-center bg-no-repeat min-h-[90vh] flex flex-col justify-center">
        <div className="absolute inset-0 bg-[#2B161B] opacity-80"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-16 flex-grow flex flex-col justify-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-[4.5rem] font-serif text-white leading-[1.1] mb-8 drop-shadow-md">
              Advocacia para pessoas, <br />
              feita por pessoas. <br />
              Nós nos importamos!
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-[#FF6A97] mb-12 drop-shadow-sm font-normal tracking-wide">
              Em um Mundo cada vez mais dividido, <br />
              não nos parece ruim querer ajudar o próximo.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[#006E04] hover:bg-[#005203] text-white px-8 py-4 rounded-full font-bold text-[12px] transition-colors shadow-lg uppercase tracking-[0.15em]"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="mr-3"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              Fale Com Especialistas
            </a>
          </div>
        </div>

        {/* Info Banner Integrated into Hero */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12">
          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between gap-8 md:gap-24 w-full">
            
            <div className="flex items-start">
              <MapPin className="w-5 h-5 text-brand-pink mt-1 mr-3 flex-shrink-0" />
              <div>
                <p className="text-brand-pink text-sm mb-1 font-medium">
                  Rua São Francisco, 232, sala 1305 – Curitiba CEP 80.020-080
                </p>
                <h3 className="text-2xl font-serif text-white font-bold tracking-wide">Curitiba, Paraná</h3>
              </div>
            </div>
            
            <div className="flex items-start md:ml-auto">
              <Phone className="w-5 h-5 text-brand-pink mt-1 mr-3 flex-shrink-0" />
              <div>
                <p className="text-brand-pink text-sm mb-1 font-medium">Fale Conosco</p>
                <h3 className="text-2xl font-serif font-bold text-white tracking-wide">
                  <a href={whatsappUrl} className="hover:text-brand-pink transition-colors">
                    41 9.9571-9206
                  </a>
                </h3>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Quem Somos */}
      <section className="py-20 lg:py-32 bg-white" id="quemsomos">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
              <p className="text-brand-pink font-semibold uppercase tracking-wider mb-2">
                Advogadas de Direito de Família Profissionais e Experientes
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-dark mb-8">
                Você Veio ao Lugar Certo
              </h2>
              
              <div className="prose prose-lg text-brand-gray-dark mb-12">
                <p className="mb-4">
                  <span className="float-left text-5xl font-serif text-brand-pink mr-3 mt-2 leading-none">N</span>
                  ão acreditamos ser um escritório de advocacia comum. Preferimos ser vistas como duas apaixonadas por pessoas antes mesmo da advocacia.
                </p>
                <p>
                  Nossa missão é trazer ao mundo soluções jurídicas com qualidade de excelência, promovendo soluções eficientes, atendimento humanizado aos nossos clientes.
                </p>
              </div>

              <div className="space-y-8 mb-10">
                <div className="flex items-start">
                  <div className="bg-brand-light-bg p-4 rounded-full mr-6 text-brand-pink">
                    <Scale className="w-8 h-8" />
                  </div>
                  <div>
                    <h5 className="text-xl font-serif font-bold text-brand-dark mb-2">15 Anos de Experiência</h5>
                    <p className="text-brand-gray-dark">Carregados de muito profissionalismo pelos casos e empatia pelas pessoas.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-brand-light-bg p-4 rounded-full mr-6 text-brand-pink">
                    <Flag className="w-8 h-8" />
                  </div>
                  <div>
                    <h5 className="text-xl font-serif font-bold text-brand-dark mb-2">Definindo o Sucesso</h5>
                    <p className="text-brand-gray-dark">O Segredo do nosso sucesso está no comprometimento que empregamos a cada história que passar por aqui.</p>
                  </div>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-[#25D366] hover:bg-[#1DA851] text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-lg"
              >
                <Phone className="w-6 h-6 mr-3" />
                Agendar Consulta
              </a>
            </div>

            <div className="lg:w-1/2">
              <div className="relative h-full w-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/wp-content/uploads/2023/05/Nadia-e-Glaucia-9-scaled-e1685099843352-917x1024.jpg"
                  alt="Nádia e Gláucia"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Áreas de Atuação */}
      <section className="py-20 lg:py-32 bg-brand-light-bg" id="areadeatuacao">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-dark mb-16">
            Nossas Áreas de Atuação
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              { title: "Direito de Família", icon: Users },
              { title: "Direito Contratual", icon: FileText },
              { title: "Direito de Sucessões", icon: Users },
              { title: "Direito Administrativo", icon: Users },
              { title: "Direito Trabalhista Empresarial", icon: Briefcase },
            ].map((area, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center text-center group">
                <area.icon className="w-12 h-12 text-brand-pink mb-4 group-hover:scale-110 transition-transform" />
                <h5 className="text-xl font-serif font-bold text-brand-dark">{area.title}</h5>
              </div>
            ))}
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-[#25D366] hover:bg-[#1DA851] text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-lg"
          >
            <Phone className="w-6 h-6 mr-3" />
            Fale Com As Advogadas
          </a>
        </div>
      </section>

      {/* Por que escolher nosso escritório? */}
      <section className="relative py-20 lg:py-32 bg-[url('/wp-content/uploads/2020/06/brown-concrete-pillar-indoor.jpg')] bg-cover bg-center bg-fixed" id="nossoescritorio">
        <div className="absolute inset-0 bg-[#2B161B] opacity-90"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            {/* Left Column */}
            <div className="lg:w-1/2">
              <div className="h-px bg-brand-pink w-12 mb-6"></div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-16 leading-tight">
                Por que escolher nosso <br className="hidden lg:block" /> escritório?
              </h2>

              <div className="space-y-12">
                <div className="flex items-start">
                  <span className="text-2xl md:text-3xl font-serif text-white font-bold mr-6 mt-1">01</span>
                  <div>
                    <h4 className="text-xl md:text-2xl font-serif font-bold text-white mb-3">Excelente Histórico</h4>
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">Nós prezamos pelo brand do nosso escritório e também pelo nome de nossos clientes.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-2xl md:text-3xl font-serif text-white font-bold mr-6 mt-1">02</span>
                  <div>
                    <h4 className="text-xl md:text-2xl font-serif font-bold text-white mb-3">Honorários Transparentes</h4>
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">Tratamento individual e aplicação dos valores honorários conforme cada caso.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-2xl md:text-3xl font-serif text-white font-bold mr-6 mt-1">03</span>
                  <div>
                    <h4 className="text-xl md:text-2xl font-serif font-bold text-white mb-3">Atendimento ao Cliente Inigualável</h4>
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">Advocacia pensada por pessoas e feita para pessoas com um atendimento Ultra Humanizado.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:w-1/2 w-full">
              <div className="relative h-[500px] md:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/wp-content/uploads/2023/05/Nadia-e-Glaucia-9-scaled-e1685099843352-917x1024.jpg"
                  alt="Nádia e Gláucia"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action CTA */}
      <section className="py-16 bg-brand-dark text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h5 className="text-brand-pink font-semibold uppercase tracking-wider mb-2">Ligue para nós...</h5>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">41 9.9571-9206</h2>
          <div className="flex items-center justify-center my-8 text-brand-gray">
            <div className="h-px bg-brand-gray-dark w-16"></div>
            <span className="mx-4 font-bold text-gray-400">OU</span>
            <div className="h-px bg-brand-gray-dark w-16"></div>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-brand-pink hover:bg-brand-pink-dark text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-brand-pink/50 animate-pulse"
          >
            ENTRE EM CONTATO AGORA!
          </a>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="relative py-20 lg:py-32 bg-[url('/wp-content/uploads/2022/06/pexels-daniel-reche-5273501-scaled-e1654727982274.jpg')] bg-cover bg-center bg-fixed" id="depoimentos">
        <div className="absolute inset-0 bg-[#2B161B] opacity-80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="flex items-center justify-center mb-2">
            <div className="h-px bg-brand-pink w-12 mr-4"></div>
            <p className="text-brand-pink font-semibold uppercase tracking-wider text-sm">
              Nós Olhamos Para A Lei De Forma Diferente
            </p>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-16">
            O que nossos clientes dizem
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 text-left">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-black/50 backdrop-blur-md p-8 rounded-xl border-b border-white/10 flex flex-col h-full hover:bg-black/60 transition-colors">
                <Quote className="w-8 h-8 text-brand-pink mb-6 fill-current" />
                <p className="text-white/90 mb-8 text-sm md:text-base flex-grow">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center mt-auto border-t border-white/10 pt-6">
                  {testimonial.image ? (
                    <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full object-cover mr-4 border border-white/20" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-brand-pink text-white flex items-center justify-center font-bold text-lg mr-4 shadow-sm">
                      {testimonial.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h5 className="font-serif font-bold text-white text-sm">{testimonial.name}</h5>
                    {testimonial.location && <p className="text-xs text-gray-400">{testimonial.location}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-[#006E04] hover:bg-[#005203] text-white px-8 py-3 rounded-full font-bold text-sm transition-colors shadow-lg uppercase tracking-wide"
          >
            <Phone className="w-5 h-5 mr-2" />
            Quero Agendar Uma Reunião
          </a>
        </div>
      </section>

    </div>
  );
}
