import { useState, type FormEvent } from "react";
import { Mail, Copy, Check, ExternalLink, Phone, MapPin } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Contact() {
  const { contactSection, contact } = siteContent;
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    name: "",
    company: "",
    city: contactSection.cities[0],
    projectType: contactSection.projectTypes[0],
    message: "",
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback para contextos sem clipboard API
      const ta = document.createElement("textarea");
      ta.value = contact.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Pedido de Orçamento — ${form.projectType} · ${form.name}`
    );
    const body = encodeURIComponent(
      [
        `Nome: ${form.name}`,
        `Empresa: ${form.company || "(não informada)"}`,
        `Cidade: ${form.city}`,
        `Tipo de Projeto: ${form.projectType}`,
        "",
        "Mensagem:",
        form.message,
      ].join("\n")
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contato" className="py-20 md:py-28 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            {contactSection.title}
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            {contactSection.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Formulário */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-1">
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-navy mb-1.5"
                >
                  Nome *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-tech/40 focus:border-tech transition"
                  placeholder="O seu nome"
                />
              </div>
              <div className="sm:col-span-1">
                <label
                  htmlFor="company"
                  className="block text-sm font-semibold text-navy mb-1.5"
                >
                  Empresa
                </label>
                <input
                  id="company"
                  type="text"
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-tech/40 focus:border-tech transition"
                  placeholder="Nome da empresa"
                />
              </div>
              <div>
                <label
                  htmlFor="city"
                  className="block text-sm font-semibold text-navy mb-1.5"
                >
                  Cidade
                </label>
                <select
                  id="city"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-tech/40 focus:border-tech transition"
                >
                  {contactSection.cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="projectType"
                  className="block text-sm font-semibold text-navy mb-1.5"
                >
                  Tipo de Projeto
                </label>
                <select
                  id="projectType"
                  value={form.projectType}
                  onChange={(e) =>
                    setForm({ ...form, projectType: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-tech/40 focus:border-tech transition"
                >
                  {contactSection.projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-navy mb-1.5"
                >
                  Mensagem *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-tech/40 focus:border-tech transition resize-y"
                  placeholder="Descreva o seu projeto, objetivos e prazos desejados…"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-tech text-white font-semibold hover:bg-navy transition-colors shadow-md shadow-tech/20"
            >
              <Mail className="w-4 h-4" />
              Enviar pedido por e-mail
            </button>
            <p className="mt-3 text-xs text-slate-500 text-center leading-relaxed">
              {contactSection.formNote}
            </p>
          </form>

          {/* Painel lateral */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl bg-navy text-white p-7">
              <h3 className="text-lg font-bold">Contacto direto</h3>
              <p className="mt-2 text-sm text-white/70">
                Fale diretamente connosco pelos canais oficiais.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-sm font-medium break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  {contact.email}
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-sm font-medium"
                >
                  <span className="flex items-center gap-2">
                    <Copy className="w-4 h-4 opacity-60" />
                    Copiar e-mail
                  </span>
                  {copied && (
                    <span className="flex items-center gap-1 text-emerald-400 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" />
                      {contactSection.copyEmailFeedback}
                    </span>
                  )}
                </button>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-sm font-medium"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  {contact.phone}
                </a>
              </div>
            </div>

            {/* Localizações oficiais */}
            <div className="rounded-2xl bg-white border border-slate-200 p-7">
              <h3 className="text-base font-bold text-navy flex items-center gap-2">
                <MapPin className="w-4 h-4 text-tech" />
                Onde estamos
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li>
                  <span className="block font-semibold text-navy">Lisboa, Portugal</span>
                  {siteContent.locations.lisbon.replace("Rua Fialho de Almeida, ", "")}
                </li>
                <li>
                  <span className="block font-semibold text-navy">Orlando, EUA</span>
                  {siteContent.locations.orlando.replace("W Pine St Ste 300, ", "").replace(", Estados Unidos", "")}
                </li>
                <li>
                  <span className="block font-semibold text-navy">Curitiba, Brasil (matriz)</span>
                  Rua Francisco Rocha, Batel
                </li>
              </ul>
              <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                {siteContent.locations.note}
              </p>
            </div>

            <a
              href={contact.parentSite}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 p-6 hover:border-tech transition-colors group"
            >
              <div>
                <span className="block text-sm font-bold text-navy">
                  {contact.parentSiteLabel}
                </span>
                <span className="block text-xs text-slate-500 mt-0.5">
                  Conheça a matriz no Brasil
                </span>
              </div>
              <ExternalLink className="w-5 h-5 text-tech group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}