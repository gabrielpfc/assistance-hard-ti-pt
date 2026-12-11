import { MapPin, Video, ReceiptText, Building2 } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Presence() {
  const { presenceSection, presence, team } = siteContent;
  const { images } = presenceSection;

  return (
    <section id="presenca" className="py-20 md:py-28 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            {presenceSection.title}
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            {presenceSection.subtitle}
          </p>
        </div>

        {/* Mapa global */}
        <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg shadow-navy/5 mb-12">
          <img
            src={images.map}
            alt={images.mapAlt}
            className="w-full h-auto"
            loading="lazy"
          />
        </div>

        {/* Três pilares */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {/* Ponte Brasil-Portugal */}
          <div className="rounded-2xl bg-white border border-slate-200 p-7">
            <div className="w-11 h-11 rounded-xl bg-tech/10 flex items-center justify-center mb-5">
              <MapPin className="w-5 h-5 text-tech" />
            </div>
            <h3 className="text-lg font-bold text-navy">
              {presenceSection.bridgeTitle}
            </h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {presenceSection.bridgeText}
            </p>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-tech shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-navy">
                    {team.portugalEngineer.name}
                  </span>
                  <span className="block text-slate-500 text-xs">
                    {team.portugalEngineer.role}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Video className="w-4 h-4 text-tech shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-navy">
                    {team.brazilDirector.name}
                  </span>
                  <span className="block text-slate-500 text-xs">
                    {team.brazilDirector.role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Reuniões presenciais */}
          <div className="rounded-2xl bg-white border border-slate-200 p-7 md:row-span-1">
            <div className="w-11 h-11 rounded-xl bg-tech/10 flex items-center justify-center mb-5">
              <MapPin className="w-5 h-5 text-tech" />
            </div>
            <h3 className="text-lg font-bold text-navy">
              {presenceSection.meetingTitle}
            </h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {presence.meetingNote}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-light border border-slate-200">
              <MapPin className="w-4 h-4 text-tech" />
              <span className="text-sm font-semibold text-navy">
                {presence.meetingLocation}
              </span>
            </div>
          </div>

          {/* Transparência fiscal */}
          <div className="rounded-2xl bg-white border border-slate-200 p-7">
            <div className="w-11 h-11 rounded-xl bg-tech/10 flex items-center justify-center mb-5">
              <ReceiptText className="w-5 h-5 text-tech" />
            </div>
            <h3 className="text-lg font-bold text-navy">
              {presenceSection.fiscalTitle}
            </h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {presence.fiscalNote}
            </p>
          </div>
        </div>

        {/* Imagem workspace */}
        <div className="mt-12 rounded-2xl overflow-hidden border border-slate-200 shadow-lg shadow-navy/5">
          <img
            src={images.workspace}
            alt={images.workspaceAlt}
            className="w-full h-auto"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}