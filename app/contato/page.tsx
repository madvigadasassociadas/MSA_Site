"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Link from "next/link";

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
    website: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log("Form submitted:", formData);
    alert("Mensagem enviada com sucesso!");
    setFormData({
      nome: "",
      email: "",
      telefone: "",
      mensagem: "",
      website: "",
    });
  };

  return (
    <main className="flex flex-col min-h-screen">
      {/* Banner */}
      <section className="bg-[url('/wp-content/uploads/2022/06/pexels-cassiano-psomas-1045211-2.jpg')] bg-cover bg-center bg-fixed relative py-24 md:py-40">
        <div className="absolute inset-0 bg-[#2B161B] opacity-60"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-semibold text-white">
            Entre em contato conosco
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Column - Contact Info */}
            <div className="flex-1 space-y-12">
              
              {/* Informações */}
              <div>
                <h3 className="text-2xl font-serif font-semibold text-[#645659] mb-6 flex items-center gap-4">
                  Informações
                  <div className="h-px bg-[#FF6A97] flex-grow"></div>
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 p-3 bg-[#FF6A97] rounded-full text-white flex-shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#645659] text-lg">Endereço:</p>
                      <p className="text-[#645659] leading-relaxed">
                        Rua São Francisco, 232, sala 1305<br />
                        Curitiba
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="mt-1 p-3 bg-[#FF6A97] rounded-full text-white flex-shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#645659] text-lg">Tel/WhatsApp:</p>
                      <Link href="https://api.whatsapp.com/send?phone=554195719206" target="_blank" className="text-[#645659] hover:text-[#FF6A97] transition-colors">
                        41 9.9571-9206
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="mt-1 p-3 bg-[#FF6A97] rounded-full text-white flex-shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#645659] text-lg">Email:</p>
                      <Link href="mailto:contato@madvogadasassociadas.com.br" className="text-[#645659] hover:text-[#FF6A97] transition-colors">
                        contato@madvogadasassociadas.com.br
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Horário de Trabalho */}
              <div>
                <h3 className="text-2xl font-serif font-semibold text-[#645659] mb-6 flex items-center gap-4">
                  Horário de Trabalho
                  <div className="h-px bg-[#FF6A97] flex-grow"></div>
                </h3>
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-3 bg-[#FF6A97] rounded-full text-white flex-shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <ul className="text-[#645659] space-y-2">
                    <li>Segunda a sexta-feira: 9h – 17h</li>
                    <li>Fechado aos Sábados de Domingos</li>
                    <li>Mande WhatsApp nos Fins de Semana</li>
                  </ul>
                </div>
              </div>

              {/* Siga-nos */}
              <div>
                <h3 className="text-2xl font-serif font-semibold text-[#645659] mb-6 flex items-center gap-4">
                  Siga-nos
                  <div className="h-px bg-[#FF6A97] flex-grow"></div>
                </h3>
                <div className="flex gap-4">
                  <Link 
                    href="#" 
                    className="p-3 border border-[#FF6A97] text-[#FF6A97] hover:bg-[#FF6A97] hover:text-white transition-colors rounded-sm"
                    aria-label="Instagram"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-5 h-5"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </Link>
                  <Link 
                    href="https://api.whatsapp.com/send?phone=554195719206" 
                    target="_blank"
                    className="p-3 border border-[#FF6A97] text-[#FF6A97] hover:bg-[#FF6A97] hover:text-white transition-colors rounded-sm"
                    aria-label="WhatsApp"
                  >
                    <Phone className="w-5 h-5" />
                  </Link>
                </div>
              </div>
              
            </div>

            {/* Right Column - Contact Form */}
            <div className="flex-1">
              <div className="bg-[#F8F3F5] p-8 md:p-10 rounded-lg shadow-sm border border-gray-100 h-full">
                <h3 className="text-3xl font-serif font-semibold text-[#645659] mb-8 text-center">
                  Envie-nos Uma Mensagem
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="nome" className="block text-sm font-medium text-[#645659] mb-2">
                      Nome <span className="text-[#FF6A97]">*</span>
                    </label>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      required
                      value={formData.nome}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF6A97] focus:border-transparent transition-all"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#645659] mb-2">
                      Email <span className="text-[#FF6A97]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF6A97] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="telefone" className="block text-sm font-medium text-[#645659] mb-2">
                      Seu número de telefone
                    </label>
                    <input
                      type="tel"
                      id="telefone"
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF6A97] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="website" className="block text-sm font-medium text-[#645659] mb-2">
                      Website
                    </label>
                    <input
                      type="url"
                      id="website"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF6A97] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="mensagem" className="block text-sm font-medium text-[#645659] mb-2">
                      Comentário ou Mensagem <span className="text-[#FF6A97]">*</span>
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      rows={5}
                      required
                      value={formData.mensagem}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF6A97] focus:border-transparent transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#FF6A97] text-white font-semibold py-4 px-8 rounded-md hover:bg-[#FA036B] transition-colors duration-300 uppercase tracking-wider text-sm mt-4"
                  >
                    Solicite uma Reunião
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-[400px]">
        <iframe
          src="https://maps.google.com/maps?q=Rua%20S%C3%A3o%20Francisco%2C%20232%20%E2%80%93%20Curitiba&t=m&z=12&output=embed&iwloc=near"
          title="Rua São Francisco, 232 – Curitiba"
          aria-label="Rua São Francisco, 232 – Curitiba"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

    </main>
  );
}
