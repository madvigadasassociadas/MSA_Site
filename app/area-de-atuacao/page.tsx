import Image from "next/image";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import PaginaHero from "@/components/ui/PaginaHero";
import BotaoWhatsApp from "@/components/ui/BotaoWhatsApp";
import BotaoFlutuante from "@/components/ui/BotaoFlutuante";
import { areas, type Area } from "@/lib/content/areas";

export const metadata: Metadata = {
  title: "Áreas de Atuação | Gláucia Miranda Pires",
  description:
    "Direito de Família, Direito das Sucessões e Direito Empresarial em Curitiba: divórcio, guarda, pensão, inventário, contratos e assessoria empresarial.",
};

function BlocoArea({ area, indice }: { area: Area; indice: number }) {
  const imagemADireita = indice % 2 === 0;

  return (
    <article
      id={area.id}
      className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center scroll-mt-24 surge"
    >
      <div className={imagemADireita ? "" : "lg:order-2"}>
        <h2 className="font-serif text-[clamp(1.6rem,3.2vw,2.3rem)] leading-tight tracking-[-0.015em] text-ink-strong">
          {area.titulo}
        </h2>
        <p className="mt-5 text-ink leading-relaxed medida">{area.intro}</p>

        <p className="mt-8 text-sm font-medium text-ink-muted">Atuação em</p>
        <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {area.itens.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check
                className="w-4 h-4 text-rose-ink shrink-0 mt-1.5"
                aria-hidden="true"
              />
              <span className="text-ink-strong">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={imagemADireita ? "" : "lg:order-1"}>
        <div className="relative rounded-lg overflow-hidden">
          <Image
            src={area.imagem.src}
            alt={area.imagem.alt}
            width={area.imagem.largura}
            height={area.imagem.altura}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="w-full h-auto"
          />
        </div>
      </div>
    </article>
  );
}

export default function AreaDeAtuacao() {
  return (
    <>
      <PaginaHero
        titulo="Áreas de atuação"
        chamada="Se o seu caso não estiver nesta lista, me pergunte mesmo assim. Eu digo se é comigo e, quando não for, indico quem possa ajudar."
      />

      <section className="bg-canvas py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="space-y-20 lg:space-y-28">
            {areas.map((area, i) => (
              <BlocoArea key={area.id} area={area} indice={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 lg:py-28" id="contato">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="font-serif text-[clamp(1.7rem,3.5vw,2.5rem)] leading-tight tracking-[-0.02em] text-ink-strong max-w-2xl">
            Não sabe em qual dessas o seu caso se encaixa?
          </h2>
          <p className="mt-5 text-lg text-ink medida">
            Normal. Essa é justamente a minha parte. Me conte o que está
            acontecendo e eu digo qual é o caminho.
          </p>
          <div className="mt-9">
            <BotaoWhatsApp variant="zap" size="lg">
              Quero falar sobre o meu caso
            </BotaoWhatsApp>
          </div>
        </div>
      </section>

      <BotaoFlutuante />
    </>
  );
}
