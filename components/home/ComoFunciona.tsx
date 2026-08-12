import { processo } from "@/lib/content/processo";

export default function ComoFunciona() {
  return (
    <section
      className="sobre-ameixa bg-plum text-on-plum py-20 lg:py-32"
      id="como-funciona"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl surge">
          <h2 className="font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.12] tracking-[-0.02em] text-white">
            O que acontece depois que você manda a mensagem
          </h2>
          <p className="mt-5 text-lg text-on-plum medida">
            A parte mais difícil costuma ser o primeiro contato, porque
            ninguém explica o que vem depois. Então vamos combinar agora.
          </p>
        </div>

        <ol className="mt-16 grid gap-px bg-hairline-plum sm:grid-cols-2 lg:grid-cols-4 rounded-lg overflow-hidden">
          {processo.map(({ passo, titulo, texto }) => (
            <li key={passo} className="bg-plum p-7 lg:p-8 flex flex-col">
              <span
                className="font-serif text-3xl lg:text-4xl text-rose leading-none"
                aria-hidden="true"
              >
                {passo}
              </span>
              <h3 className="mt-6 font-serif text-xl lg:text-[1.35rem] leading-snug text-white">
                {titulo}
              </h3>
              <p className="mt-3 text-on-plum-muted leading-relaxed text-[0.97rem]">
                {texto}
              </p>
            </li>
          ))}
        </ol>

        {/* Sem botão aqui: o flutuante já cobre este trecho da rolagem. */}
        <p className="mt-12 text-on-plum text-[1.05rem] medida">
          A primeira mensagem não compromete você a nada.
        </p>
      </div>
    </section>
  );
}
