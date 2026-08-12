import type { ReactNode } from "react";

/** Cabeçalho padrão das páginas internas, no mesmo registro do hero da home. */
export default function PaginaHero({
  titulo,
  chamada,
}: {
  titulo: string;
  chamada?: ReactNode;
}) {
  return (
    /* id="hero" é a âncora que o BotaoFlutuante observa para se esconder aqui */
    <section id="hero" className="sobre-ameixa bg-plum text-on-plum">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-40 pb-16 lg:pt-48 lg:pb-24">
        <h1 className="font-serif text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.1] tracking-[-0.02em] text-white">
          {titulo}
        </h1>
        {chamada && (
          <p className="mt-6 text-lg lg:text-xl leading-relaxed text-on-plum medida">
            {chamada}
          </p>
        )}
      </div>
    </section>
  );
}
