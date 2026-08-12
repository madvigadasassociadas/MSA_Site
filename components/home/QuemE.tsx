import Image from "next/image";

import { credenciais, pendente } from "@/lib/content/credenciais";

export default function QuemE() {
  return (
    <section className="bg-surface py-20 lg:py-32" id="quem-e">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] gap-12 lg:gap-20 items-start">
          <div className="surge">
            <div className="relative aspect-[4/5] w-full max-w-sm lg:max-w-none rounded-lg overflow-hidden">
              <Image
                src="/images/team/glaucia-retrato.jpg"
                alt="Retrato de Gláucia Miranda Pires"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>

            <dl className="mt-8 border-t border-hairline">
              {credenciais.map(({ rotulo, valor }) => (
                <div
                  key={rotulo}
                  className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3.5 border-b border-hairline"
                >
                  <dt className="text-sm text-ink-muted w-28 shrink-0">
                    {rotulo}
                  </dt>
                  <dd
                    className={`text-ink-strong ${pendente(valor) ? "preencher" : ""}`}
                  >
                    {valor}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:pt-6">
            <h2 className="font-serif text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.12] tracking-[-0.02em] text-ink-strong">
              Quem vai cuidar do seu caso
            </h2>

            <div className="mt-7 space-y-6 text-[1.05rem] lg:text-lg leading-relaxed text-ink medida">
              <p>
                Advogo há quinze anos e, nesse tempo, aprendi que quase ninguém
                chega até mim por causa de uma dúvida jurídica. Chega por causa
                de uma noite mal dormida.
              </p>
              <p>
                Direito de família é a área em que a técnica sozinha não
                resolve. Do outro lado da mesa não há um processo: há alguém
                decidindo como vai ser o resto da própria vida, e muitas vezes a
                dos filhos. Isso muda a forma de trabalhar.
              </p>
              <p>
                Por isso trabalho com poucos casos por vez. Você fala comigo, e
                não com um estagiário que nunca leu o seu processo. E recebe
                notícia sem precisar cobrar.
              </p>
            </div>

            <figure className="mt-10 border-l-0 pl-0">
              <blockquote className="font-serif italic text-[1.25rem] lg:text-[1.45rem] leading-snug text-ink-strong medida">
                &ldquo;Estratégia sem táticas é o caminho mais lento para a
                vitória. Táticas sem estratégia são o barulho antes da derrota.
                Tudo isso sem humanização carrega apenas luta sem
                propósito.&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm text-ink-muted">
                Gláucia Miranda Pires
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
