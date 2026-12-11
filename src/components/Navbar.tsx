import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { nav } = siteContent;

  const handleLinkClick = () => setOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/images/logo-ah.png"
              alt="Assistance Hard TI"
              className="h-9 w-auto"
            />
            <div className="hidden sm:block leading-tight">
              <span className="block font-bold text-navy text-sm">
                Assistance Hard TI
              </span>
              <span className="block text-[11px] text-slate-500 font-medium tracking-wide uppercase">
                Portugal · Lisboa &amp; Porto
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-tech transition-colors"
              >
                {item.label}
              </a>
            ))}
            {siteContent.contact.whatsappUrl && (
              <a
                href={siteContent.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-tech transition-colors"
              >
                <Phone className="w-4 h-4" />
                WhatsApp
              </a>
            )}
            <a
              href="#contato"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-tech text-white text-sm font-semibold hover:bg-navy transition-colors shadow-sm"
            >
              Pedir Orçamento
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Abrir menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-lg">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-light hover:text-tech transition-colors"
            >
              {item.label}
            </a>
          ))}
          {siteContent.contact.whatsappUrl && (
            <a
              href={siteContent.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-light transition-colors"
            >
              <Phone className="w-4 h-4" /> WhatsApp
            </a>
          )}
          <a
            href="#contato"
            onClick={handleLinkClick}
            className="block text-center px-3 py-2.5 rounded-lg bg-tech text-white text-sm font-semibold hover:bg-navy transition-colors"
          >
            Pedir Orçamento
          </a>
        </nav>
      )}
    </header>
  );
}