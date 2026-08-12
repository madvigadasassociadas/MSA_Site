import { Clock, Mail, MapPin, Phone } from "lucide-react";
import BotaoWhatsApp from "@/components/ui/BotaoWhatsApp";
import { site } from "@/lib/site";

const LEVAR = [
  "Um documento com foto",
  "Certidão de casamento ou de nascimento dos filhos, se houver",
  "Papéis dos bens envolvidos, se já tiver em mãos",
  "Conversas ou documentos que ajudem a contar a história",
];

export default function Contato() {
  return (
    <section
      className="sobre-ameixa bg-plum-deep text-on-plum py-20 lg:py-32"
      id="contato"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20">
          <div className="surge">
            <h2 className="font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.12] tracking-[-0.02em] text-white">
              Vamos conversar
            </h2>
            <p className="mt-5 text-lg text-on-plum medida">
              Me conte o que está acontecendo. Se o seu caso não for comigo, eu
              digo e indico quem possa ajudar.
            </p>

            <div className="mt-9">
              <BotaoWhatsApp variant="zap" size="lg">
                Chamar no WhatsApp
              </BotaoWhatsApp>
            </div>

            <dl className="mt-12 space-y-6 border-t border-hairline-plum pt-9">
              <div className="flex gap-4">
                <MapPin
                  className="w-5 h-5 text-rose shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Endereço</dt>
                  <dd className="text-on-plum">
                    {site.endereco.linha1}
                    <br />
                    {site.endereco.linha2}
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone
                  className="w-5 h-5 text-rose shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Telefone</dt>
                  <dd>
                    <a
                      href={site.telefone.link}
                      className="text-on-plum hover:text-rose transition-colors"
                    >
                      {site.telefone.exibicao}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail
                  className="w-5 h-5 text-rose shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">E-mail</dt>
                  <dd>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-on-plum hover:text-rose transition-colors break-all"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock
                  className="w-5 h-5 text-rose shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Horário</dt>
                  <dd className="text-on-plum">{site.horario}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:pt-4">
            <h3 className="font-serif text-2xl lg:text-[1.75rem] leading-snug text-white">
              O que levar na primeira conversa
            </h3>
            <ul className="mt-7 border-t border-hairline-plum">
              {LEVAR.map((item) => (
                <li
                  key={item}
                  className="py-4 border-b border-hairline-plum text-on-plum-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-on-plum medida">
              E se não tiver nada disso em mãos, venha assim mesmo. A gente
              descobre junto o que falta.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
