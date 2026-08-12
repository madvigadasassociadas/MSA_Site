import { depoimentos } from "@/lib/content/depoimentos";

/*
 * Todos os depoimentos herdados foram escritos quando o escritório tinha duas
 * advogadas ("as Dras.", "ambas", "elas"). São palavras de clientes reais e
 * não podem ser reescritas, então a seção fala do ESCRITÓRIO, e assim o plural
 * continua verdadeiro.
 *
 * Sem foto de rosto: os avatares herdados eram thumbnails de 32px vindos das
 * avaliações do Google, ou seja, rosto de gente real usado sem permissão clara.
 * Aqui vale só o nome de quem assinou.
 */
const [destaque, ...demais] = depoimentos;
const secundarios = demais.slice(0, 3);

export default function Depoimentos() {
  return (
    <section className="bg-canvas py-20 lg:py-32" id="depoimentos">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <h2 className="font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.12] tracking-[-0.02em] text-ink-strong max-w-2xl surge">
          O que dizem sobre o escritório
        </h2>

        {/* Um depoimento carrega o peso; os outros apoiam */}
        <figure className="mt-14 max-w-4xl">
          <blockquote className="font-serif text-[clamp(1.4rem,3.2vw,2.1rem)] leading-[1.35] tracking-[-0.01em] text-ink-strong">
            &ldquo;{destaque.texto}&rdquo;
          </blockquote>
          <figcaption className="mt-7 text-ink-muted">
            <span className="font-medium text-ink-strong">{destaque.nome}</span>
            {destaque.local && <span>, {destaque.local}</span>}
          </figcaption>
        </figure>

        <ul className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-3 border-t border-hairline pt-12">
          {secundarios.map((d) => (
            <li key={d.nome} className="flex flex-col">
              <p className="text-ink leading-relaxed flex-grow">
                &ldquo;{d.texto}&rdquo;
              </p>
              <p className="mt-5 text-sm font-medium text-ink-strong">
                {d.nome}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
