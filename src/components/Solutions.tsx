import { CheckCircle2 } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Solutions() {
  const { services, solutionsIntro } = siteContent;

  return (
    <section id="solucoes" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da seção */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            {solutionsIntro.title}
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            {solutionsIntro.subtitle}
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden hover:shadow-xl hover:shadow-navy/5 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden bg-light">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-lg font-bold text-navy leading-snug">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-tech shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          {/* Card CTA final para equilibrar a grelha */}
          <article className="flex flex-col items-center justify-center rounded-2xl bg-navy text-white p-8 text-center">
            <h3 className="text-xl font-bold">
              Precisa de algo personalizado?
            </h3>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">
              Desenvolvimento sob medida com contratação e pagamento ágil por
              projeto desenvolvido.
            </p>
            <a
              href="#contato"
              className="mt-6 inline-flex items-center px-5 py-2.5 rounded-xl bg-tech text-white text-sm font-semibold hover:bg-white hover:text-navy transition-colors"
            >
              Falar com a equipa
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}