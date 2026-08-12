import Image from "next/image";
import { MapPin } from "lucide-react";
import BotaoWhatsApp from "@/components/ui/BotaoWhatsApp";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="hero"
      className="sobre-ameixa relative bg-plum text-on-plum overflow-hidden"
    >
      {/* Retrato sangrando na borda direita, assimetria proposital */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[46%]">
        <Image
          src="/images/team/glaucia.jpg"
          alt="Gláucia Miranda Pires, advogada de família, sentada em seu escritório"
          fill
          sizes="46vw"
          className="object-cover object-[center_18%]"
          loading="eager"
        />
        {/* Dissolve a foto no fundo em vez de cortá-la com uma linha dura */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, var(--color-plum) 0%, color-mix(in oklab, var(--color-plum) 55%, transparent) 26%, transparent 62%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="pt-36 pb-16 lg:pt-52 lg:pb-28 lg:max-w-[52%]">
          <h1 className="font-serif text-[clamp(2.1rem,5.4vw,3.9rem)] leading-[1.08] tracking-[-0.02em] text-white">
            Você não precisa entender de direito.
            <span className="block text-rose mt-3">
              Precisa saber qual é o próximo passo.
            </span>
          </h1>

          <p className="mt-8 text-[1.05rem] lg:text-lg leading-relaxed text-on-plum medida">
            Sou <strong className="font-semibold text-white">Gláucia
            Miranda Pires</strong>, advogada de família em Curitiba. Cuido de
            divórcio, guarda, pensão, inventário e medidas protetivas. Explico
            tudo sem juridiquês, e você sempre sabe em que pé está o seu caso.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <BotaoWhatsApp variant="zap" size="lg">
              Quero falar sobre o meu caso
            </BotaoWhatsApp>
            <BotaoWhatsApp
              variant="contornoClaro"
              size="lg"
              href="#como-funciona"
              comIcone={false}
            >
              Ver como funciona
            </BotaoWhatsApp>
          </div>
        </div>
      </div>

      {/* Retrato em telas pequenas: entra depois da mensagem, nunca antes */}
      <div className="lg:hidden relative h-[62vh] min-h-[380px] w-full">
        <Image
          src="/images/team/glaucia.jpg"
          alt="Gláucia Miranda Pires, advogada de família, sentada em seu escritório"
          fill
          sizes="100vw"
          className="object-cover object-[center_15%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, var(--color-plum) 0%, transparent 34%, transparent 72%, var(--color-plum) 100%)",
          }}
        />
      </div>

      {/* Faixa de localização */}
      <div className="relative border-t border-hairline-plum">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
          <span className="inline-flex items-center gap-2 text-on-plum-muted">
            <MapPin className="w-4 h-4 text-rose shrink-0" aria-hidden="true" />
            {site.endereco.completo}
          </span>
          {/* Telefone liga de verdade; o WhatsApp já tem os próprios botões. */}
          <a
            href={site.telefone.link}
            className="text-on-plum hover:text-rose transition-colors font-medium ml-auto"
          >
            {site.telefone.exibicao}
          </a>
        </div>
      </div>
    </section>
  );
}
