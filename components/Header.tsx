"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site, whatsappUrlHeader } from "@/lib/site";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Sobre", href: "/sobre" },
    { name: "Áreas de Atuação", href: "/area-de-atuacao" },
    { name: "Contato", href: "/contato" },
  ];

  const whatsappUrl = whatsappUrlHeader;

  return (
    <header className="w-full absolute top-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-28">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <Image
                src="/images/brand/logo.png"
                alt={site.marca}
                width={220}
                height={73}
                loading="eager"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8 xl:space-x-10 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white hover:text-brand-pink text-[13px] font-medium uppercase tracking-[0.15em] transition-colors drop-shadow-sm"
              >
                {link.name}
              </Link>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              /* Texto ameixa sobre o rosa vivo: 6,92:1. Branco daria 2,71:1. */
              className="bg-rose text-plum-deep hover:bg-white border border-rose hover:border-white px-7 py-3 rounded-full font-bold uppercase tracking-[0.15em] text-[11px] transition-colors"
            >
              Solicitar Reunião
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-brand-pink p-2 drop-shadow-sm"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-ink hover:text-rose-ink border-b border-hairline"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-6 px-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                /* Menu mobile abre sobre branco: aqui vale o rosa profundo (7,06:1). */
                className="block w-full text-center bg-rose-ink text-white border border-rose-ink px-6 py-3 rounded-full font-semibold uppercase tracking-wider text-sm hover:bg-[#8d1745] hover:border-[#8d1745] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Solicitar Reunião
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
