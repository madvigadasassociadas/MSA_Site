import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const AREAS = [
  "Guarda e Alimentos",
  "Divórcio",
  "Medidas Protetivas",
  "Casamento e União Estável",
  "Sucessões (Inventário/Testamentos)",
];

const PAGINAS = [
  { nome: "Sobre", href: "/sobre" },
  { nome: "Áreas de Atuação", href: "/area-de-atuacao" },
  { nome: "Contato", href: "/contato" },
];

/*
 * Endereço, telefone e horário ficam na seção Contato, imediatamente acima.
 * Repeti-los aqui criava a mesma informação duas vezes em 200px de rolagem.
 */
export default function Footer() {
  return (
    <footer className="sobre-ameixa bg-plum-deep text-on-plum">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Image
              src="/images/brand/logo.png"
              alt={site.marca}
              width={200}
              height={45}
              className="max-w-full h-auto"
            />
            <p className="mt-5 text-on-plum-muted medida">
              Advocacia para pessoas, feita por pessoas.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block text-on-plum hover:text-rose transition-colors text-sm break-all"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label="Áreas de atuação">
            <h2 className="font-serif text-lg text-white mb-5">
              Áreas de Atuação
            </h2>
            <ul className="space-y-3 text-sm">
              {AREAS.map((area) => (
                <li key={area}>
                  <Link
                    href="/area-de-atuacao"
                    className="text-on-plum-muted hover:text-rose transition-colors"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Páginas">
            <h2 className="font-serif text-lg text-white mb-5">Navegar</h2>
            <ul className="space-y-3 text-sm">
              {PAGINAS.map(({ nome, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-on-plum-muted hover:text-rose transition-colors"
                  >
                    {nome}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-hairline-plum">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-6">
          <p className="text-on-plum-muted text-sm">
            Todos os direitos reservados © {new Date().getFullYear()}{" "}
            {site.marca}
          </p>
        </div>
      </div>
    </footer>
  );
}
