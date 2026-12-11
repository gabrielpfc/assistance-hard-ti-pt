import { siteContent } from "../data/siteContent";

export default function Process() {
  const { processSection } = siteContent;

  return (
    <section id="processo" className="py-20 md:py-28 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {processSection.title}
          </h2>
          <p className="mt-4 text-lg text-white/70">
            {processSection.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSection.steps.map((step, index) => (
            <div
              key={step.number}
              className="relative rounded-2xl bg-white/5 border border-white/10 p-7 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-tech text-white font-bold text-lg">
                  {step.number}
                </span>
                {index < processSection.steps.length - 1 && (
                  <span className="hidden lg:block flex-1 h-px bg-white/20" />
                )}
              </div>
              <h3 className="text-base font-bold leading-snug">{step.title}</h3>
              <p className="mt-3 text-sm text-white/70 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}