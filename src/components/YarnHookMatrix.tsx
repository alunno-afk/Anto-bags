import React, { useState } from 'react';
import { YARN_HOOK_GUIDE } from '../data/crochetCatalog';

type HookFilter = 'all' | 'fine' | 'medium' | 'thick';

export const YarnHookMatrix: React.FC = () => {
  const [filter, setFilter] = useState<HookFilter>('all');

  const filteredYarns = YARN_HOOK_GUIDE.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'fine') return item.id === 'cotone-pizzo' || item.id === 'cotone-cable';
    if (filter === 'medium') return item.id === 'thai-cord' || item.id === 'rafia-cellulosa';
    return item.id === 'fettuccia-lycra' || item.id === 'corda-cotone';
  });

  return (
    <section id="filati-uncinetti" className="py-16 border-t border-[#E7E5E0]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2">
            Prontuario Tecnico dei Materiali
          </p>
          <h2 className="text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] leading-tight">
            Abbinamento Filati e Uncinetti
          </h2>
          <p className="text-sm text-[#57534E] mt-3 leading-relaxed">
            La tenuta strutturale di una borsa o di un cesto dipende dal rapporto tra calibro del filato e numero dell’uncinetto. Usa la tabella per scegliere lo strumento adatto ed evitare pareti flosce o punti troppo rigidi.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EFECE6] rounded-lg self-start lg:self-auto shrink-0">
          {[
            { id: 'all', label: 'Tutti i calibri' },
            { id: 'fine', label: 'Fini (1–3 mm)' },
            { id: 'medium', label: 'Medi (3,5–5 mm)' },
            { id: 'thick', label: 'Grossi (6,5–9 mm)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as HookFilter)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-[#E7E5E0] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-[#E7E5E0] bg-[#FAF9F6] text-xs font-medium text-[#57534E]">
                <th className="py-3.5 px-5">Filato e Composizione</th>
                <th className="py-3.5 px-4">Spessore</th>
                <th className="py-3.5 px-4">Uncinetto Adatto</th>
                <th className="py-3.5 px-4">Campione 10×10 cm</th>
                <th className="py-3.5 px-4">Rigidità</th>
                <th className="py-3.5 px-4">Costo Medio</th>
                <th className="py-3.5 px-5">Utilizzo Consigliato</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E5E0] text-sm">
              {filteredYarns.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF9F6]/70 transition-colors align-top">
                  <td className="py-4 px-5">
                    <div className="font-medium text-[#1C1917]">{row.yarnName}</div>
                    <div className="text-xs text-[#57534E] mt-0.5">{row.composition}</div>
                    <div className="text-xs text-[#2C4A3E] mt-1.5">{row.notes}</div>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs tabular-nums text-[#1C1917] whitespace-nowrap">
                    {row.diameterOrTitle}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs tabular-nums font-medium text-[#2C4A3E] whitespace-nowrap">
                    {row.recommendedHookMm}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs tabular-nums text-[#57534E]">
                    {row.gauge10x10}
                  </td>
                  <td className="py-4 px-4 text-xs text-[#1C1917] whitespace-nowrap">
                    {row.stiffness}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs tabular-nums text-[#1C1917] whitespace-nowrap">
                    {row.avgPricePerKgEur}
                  </td>
                  <td className="py-4 px-5 text-xs text-[#57534E] leading-relaxed">
                    {row.idealProjects}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
