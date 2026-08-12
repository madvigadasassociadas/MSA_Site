import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PaginaHero from "@/components/ui/PaginaHero";
import FormularioContato from "./FormularioContato";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato | Gláucia Miranda Pires",
  description:
    "Escritório no centro de Curitiba. Fale por WhatsApp, telefone ou e-mail.",
};

const LEVAR = [
  "Um documento com foto",
  "Certidão de casamento ou de nascimento dos filhos, se houver",
  "Papéis dos bens envolvidos, se já tiver em mãos",
  "Conversas ou documentos que ajudem a contar a história",
];

export default function Contato() {
  return (
    <>
      <PaginaHero
        titulo="Contato"
        chamada="Me conte o que está acontecendo. Se o seu caso não for comigo, eu digo e indico quem possa ajudar."
      />

      <section className="bg-canvas py-20 lg:py-28" id="contato">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20">
            {/* Dados */}
            <div className="surge">
              <dl className="space-y-7">
                <div className="flex gap-4">
                  <MapPin
                    className="w-5 h-5 text-rose-ink shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-sm text-ink-muted mb-1">Escritório</dt>
                    <dd className="text-ink-strong">
                      {site.endereco.linha1}
                      <br />
                      {site.endereco.linha2}
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone
                    className="w-5 h-5 text-rose-ink shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-sm text-ink-muted mb-1">
                      Telefone e WhatsApp
                    </dt>
                    <dd>
                      <a
                        href={site.telefone.link}
                        className="text-ink-strong hover:text-rose-ink transition-colors"
                      >
                        {site.telefone.exibicao}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail
                    className="w-5 h-5 text-rose-ink shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-sm text-ink-muted mb-1">E-mail</dt>
                    <dd>
                      <a
                        href={`mailto:${site.email}`}
                        className="text-ink-strong hover:text-rose-ink transition-colors break-all"
                      >
                        {site.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock
                    className="w-5 h-5 text-rose-ink shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-sm text-ink-muted mb-1">Atendimento</dt>
                    <dd className="text-ink-strong">
                      {site.horario}
                      <span className="block text-ink-muted mt-1">
                        Nos fins de semana, mande WhatsApp que eu respondo assim que
                        puder.
                      </span>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-12 border-t border-hairline pt-9">
                <h2 className="font-serif text-xl lg:text-2xl text-ink-strong">
                  O que levar na primeira conversa
                </h2>
                <ul className="mt-5">
                  {LEVAR.map((item) => (
                    <li
                      key={item}
                      className="py-3 border-b border-hairline text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-ink medida">
                  E se não tiver nada disso em mãos, venha assim mesmo. A gente
                  descobre junto o que falta.
                </p>
              </div>
            </div>

            {/* Formulário */}
            <div>
              <h2 className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-tight tracking-[-0.02em] text-ink-strong">
                Escreva para mim
              </h2>
              <p className="mt-4 text-ink medida">
                Se preferir organizar as ideias antes de chamar no WhatsApp,
                use os campos abaixo.
              </p>
              <div className="mt-8">
                <FormularioContato />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Mapa do escritório" className="w-full h-[420px]">
        <iframe
          src="https://maps.google.com/maps?q=Rua%20S%C3%A3o%20Francisco%2C%20232%2C%20Curitiba&t=m&z=15&output=embed&iwloc=near"
          title="Mapa: Rua São Francisco, 232, Curitiba"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
