import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CROCHET_PROJECTS, CrochetProject } from '../data/crochetCatalog';

interface CareGuideOverviewProps {
  onSelectProject: (project: CrochetProject) => void;
}

export const CareGuideOverview: React.FC<CareGuideOverviewProps> = ({ onSelectProject }) => {
  const [selectedId, setSelectedId] = useState<string>(CROCHET_PROJECTS[0].id);
  const activeProject = CROCHET_PROJECTS.find((p) => p.id === selectedId) ?? CROCHET_PROJECTS[0];

  return (
    <section id="cura-manutenzione" className="py-16 border-t border-[#E7E5E0]">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2">
          Conservazione & Longevità
        </p>
        <h2 className="text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] leading-tight">
          Cura e Manutenzione di Ogni Singola Creazione
        </h2>
        <p className="text-sm text-[#57534E] mt-3 leading-relaxed">
          Ogni filato reagisce in modo diverso a acqua, vapore e carico. Seleziona una borsa o un accessorio per consultare il protocollo specifico di lavaggio, bloccaggio, protezione minuteria e conservazione.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 bg-white border border-[#E7E5E0] rounded-xl divide-y divide-[#E7E5E0] overflow-hidden">
          {CROCHET_PROJECTS.map((item) => {
            const isActive = item.id === activeProject.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left px-5 py-4 transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                  isActive ? 'bg-[#2C4A3E] text-white' : 'hover:bg-[#FAF9F6] text-[#1C1917]'
                }`}
              >
                <div className="min-w-0">
                  <div className={`text-xs ${isActive ? 'text-white/80' : 'text-[#57534E]'}`}>
                    {item.category} · {item.yarn.name.split(' ')[0]} {item.yarn.name.split(' ')[1] ?? ''}
                  </div>
                  <div className="text-sm font-medium truncate mt-0.5">{item.title}</div>
                </div>
                <ArrowRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#A8A29E]'}`} />
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-white border border-[#E7E5E0] rounded-xl p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E7E5E0]">
            <div>
              <div className="text-xs text-[#57534E]">
                {activeProject.category} · {activeProject.yarn.composition}
              </div>
              <h3 className="text-2xl font-serif font-medium text-[#1C1917] mt-1">
                {activeProject.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              className="px-4 py-2 text-xs font-medium text-[#2C4A3E] border border-[#2C4A3E]/30 rounded-lg hover:bg-[#2C4A3E]/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Apri scheda progetto completa
            </button>
          </div>

          <p className="text-sm text-[#1C1917] leading-relaxed mt-6 mb-6">
            {activeProject.care.summary}
          </p>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div className="pt-4 border-t border-[#E7E5E0]">
              <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                Lavaggio Consigliato
              </dt>
              <dd className="text-sm text-[#1C1917] mt-1.5 leading-relaxed">
                {activeProject.care.washing}
              </dd>
            </div>
            <div className="pt-4 border-t border-[#E7E5E0]">
              <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                Asciugatura e Ripristino Forma
              </dt>
              <dd className="text-sm text-[#1C1917] mt-1.5 leading-relaxed">
                {activeProject.care.dryingAndBlocking}
              </dd>
            </div>
            <div className="pt-4 border-t border-[#E7E5E0]">
              <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                Minuteria, Catene e Fodera
              </dt>
              <dd className="text-sm text-[#1C1917] mt-1.5 leading-relaxed">
                {activeProject.care.hardwareAndLining}
              </dd>
            </div>
            <div className="pt-4 border-t border-[#E7E5E0]">
              <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                Conservazione e Macchie
              </dt>
              <dd className="text-sm text-[#1C1917] mt-1.5 leading-relaxed">
                {activeProject.care.storage} <span className="block mt-1 text-[#2C4A3E]">{activeProject.care.stainTip}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};
