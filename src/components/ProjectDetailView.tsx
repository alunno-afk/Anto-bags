import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckSquare, Square, Printer, RotateCcw } from 'lucide-react';
import { CrochetProject } from '../data/crochetCatalog';
import { ProjectMedia } from './ProjectMedia';
import { StitchSchemaDiagram } from './StitchSchemaDiagram';

interface ProjectDetailViewProps {
  project: CrochetProject;
  onBack: () => void;
  onGoToCalculator: () => void;
}

type DetailTab = 'materiali' | 'schema' | 'passaggi' | 'costi' | 'cura';

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  onBack,
  onGoToCalculator,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('materiali');
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const storageKey = `trama_uncinetto_steps_${project.id}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setCompletedSteps(JSON.parse(saved));
      } else {
        setCompletedSteps([]);
      }
    } catch {
      setCompletedSteps([]);
    }
    setActiveTab('materiali');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id, storageKey]);

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps((prev) => {
      const next = prev.includes(stepNumber)
        ? prev.filter((s) => s !== stepNumber)
        : [...prev, stepNumber];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  };

  const resetProgress = () => {
    setCompletedSteps([]);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Ignore
    }
  };

  const totalMaterialCost = project.materials.reduce(
    (sum, item) => sum + item.quantity * item.unitCostEur,
    0
  );
  const laborSuggested = project.timeBreakdown.totalHours * 12;
  const fullSuggestedPrice = (totalMaterialCost + 2.5 + laborSuggested) * 1.2;

  const formatEur = (val: number) =>
    val.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });

  const progressRatio =
    project.steps.length > 0
      ? Math.round((completedSteps.length / project.steps.length) * 100)
      : 0;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Breadcrumb / Back Action */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E7E5E0]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Torna al catalogo creazioni
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] border border-[#D6D3CD] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Stampa scheda
          </button>
        </div>
      </div>

      {/* Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-10 items-stretch border-b border-[#E7E5E0]">
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E7E5E0]">
            <ProjectMedia project={project} className="w-full h-full" />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-2">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>Difficoltà: {project.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.dimensions}</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-serif font-medium text-[#1C1917] mt-3 leading-[1.1] text-balance">
              {project.title}
            </h1>

            <p className="text-base text-[#57534E] mt-4 leading-relaxed">
              {project.subtitle}
            </p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-8 border-t border-[#E7E5E0]">
            <div>
              <dt className="text-xs text-[#57534E]">Uncinetto</dt>
              <dd className="text-base font-mono tabular-nums font-medium text-[#1C1917] mt-1">
                {project.hook.primaryMm}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#57534E]">Filato</dt>
              <dd className="text-base font-mono tabular-nums font-medium text-[#1C1917] mt-1">
                {project.yarn.weightGrams} g
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#57534E]">Tempo stimato</dt>
              <dd className="text-base font-mono tabular-nums font-medium text-[#1C1917] mt-1">
                {project.timeBreakdown.totalHours} ore
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#57534E]">Costo materiali</dt>
              <dd className="text-base font-mono tabular-nums font-medium text-[#2C4A3E] mt-1">
                {formatEur(totalMaterialCost)}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Section Navigation Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#EFECE6] rounded-lg overflow-x-auto my-8">
        {[
          { id: 'materiali', label: 'Filato, Uncinetto & Materiali' },
          { id: 'schema', label: 'Schemi & Punti' },
          { id: 'passaggi', label: `Passo per Passo (${completedSteps.length}/${project.steps.length})` },
          { id: 'costi', label: 'Costi Finali' },
          { id: 'cura', label: 'Cura & Manutenzione' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as DetailTab)}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'materiali' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E7E5E0] rounded-xl p-6">
              <h2 className="text-xl font-serif font-medium text-[#1C1917] pb-3 border-b border-[#E7E5E0]">
                Specifiche Filato e Uncinetto
              </h2>
              <dl className="divide-y divide-[#F2EFE9] text-sm mt-2">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Filato</dt>
                  <dd className="text-right font-medium text-[#1C1917]">{project.yarn.name}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Composizione</dt>
                  <dd className="text-right text-[#1C1917]">{project.yarn.composition}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Spessore / Titolo</dt>
                  <dd className="text-right font-mono tabular-nums text-[#1C1917]">
                    {project.yarn.thickness}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Metratura & Peso</dt>
                  <dd className="text-right font-mono tabular-nums text-[#1C1917]">
                    {project.yarn.lengthMeters} m · {project.yarn.weightGrams} g
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Campione 10×10 cm</dt>
                  <dd className="text-right text-[#1C1917]">{project.yarn.gauge10cm}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Uncinetto principale</dt>
                  <dd className="text-right font-mono tabular-nums font-medium text-[#2C4A3E]">
                    {project.hook.primaryMm}
                  </dd>
                </div>
                {project.hook.secondaryMm && (
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#57534E]">Uncinetto secondario</dt>
                    <dd className="text-right font-mono tabular-nums text-[#1C1917]">
                      {project.hook.secondaryMm}
                    </dd>
                  </div>
                )}
              </dl>
              <p className="text-xs text-[#57534E] mt-4 pt-3 border-t border-[#E7E5E0] leading-relaxed">
                <strong className="font-medium text-[#1C1917]">Nota tensione:</strong> {project.hook.tensionNote}
              </p>
            </div>

            <div className="bg-white border border-[#E7E5E0] rounded-xl p-6">
              <h2 className="text-xl font-serif font-medium text-[#1C1917] pb-3 border-b border-[#E7E5E0]">
                Tempo Necessario per Fase
              </h2>
              <div className="mt-4 space-y-3">
                {project.timeBreakdown.phases.map((phase, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-[#57534E]">{phase.label}</span>
                    <span className="font-mono tabular-nums text-[#1C1917] shrink-0">
                      {phase.minutes} min
                    </span>
                  </div>
                ))}
                <div className="pt-3 border-t border-[#E7E5E0] flex items-center justify-between text-sm font-semibold text-[#1C1917]">
                  <span>Tempo totale stimato</span>
                  <span className="font-mono tabular-nums text-[#2C4A3E]">
                    {project.timeBreakdown.totalHours} ore
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E7E5E0] rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E7E5E0]">
              <h2 className="text-xl font-serif font-medium text-[#1C1917]">
                Lista Completa Materiali Necessari
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E7E5E0] bg-[#FAF9F6] text-xs font-medium text-[#57534E]">
                    <th className="py-3 px-6">Materiale</th>
                    <th className="py-3 px-4">Categoria</th>
                    <th className="py-3 px-4">Quantità</th>
                    <th className="py-3 px-6 text-right">Subtotale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E5E0] text-sm">
                  {project.materials.map((item) => (
                    <tr key={item.id}>
                      <td className="py-4 px-6">
                        <div className="font-medium text-[#1C1917]">{item.name}</div>
                        <div className="text-xs text-[#57534E] mt-0.5">{item.specification}</div>
                      </td>
                      <td className="py-4 px-4 text-xs text-[#57534E]">{item.group}</td>
                      <td className="py-4 px-4 font-mono text-xs tabular-nums text-[#1C1917] whitespace-nowrap">
                        {item.quantity} {item.unitLabel}
                      </td>
                      <td className="py-4 px-6 font-mono text-sm tabular-nums text-right text-[#1C1917] whitespace-nowrap">
                        {formatEur(item.quantity * item.unitCostEur)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-[#FAF9F6] border-t border-[#E7E5E0]">
                    <td colSpan={3} className="py-4 px-6 text-sm font-medium text-[#1C1917]">
                      Totale materiale vivo necessario
                    </td>
                    <td className="py-4 px-6 text-base font-mono tabular-nums font-semibold text-right text-[#2C4A3E]">
                      {formatEur(totalMaterialCost)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'schema' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <StitchSchemaDiagram project={project} />

            <div className="bg-white border border-[#E7E5E0] rounded-xl p-6">
              <h3 className="text-lg font-serif font-medium text-[#1C1917] pb-3 border-b border-[#E7E5E0]">
                Legenda Punti Utilizzati
              </h3>
              <dl className="divide-y divide-[#F2EFE9] mt-2">
                {project.schema.symbols.map((sym) => (
                  <div key={sym.code} className="py-3">
                    <dt className="flex items-center gap-2.5 text-sm font-medium text-[#1C1917]">
                      <span className="font-mono text-xs text-[#2C4A3E] w-11 shrink-0">
                        {sym.abbr}
                      </span>
                      <span>{sym.name}</span>
                    </dt>
                    <dd className="text-xs text-[#57534E] mt-1 pl-[54px] leading-relaxed">
                      {sym.desc}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E7E5E0] rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E7E5E0]">
              <h2 className="text-xl font-serif font-medium text-[#1C1917]">
                Tabella Schema Giro per Giro
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E7E5E0] bg-[#FAF9F6] text-xs font-medium text-[#57534E]">
                    <th className="py-3 px-5">Giro / Sezione</th>
                    <th className="py-3 px-4">Maglie</th>
                    <th className="py-3 px-5">Sequenza Esecuzione</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E5E0] text-sm">
                  {project.schema.rounds.map((r, idx) => (
                    <tr key={idx} className="align-top">
                      <td className="py-4 px-5 font-medium text-[#1C1917] whitespace-nowrap">
                        {r.round}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs tabular-nums text-[#2C4A3E] whitespace-nowrap">
                        {r.stitches} m
                      </td>
                      <td className="py-4 px-5 text-[#1C1917] leading-relaxed">
                        <div>{r.pattern}</div>
                        {r.note && (
                          <div className="text-xs text-[#57534E] mt-1">Nota: {r.note}</div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'passaggi' && (
        <div className="max-w-3xl space-y-6">
          <div className="bg-white border border-[#E7E5E0] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-[#57534E]">Avanzamento Lavorazione</div>
              <div className="text-lg font-medium text-[#1C1917] mt-0.5 tabular-nums">
                {completedSteps.length} di {project.steps.length} passaggi completati ({progressRatio}%)
              </div>
            </div>
            {completedSteps.length > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] border border-[#D6D3CD] rounded-lg transition-colors self-start sm:self-auto cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Azzera checklist
              </button>
            )}
          </div>

          <div className="space-y-4">
            {project.steps.map((step) => {
              const isDone = completedSteps.includes(step.stepNumber);
              return (
                <div
                  key={step.stepNumber}
                  className={`bg-white border rounded-xl p-6 transition-colors ${
                    isDone ? 'border-[#2C4A3E]/40 bg-[#FAF9F6]' : 'border-[#E7E5E0]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => toggleStep(step.stepNumber)}
                      className="flex items-start gap-3.5 text-left cursor-pointer group"
                    >
                      <span className="mt-0.5 text-[#2C4A3E] shrink-0">
                        {isDone ? (
                          <CheckSquare className="w-5 h-5" />
                        ) : (
                          <Square className="w-5 h-5 text-[#A8A29E] group-hover:text-[#2C4A3E]" />
                        )}
                      </span>
                      <div>
                        <div className="text-xs text-[#57534E]">
                          Fase {step.stepNumber} · {step.phase} · {step.estimatedMinutes} min
                        </div>
                        <h3
                          className={`text-lg font-medium mt-0.5 ${
                            isDone ? 'line-through text-[#57534E]' : 'text-[#1C1917]'
                          }`}
                        >
                          {step.title}
                        </h3>
                      </div>
                    </button>
                  </div>

                  <p className="text-sm text-[#1C1917] leading-relaxed mt-4 pl-8">
                    {step.instruction}
                  </p>

                  <p className="text-xs text-[#2C4A3E] leading-relaxed mt-3 pl-8">
                    Consiglio tecnico: {step.tip}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'costi' && (
        <div className="max-w-3xl bg-white border border-[#E7E5E0] rounded-xl p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E7E5E0]">
            <div>
              <h2 className="text-2xl font-serif font-medium text-[#1C1917]">
                Analisi Costi Finali — {project.title}
              </h2>
              <p className="text-sm text-[#57534E] mt-1">
                Stima completa basata su prezzi medi di merceria italiana e filati certificati.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToCalculator}
              className="px-4 py-2 text-xs font-medium text-white bg-[#2C4A3E] hover:bg-[#223B31] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Personalizza nel calcolatore
            </button>
          </div>

          <dl className="divide-y divide-[#F2EFE9] text-sm mt-4">
            {project.materials.map((m) => (
              <div key={m.id} className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#1C1917]">
                  {m.name}{' '}
                  <span className="text-xs text-[#57534E]">
                    ({m.quantity} {m.unitLabel})
                  </span>
                </dt>
                <dd className="font-mono tabular-nums text-[#1C1917] shrink-0">
                  {formatEur(m.quantity * m.unitCostEur)}
                </dd>
              </div>
            ))}
            <div className="py-4 flex items-center justify-between font-medium text-[#1C1917]">
              <dt>Totale vivo materiali (realizzazione propria)</dt>
              <dd className="font-mono tabular-nums text-base text-[#2C4A3E]">
                {formatEur(totalMaterialCost)}
              </dd>
            </div>
            <div className="py-3.5 flex items-center justify-between text-[#57534E]">
              <dt>Packaging e cartellino (+ € 2,50)</dt>
              <dd className="font-mono tabular-nums">{formatEur(2.5)}</dd>
            </div>
            <div className="py-3.5 flex items-center justify-between text-[#57534E]">
              <dt>Valorizzazione lavoro ({project.timeBreakdown.totalHours} ore × € 12,00/h)</dt>
              <dd className="font-mono tabular-nums">{formatEur(laborSuggested)}</dd>
            </div>
            <div className="pt-5 flex items-baseline justify-between">
              <dt className="text-sm font-medium text-[#1C1917]">
                Valore di vendita consigliato (incl. margine 20%)
              </dt>
              <dd className="text-2xl font-serif font-semibold tabular-nums text-[#1C1917]">
                {formatEur(fullSuggestedPrice)}
              </dd>
            </div>
          </dl>
        </div>
      )}

      {activeTab === 'cura' && (
        <div className="max-w-4xl bg-white border border-[#E7E5E0] rounded-xl p-6 lg:p-8">
          <div className="pb-5 border-b border-[#E7E5E0]">
            <div className="text-xs text-[#57534E]">
              Protocollo specifico · {project.yarn.name}
            </div>
            <h2 className="text-2xl font-serif font-medium text-[#1C1917] mt-1">
              Cura e Manutenzione: {project.title}
            </h2>
          </div>

          <p className="text-sm text-[#1C1917] leading-relaxed mt-6">
            {project.care.summary}
          </p>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mt-6">
            <div className="pt-4 border-t border-[#E7E5E0]">
              <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                Lavaggio
              </dt>
              <dd className="text-sm text-[#1C1917] mt-1.5 leading-relaxed">
                {project.care.washing}
              </dd>
            </div>
            <div className="pt-4 border-t border-[#E7E5E0]">
              <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                Asciugatura e Bloccaggio
              </dt>
              <dd className="text-sm text-[#1C1917] mt-1.5 leading-relaxed">
                {project.care.dryingAndBlocking}
              </dd>
            </div>
            <div className="pt-4 border-t border-[#E7E5E0]">
              <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                Minuteria e Fodera
              </dt>
              <dd className="text-sm text-[#1C1917] mt-1.5 leading-relaxed">
                {project.care.hardwareAndLining}
              </dd>
            </div>
            <div className="pt-4 border-t border-[#E7E5E0]">
              <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                Conservazione
              </dt>
              <dd className="text-sm text-[#1C1917] mt-1.5 leading-relaxed">
                {project.care.storage}
              </dd>
            </div>
          </dl>

          <div className="mt-6 pt-4 border-t border-[#E7E5E0] text-sm text-[#2C4A3E]">
            <strong>Rimozione macchie:</strong> {project.care.stainTip}
          </div>
        </div>
      )}
    </div>
  );
};
