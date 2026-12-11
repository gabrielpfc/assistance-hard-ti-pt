import { siteContent } from "../data/siteContent";

export default function Stack() {
  const { stackSection } = siteContent;

  return (
    <section id="stack" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            {stackSection.title}
          </h2>
          <p className="mt-4 text-lg text-slate-600">{stackSection.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Núcleo principal */}
          <div className="rounded-2xl border-2 border-tech bg-gradient-to-b from-white to-light p-8">
            <span className="inline-block px-3 py-1 rounded-full bg-tech text-white text-xs font-bold uppercase tracking-wide mb-5">
              Núcleo principal
            </span>
            <h3 className="text-xl font-bold text-navy">
              {stackSection.coreTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {stackSection.coreDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {stackSection.core.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-xl bg-white border border-tech/30 text-sm font-semibold text-tech shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Capacidade complementar */}
          <div className="rounded-2xl border border-slate-200 bg-light p-8">
            <span className="inline-block px-3 py-1 rounded-full bg-navy text-white text-xs font-bold uppercase tracking-wide mb-5">
              Capacidade complementar
            </span>
            <h3 className="text-xl font-bold text-navy">
              {stackSection.complementTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {stackSection.complementDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {stackSection.complement.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-graphite shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}