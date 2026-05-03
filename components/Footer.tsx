import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Section 1: Logo & Description */}
          <div>
            <div className="mb-6">
              <Image
                src="/wp-content/uploads/2020/02/cropped-LOGO-M-ADV.png"
                alt="mmadvogadasassociadas logo"
                width={200}
                height={66}
                className="max-w-full h-auto"
              />
            </div>
            <p className="text-gray-300">
              Advocacia para pessoas, feita por pessoas!
            </p>
          </div>

          {/* Section 2: Contact Info */}
          <div>
            <h2 className="text-xl font-serif font-semibold mb-6 text-white">
              Info de Contatos
            </h2>
            <div className="text-gray-300 space-y-2 text-sm leading-relaxed">
              <p>Rua São Francisco, 232,</p>
              <p>sala 1305 - Curitiba</p>
              <p>CEP 80.020-080</p>
              <p>Tel: 41 99571-9206</p>
              <p>contato@madvogadasassociadas.com.br</p>
              <p>Seg a Sex: 9.00 – 18.00</p>
            </div>
          </div>

          {/* Section 3: Áreas de Atuação (Col 1) */}
          <div>
            <h2 className="text-xl font-serif font-semibold mb-6 text-white">
              Áreas de Atuação
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/area-de-atuacao"
                  className="text-gray-300 hover:text-brand-pink transition-colors"
                >
                  Guarda e Alimentos
                </Link>
              </li>
              <li>
                <Link
                  href="/area-de-atuacao"
                  className="text-gray-300 hover:text-brand-pink transition-colors"
                >
                  Divórcio
                </Link>
              </li>
              <li>
                <Link
                  href="/area-de-atuacao"
                  className="text-gray-300 hover:text-brand-pink transition-colors"
                >
                  Medidas Protetivas
                </Link>
              </li>
            </ul>
          </div>

          {/* Section 4: Áreas de Atuação (Col 2) */}
          <div className="lg:pt-14">
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/area-de-atuacao"
                  className="text-gray-300 hover:text-brand-pink transition-colors"
                >
                  Casamento
                </Link>
              </li>
              <li>
                <Link
                  href="/area-de-atuacao"
                  className="text-gray-300 hover:text-brand-pink transition-colors"
                >
                  Uniões Estável
                </Link>
              </li>
              <li>
                <Link
                  href="/area-de-atuacao"
                  className="text-gray-300 hover:text-brand-pink transition-colors"
                >
                  Sucessões (Inventário/Testamentos)
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-[#33373b] pt-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-pink text-sm">
            Todos Direitos Reservados © {new Date().getFullYear()}{" "}
            mmadvogadasassociadas
          </p>
          <p className="text-gray-400 text-sm">
            Powered by <strong className="text-gray-300">Shark</strong>Attack
          </p>
        </div>
      </div>
    </footer>
  );
}
