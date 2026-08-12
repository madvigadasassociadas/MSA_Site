"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import { situacoes } from "@/lib/content/situacoes";

/*
 * O formulário anterior era falso: fazia console.log, exibia "Mensagem enviada
 * com sucesso!" e não mandava nada a lugar nenhum. Este monta a mensagem e
 * entrega no WhatsApp. Funciona hoje, sem backend, e sem prometer o que não
 * cumpre. Se um dia houver envio por e-mail de verdade, troca-se só o submit.
 */
export default function FormularioContato() {
  const [nome, setNome] = useState("");
  const [assunto, setAssunto] = useState("");
  const [mensagem, setMensagem] = useState("");

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const partes = [
      "Olá, Gláucia.",
      nome.trim() && `Meu nome é ${nome.trim()}.`,
      assunto && `Assunto: ${assunto}.`,
      mensagem.trim(),
    ].filter(Boolean);
    window.open(whatsappLink(partes.join(" ")), "_blank", "noopener,noreferrer");
  };

  const campo =
    "w-full px-4 py-3 rounded-md bg-surface border border-hairline text-ink " +
    "placeholder:text-ink-muted focus:outline-none focus:border-rose-ink " +
    "focus:ring-1 focus:ring-rose-ink transition-colors";

  return (
    <form onSubmit={enviar} className="space-y-5">
      <div>
        <label
          htmlFor="nome"
          className="block text-sm font-medium text-ink-strong mb-2"
        >
          Como você se chama?
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className={campo}
        />
      </div>

      <div>
        <label
          htmlFor="assunto"
          className="block text-sm font-medium text-ink-strong mb-2"
        >
          Sobre o que é?
        </label>
        <select
          id="assunto"
          name="assunto"
          value={assunto}
          onChange={(e) => setAssunto(e.target.value)}
          className={campo}
        >
          <option value="">Prefiro não dizer agora</option>
          {situacoes.map((s) => (
            <option key={s.area} value={s.area}>
              {s.area}
            </option>
          ))}
          <option value="Outro assunto">Outro assunto</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="mensagem"
          className="block text-sm font-medium text-ink-strong mb-2"
        >
          O que está acontecendo?
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={5}
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Escreva com as suas palavras. Não precisa organizar nada."
          className={`${campo} resize-y`}
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2.5 rounded-full bg-zap text-white
          px-7 py-3.5 font-medium shadow-sm
          transition-[background-color,transform] duration-200
          [transition-timing-function:var(--ease-out-quart)]
          hover:bg-[#08582a] hover:-translate-y-0.5"
      >
        Abrir no WhatsApp
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <p className="text-sm text-ink-muted medida">
        O botão abre o WhatsApp com essa mensagem já escrita. Você ainda pode
        revisar antes de enviar. Nada é gravado neste site.
      </p>
    </form>
  );
}
