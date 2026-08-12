import { ArrowRight } from "lucide-react";
import { situacoes } from "@/lib/content/situacoes";

export default function Situacoes() {
  return (
    <section className="bg-canvas py-20 lg:py-32" id="situacoes">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl surge">
          <h2 className="font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.12] tracking-[-0.02em] text-ink-strong">
            Por onde você está passando?
          </h2>
          <p className="mt-5 text-lg text-ink medida">
            Você não precisa saber o nome jurídico do seu problema. Encontre
            abaixo a frase que mais se parece com a sua situação. Ela já abre
            uma conversa comigo com o assunto preenchido.
          </p>
        </div>

        <ul className="mt-14 border-t border-hairline">
          {situacoes.map((s) => (
            <li key={s.titulo} className="border-b border-hairline">
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 lg:py-8
                  transition-[padding-left,background-color] duration-300 [transition-timing-function:var(--ease-out-quart)]
                  hover:bg-surface hover:pl-5 lg:hover:pl-7"
              >
                <div>
                  <h3 className="font-serif text-[1.3rem] lg:text-[1.6rem] leading-snug text-ink-strong transition-colors group-hover:text-rose-ink">
                    {s.titulo}
                  </h3>
                  <p className="mt-2 text-ink-muted lg:text-[1.02rem] medida">
                    {s.detalhe}
                  </p>
                </div>

                <div className="flex items-center gap-4 lg:gap-6 self-start pt-1.5">
                  <span className="hidden md:inline text-sm text-ink-muted whitespace-nowrap">
                    {s.area}
                  </span>
                  <span
                    className="grid place-items-center w-10 h-10 rounded-full border border-hairline text-rose-ink shrink-0
                      transition-[transform,background-color,border-color] duration-300 [transition-timing-function:var(--ease-out-quart)]
                      group-hover:bg-rose-ink group-hover:border-rose-ink group-hover:text-white group-hover:translate-x-1"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-ink-muted">
          Não achou a sua?{" "}
          <a
            href={situacoes[0].href.split("&text=")[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-ink font-medium underline underline-offset-4 decoration-rose-ink/30 hover:decoration-rose-ink transition-colors"
          >
            Me conte o que está acontecendo
          </a>{" "}
          e eu digo se é comigo.
        </p>
      </div>
    </section>
  );
}
