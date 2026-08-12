import Image from "next/image";
import type { Metadata } from "next";
import PaginaHero from "@/components/ui/PaginaHero";
import BotaoWhatsApp from "@/components/ui/BotaoWhatsApp";
import BotaoFlutuante from "@/components/ui/BotaoFlutuante";
import { credenciaisCompletas, pendente } from "@/lib/content/credenciais";

export const metadata: Metadata = {
  title: "Sobre | Gláucia Miranda Pires",
  description:
    "Advogada em Curitiba, com atuação em Direito de Família e Direito Empresarial. Formação administrativa, experiência de empreender e maternidade na base da advocacia.",
};

export default function Sobre() {
  return (
    <>
      <PaginaHero
        titulo="Sobre mim"
        chamada="Minha trajetória até a advocacia foi construída em diferentes momentos da vida, e cada um deles influencia a forma como exerço o Direito hoje."
      />

      <section className="bg-canvas py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] gap-12 lg:gap-20 items-start">
            {/* Coluna fixa: o texto é longo, o retrato acompanha a leitura */}
            <div className="surge lg:sticky lg:top-8">
              <div className="relative aspect-[2/3] w-full max-w-sm lg:max-w-none rounded-lg overflow-hidden">
                <Image
                  src="/images/team/glaucia-sobre.jpg"
                  alt="Gláucia Miranda Pires, de vestido roxo e blazer branco, sentada"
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
              <figure className="mb-12">
                <blockquote className="font-serif text-[clamp(1.3rem,2.6vw,1.7rem)] leading-snug text-ink-strong medida">
                  &ldquo;Minha advocacia não começou apenas na faculdade de
                  Direito. Ela também foi construída pela experiência de
                  administrar, empreender e formar uma família.&rdquo;
                </blockquote>
              </figure>

              <div className="space-y-6 text-[1.05rem] lg:text-lg leading-relaxed text-ink medida">
                <p>
                  Minha primeira formação foi na área Administrativa, pela
                  Pontifícia Universidade Católica do Paraná (PUC-PR). O
                  Direito, porém, sempre esteve entre os meus interesses. Anos
                  mais tarde, quando decidi retomar os estudos e consultei meu
                  antigo histórico acadêmico, percebi algo que confirmou essa
                  afinidade: algumas das minhas melhores notas estavam
                  justamente nas disciplinas relacionadas ao Direito.
                </p>
                <p>
                  Foi então que, já em uma fase mais madura da vida e depois de
                  ser mãe, decidi fazer minha segunda graduação e seguir um
                  caminho que há muito tempo despertava meu interesse: a
                  advocacia.
                </p>
                <p>
                  Sou mãe de dois filhos, um casal, hoje jovens adultos, já
                  formados. A maternidade e as diferentes fases da vida familiar
                  me deram uma compreensão que vai além dos livros: decisões
                  envolvendo família raramente dizem respeito apenas a uma
                  questão jurídica. Envolvem relações, filhos, patrimônio,
                  expectativas e, muitas vezes, mudanças importantes na vida das
                  pessoas.
                </p>
                <p>
                  Por isso, no Direito de Família, acredito que conhecimento
                  técnico precisa caminhar ao lado da escuta, do equilíbrio e da
                  clareza. Quem procura uma advogada nesse momento precisa
                  compreender seus direitos, mas também precisa saber quais são
                  as possibilidades e qual caminho pode seguir.
                </p>
                <p>
                  Minha atuação no Direito Empresarial também tem relação direta
                  com a minha trajetória. Além da formação administrativa, fui
                  microempreendedora durante alguns anos e conheci, na prática,
                  os desafios de administrar um pequeno negócio.
                </p>
                <p>
                  Sei que o pequeno empresário muitas vezes precisa cuidar de
                  tudo ao mesmo tempo e tomar decisões importantes sem contar
                  com uma estrutura jurídica própria. Contratos, cobranças,
                  execuções, relações trabalhistas, questões societárias e
                  sucessórias fazem parte dessa realidade e, quando não recebem
                  a orientação adequada, podem se transformar em problemas
                  maiores.
                </p>
                <p>
                  É por isso que, na área empresarial, minha atuação é
                  especialmente voltada à advocacia consultiva e à assessoria
                  jurídica, buscando oferecer ao empresário orientação próxima e
                  acessível, prevenir riscos e trazer maior segurança para suas
                  decisões e para o desenvolvimento do negócio.
                </p>
                <p>
                  Hoje, minha advocacia reúne diferentes experiências da minha
                  própria trajetória: a formação administrativa, a experiência
                  de empreender, a maternidade e o Direito.
                </p>
                <p className="text-ink-strong font-medium">
                  Experiências diferentes, mas que me ensinaram algo em comum:
                  antes de apresentar uma solução jurídica, é preciso entender a
                  realidade de quem está do outro lado.
                </p>
              </div>
            </div>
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
