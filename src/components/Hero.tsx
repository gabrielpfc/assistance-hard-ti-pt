import { ArrowRight, Globe2 } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Hero() {
  const { hero, heroBadges } = siteContent;

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-light to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Texto */}
          <div className="order-2 lg:order-1">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-tech shadow-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-tech" />
                  {badge}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy leading-tight tracking-tight">
              {hero.title}{" "}
              <span className="text-tech">{hero.highlight}</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-tech text-white font-semibold hover:bg-navy transition-colors shadow-md shadow-tech/20"
              >
                {hero.primaryCta.label}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-navy font-semibold border border-slate-200 hover:border-tech hover:text-tech transition-colors"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
              <Globe2 className="w-4 h-4 text-tech shrink-0" />
              <span>
                Extensão europeia da{" "}
                <a
                  href={siteContent.contact.parentSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-tech font-medium hover:underline"
                >
                  Assistance Hard TI Brasil
                </a>
              </span>
            </div>
          </div>

          {/* Imagem */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-tech/10 to-navy/5 rounded-3xl blur-2xl" />
              <img
                src={hero.image}
                alt={hero.imageAlt}
                className="relative w-full h-auto rounded-2xl shadow-2xl shadow-navy/10 ring-1 ring-slate-200"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}