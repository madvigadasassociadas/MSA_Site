"use client";

import { useEffect, useState } from "react";
import WhatsAppIcon from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/site";

/**
 * Botão persistente de WhatsApp.
 *
 * Requer as âncoras `#hero` e `#contato` na página. Sem nenhuma das duas
 * o botão permanece oculto, e isso é proposital, para não aparecer em telas
 * que ainda não foram pensadas para ele.
 *
 * Some nos dois momentos em que seria redundante:
 *  - sobre o hero, que já tem o CTA principal;
 *  - sobre a seção de contato e o rodapé, que fecham a página.
 * Assim nunca há dois convites para a mesma ação na tela ao mesmo tempo.
 */
export default function BotaoFlutuante() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const finais = [
      document.getElementById("contato"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => el !== null);

    // O IntersectionObserver emite um callback inicial para cada alvo
    // observado, então o estado se resolve sozinho, sem setState síncrono aqui.
    let passouDoHero = !hero;
    const finaisAVista = new Set<Element>();

    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (entrada.target === hero) {
          passouDoHero = !entrada.isIntersecting;
        } else if (entrada.isIntersecting) {
          finaisAVista.add(entrada.target);
        } else {
          finaisAVista.delete(entrada.target);
        }
      }
      setVisivel(passouDoHero && finaisAVista.size === 0);
    });

    if (hero) observador.observe(hero);
    finais.forEach((el) => observador.observe(el));

    return () => observador.disconnect();
  }, []);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!visivel}
      tabIndex={visivel ? 0 : -1}
      aria-label="Falar sobre o meu caso no WhatsApp"
      title="Falar sobre o meu caso no WhatsApp"
      className={`fixed z-flutuante bottom-5 right-5 grid place-items-center
        w-14 h-14 rounded-full bg-zap text-white
        shadow-[0_6px_24px_-6px_rgba(28,14,18,0.55)]
        transition-[opacity,transform,background-color] duration-300
        [transition-timing-function:var(--ease-out-quart)]
        hover:bg-[#08582a] hover:scale-105
        ${
          visivel
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
}
