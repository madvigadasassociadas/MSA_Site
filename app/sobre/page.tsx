import Image from "next/image";
import type { Metadata } from "next";
import PaginaHero from "@/components/ui/PaginaHero";
import BotaoWhatsApp from "@/components/ui/BotaoWhatsApp";
import BotaoFlutuante from "@/components/ui/BotaoFlutuante";
import { credenciaisCompletas, pendente } from "@/lib/content/credenciais";

export const metadata: Metadata = {
  title: "Sobre | Gláucia Miranda Pires",
  description:
    "Advogada de família em Curitiba há quinze anos. Como trabalho, no que acredito e o que você pode esperar.",
};


const PRINCIPIOS = [
  {
    titulo: "Poucos casos por vez",
    texto:
      "Direito de família não escala. Cada processo carrega uma história que precisa ser ouvida inteira, mais de uma vez. Por isso eu limito quantas causas assumo. É o que me permite responder você no mesmo dia e lembrar do seu caso sem reler a pasta.",
  },
  {
    titulo: "Você fala comigo",
    texto:
      "Não existe intermediário. Quem atende na primeira conversa é quem vai peticionar, negociar e estar na audiência. Você não vai precisar recontar a sua história para um estagiário diferente a cada mês.",
  },
  {
    titulo: "Honorários combinados antes",
    texto:
      "O valor é fechado por escrito antes de qualquer providência, e você sabe o que está contratando. Não trabalho com surpresa no meio do processo.",
  },
  {
    titulo: "Acordo quando protege, disputa quando precisa",
    texto:
      "Acordo bem feito custa menos, termina mais rápido e deixa menos sequela, o que importa muito quando há filhos e as duas pessoas vão continuar se falando por anos. Mas acordo só vale quando protege você. Se a outra parte não estiver disposta a algo justo, a gente vai para o processo sem hesitar.",
  },
];

export default function Sobre() {
  return (
    <>
      <PaginaHero
        titulo="Sobre"
        chamada="Quinze anos advogando em direito de família deixaram uma convicção que ficou mais forte a cada ano: o que resolve um caso desses raramente é só a técnica."
      />

      {/* Retrato + trajetória */}
      <section className="bg-canvas py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] gap-12 lg:gap-20 items-start">
            <div className="surge">
              <div className="relative aspect-[4/5] w-full max-w-sm lg:max-w-none rounded-lg overflow-hidden">
                <Image
                  src="/images/team/glaucia-retrato.jpg"
                  alt="Retrato de Gláucia Miranda Pires"
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                  loading="eager"
                />
              </div>
              <h2 className="mt-7 font-serif text-2xl text-ink-strong">
                Gláucia Miranda Pires
              </h2>

              <dl className="mt-6 border-t border-hairline">
                {credenciaisCompletas.map(({ rotulo, valor }) => (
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

            <div className="lg:pt-4">
              <div className="space-y-6 text-[1.05rem] lg:text-lg leading-relaxed text-ink medida">
                <p>
                  Comecei a advogar achando que ganhar uma causa era uma questão
                  de argumento melhor. Levei alguns anos para entender que, em
                  direito de família, ganhar do jeito errado também é perder.
                </p>
                <p>
                  Um divórcio mal conduzido não termina na sentença. Ele
                  continua nas festas de aniversário das crianças, nas formaturas,
                  na sala de espera do hospital vinte anos depois. Quando existem
                  filhos, as duas pessoas vão continuar se encontrando pelo resto
                  da vida, e a forma como o processo foi tocado decide se esses
                  encontros serão suportáveis.
                </p>
                <p>
                  Isso não quer dizer ser branda. Quer dizer saber quando brigar.
                  Já entrei com medida protetiva às onze da noite e já convenci
                  cliente a aceitar acordo que parecia pouco e era muito. As duas
                  coisas são o mesmo trabalho.
                </p>
                <p>
                  Do outro lado da mesa nunca há um processo. Há alguém decidindo
                  como vai ser o resto da própria vida, quase sempre no pior mês
                  que já viveu. Levo isso a sério.
                </p>
              </div>

              <figure className="mt-10">
                <blockquote className="font-serif italic text-[1.25rem] lg:text-[1.45rem] leading-snug text-ink-strong medida">
                  &ldquo;Estratégia sem táticas é o caminho mais lento para a
                  vitória. Táticas sem estratégia são o barulho antes da derrota.
                  Tudo isso sem humanização carrega apenas luta sem
                  propósito.&rdquo;
                </blockquote>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Como trabalho */}
      <section className="sobre-ameixa bg-plum text-on-plum py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="font-serif text-[clamp(1.7rem,3.5vw,2.5rem)] leading-tight tracking-[-0.02em] text-white max-w-2xl">
            Quatro coisas que você pode cobrar de mim
          </h2>

          <div className="mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2 border-t border-hairline-plum pt-12">
            {PRINCIPIOS.map(({ titulo, texto }) => (
              <div key={titulo}>
                <h3 className="font-serif text-xl lg:text-[1.35rem] text-white">
                  {titulo}
                </h3>
                <p className="mt-3 text-on-plum-muted leading-relaxed">
                  {texto}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 lg:py-28" id="contato">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="font-serif text-[clamp(1.7rem,3.5vw,2.5rem)] leading-tight tracking-[-0.02em] text-ink-strong max-w-2xl">
            Se fez sentido para você, vamos conversar
          </h2>
          <p className="mt-5 text-lg text-ink medida">
            A primeira conversa não compromete você a nada. Ela serve tanto para
            eu entender o seu caso quanto para você decidir se quer que eu cuide
            dele.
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
