import { siteContent } from "../data/siteContent";

export default function Footer() {
  const { nav, contact, footer, brand } = siteContent;
  const year = new Date().getFullYear();
  return (
    <footer className="bg-graphite text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Marca */}
          <div>
            <img
              src="/images/logo-ah.png"
              alt="Assistance Hard TI"
              className="h-10 w-auto brightness-0 invert opacity-90"
            />
            <p className="mt-5 text-sm leading-relaxed text-white/60 max-w-xs">
              {footer.summary}
            </p>
          </div>

          {/* Links rápidos */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Links rápidos
            </h4>
            <ul className="space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={contact.parentSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {contact.parentSiteLabel} ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Contacto
            </h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {contact.phone}
                </a>
              </li>
              <li>Lisboa · Porto · Todo Portugal</li>
              <li>{siteContent.locations.note}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>
            © {year} {footer.copyrightOwner} — Todos os direitos reservados.
          </p>
          <p>
            {brand} · {footer.copyrightOwner === "Assistance Hard TI" ? "Brasil & Portugal" : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}