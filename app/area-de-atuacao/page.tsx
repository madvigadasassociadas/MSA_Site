import Image from "next/image";
import type { Metadata } from "next";
import PaginaHero from "@/components/ui/PaginaHero";
import BotaoWhatsApp from "@/components/ui/BotaoWhatsApp";
import BotaoFlutuante from "@/components/ui/BotaoFlutuante";
import { areasFamilia, outrasAreas, type Area } from "@/lib/content/areas";

export const metadata: Metadata = {
  title: "Áreas de Atuação | Gláucia Miranda Pires",
  description:
    "Direito de família e sucessões em Curitiba: guarda, pensão alimentícia, medidas protetivas, divórcio e inventário.",
};

function Texto({ area }: { area: Area }) {
  return (
    <div>
      <h3 className="font-serif text-[clamp(1.5rem,3vw,2.1rem)] leading-tight tracking-[-0.01em] text-ink-strong">
        {area.titulo}
      </h3>
      <div className="mt-5 space-y-4 text-ink leading-relaxed medida">
        {area.paragrafos.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>
    </div>
  );
}

function BlocoFamilia({ area, indice }: { area: Area; indice: number }) {
  // Sem imagem, uma grade de duas colunas deixaria metade da tela vazia.
  if (!area.imagem) {
    return (
      <article id={area.id} className="scroll-mt-24 surge">
        <Texto area={area} />
      </article>
    );
  }

  const imagemADireita = indice % 2 === 0;

  return (
    <article
      id={area.id}
      className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center scroll-mt-24 surge"
    >
      <div className={imagemADireita ? "" : "lg:order-2"}>
        <Texto area={area} />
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
  // A alternância esquerda/direita conta só os blocos ilustrados, para que os
  // com imagem continuem se revezando mesmo com um bloco de texto no meio.
  let ilustrados = 0;
  const blocos = areasFamilia.map((area) => ({
    area,
    indice: area.imagem ? ilustrados++ : -1,
  }));

  return (
    <>
      <PaginaHero
        titulo="Áreas de atuação"
        chamada={
          <>
            Minha atuação é concentrada em{" "}
            <strong className="font-semibold text-white">
              direito de família e sucessões
            </strong>
            . É onde trabalho todos os dias, e é onde consigo fazer diferença
            de verdade no seu caso.
          </>
        }
      />

      <section className="bg-canvas py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="space-y-20 lg:space-y-28">
            {blocos.map(({ area, indice }) => (
              <BlocoFamilia key={area.id} area={area} indice={indice} />
            ))}
          </div>
        </div>
      </section>

      {/* Fora da especialidade: presentes, mas sem disputar atenção */}
      <section className="sobre-ameixa bg-plum text-on-plum py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="font-serif text-[clamp(1.7rem,3.5vw,2.5rem)] leading-tight tracking-[-0.02em] text-white max-w-2xl">
            O escritório também atende
          </h2>

          <div className="mt-14 grid gap-x-12 gap-y-14 md:grid-cols-3 border-t border-hairline-plum pt-12">
            {outrasAreas.map((area) => (
              <article key={area.id} id={area.id} className="scroll-mt-24">
                <h3 className="font-serif text-xl lg:text-[1.4rem] text-white">
                  {area.titulo}
                </h3>
                <div className="mt-4 space-y-3 text-on-plum-muted leading-relaxed text-[0.97rem]">
                  {area.paragrafos.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
                {area.lista && (
                  <ul className="mt-4 space-y-2.5">
                    {area.lista.map((item) => (
                      <li
                        key={item.slice(0, 40)}
                        className="text-on-plum-muted text-[0.97rem] leading-relaxed pl-4 relative before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-rose"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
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
