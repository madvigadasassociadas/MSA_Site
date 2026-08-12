import type { ReactNode } from "react";
import { whatsappUrl } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

/** Todas as combinações abaixo foram verificadas em >= 4,5:1. */
const VARIANTES = {
  /** CTA principal sobre fundo claro, rosa profundo, 7,06:1 com branco */
  rosa: "bg-rose-ink text-white hover:bg-[#8d1745] shadow-sm",
  /** Verde reconhecível como WhatsApp, escurecido para passar contraste (6,64:1) */
  zap: "bg-zap text-white hover:bg-[#08582a] shadow-sm",
  /** Secundário sobre ameixa */
  contornoClaro:
    "border border-on-plum-muted/50 text-on-plum hover:bg-on-plum hover:text-plum",
  /** Secundário sobre claro */
  contornoEscuro:
    "border border-ink-muted/40 text-ink-strong hover:bg-ink-strong hover:text-canvas",
} as const;

const TAMANHOS = {
  sm: "px-5 py-2.5 text-sm gap-2",
  md: "px-7 py-3.5 text-[0.95rem] gap-2.5",
  lg: "px-8 py-4 text-base gap-3",
} as const;

type Props = {
  children: ReactNode;
  variant?: keyof typeof VARIANTES;
  size?: keyof typeof TAMANHOS;
  href?: string;
  /** Mostra o ícone do WhatsApp antes do texto */
  comIcone?: boolean;
  className?: string;
};

export default function BotaoWhatsApp({
  children,
  variant = "rosa",
  size = "md",
  href = whatsappUrl,
  comIcone = true,
  className = "",
}: Props) {
  const externo = href.startsWith("http");

  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center rounded-full font-medium
        transition-[background-color,color,transform] duration-200 [transition-timing-function:var(--ease-out-quart)]
        hover:-translate-y-0.5 ${VARIANTES[variant]} ${TAMANHOS[size]} ${className}`}
    >
      {comIcone && <WhatsAppIcon className="shrink-0" />}
      {children}
    </a>
  );
}
