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
              Mais do que questões jurídicas, existem pessoas por trás de cada
              caso
            </h2>

            <div className="mt-7 space-y-6 text-[1.05rem] lg:text-lg leading-relaxed text-ink medida">
              <p>
                Aprendi, ao longo da minha trajetória, que quase ninguém procura
                uma advogada apenas porque tem uma dúvida jurídica. Muitas vezes,
                a procura acontece quando uma situação já se tornou uma
                preocupação, trouxe insegurança ou até noites mal dormidas.
              </p>
              <p>
                No Direito de Família, a técnica é indispensável, mas, sozinha,
                não basta. Por trás de cada processo existem pessoas tomando
                decisões que podem impactar o próprio futuro e, muitas vezes, o
                de seus filhos. Por isso, acredito em uma advocacia que una
                conhecimento jurídico, clareza e acolhimento, respeitando a
                realidade e as particularidades de cada família.
              </p>
              <p>
                No Direito Empresarial, vejo uma necessidade igualmente
                importante: tornar a orientação jurídica mais próxima e
                acessível a quem empreende. Contratos, cobranças, questões
                societárias e outras situações do dia a dia de uma empresa podem
                se tornar complexas e gerar insegurança, especialmente quando o
                empresário precisa tomar decisões sem ter com quem dividir essas
                dúvidas.
              </p>
              <p>
                É nesse momento que a advocacia deve estar presente: não apenas
                para solucionar problemas quando eles surgem, mas também para
                orientar, prevenir riscos e trazer segurança para as decisões.
              </p>
              <p>
                É assim que escolhi exercer a advocacia: com técnica,
                proximidade e uma linguagem que as pessoas realmente entendam.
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
