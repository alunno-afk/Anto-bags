import React, { useState } from 'react';
import { Plus, Trash2, Copy, Check, RotateCcw } from 'lucide-react';
import { CROCHET_PROJECTS } from '../data/crochetCatalog';

interface CustomMaterialRow {
  id: string;
  name: string;
  quantity: number;
  unitCostEur: number;
}

export const CostCalculator: React.FC = () => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(CROCHET_PROJECTS[0].id);
  const initialProject = CROCHET_PROJECTS[0];

  const [rows, setRows] = useState<CustomMaterialRow[]>(
    initialProject.materials.map((m) => ({
      id: m.id,
      name: m.name,
      quantity: m.quantity,
      unitCostEur: m.unitCostEur,
    }))
  );
  const [hoursWorked, setHoursWorked] = useState<number>(initialProject.timeBreakdown.totalHours);
  const [hourlyRateEur, setHourlyRateEur] = useState<number>(12);
  const [packagingCostEur, setPackagingCostEur] = useState<number>(2.5);
  const [marginPercent, setMarginPercent] = useState<number>(20);
  const [copied, setCopied] = useState(false);

  const loadTemplate = (projectId: string) => {
    setSelectedTemplateId(projectId);
    const found = CROCHET_PROJECTS.find((p) => p.id === projectId);
    if (!found) return;
    setRows(
      found.materials.map((m) => ({
        id: m.id,
        name: m.name,
        quantity: m.quantity,
        unitCostEur: m.unitCostEur,
      }))
    );
    setHoursWorked(found.timeBreakdown.totalHours);
  };

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name: 'Nuovo materiale o minuteria',
        quantity: 1,
        unitCostEur: 2.0,
      },
    ]);
  };

  const updateRow = (id: string, field: keyof CustomMaterialRow, value: string | number) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const removeRow = (id: string) => {
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  const materialsTotal = rows.reduce(
    (sum, item) => sum + Math.max(0, item.quantity) * Math.max(0, item.unitCostEur),
    0
  );
  const laborTotal = Math.max(0, hoursWorked) * Math.max(0, hourlyRateEur);
  const baseProductionCost = materialsTotal + Math.max(0, packagingCostEur);
  const fullCostWithLabor = baseProductionCost + laborTotal;
  const suggestedRetailPrice = fullCostWithLabor * (1 + Math.max(0, marginPercent) / 100);

  const formatEur = (val: number) =>
    val.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });

  const copySummary = async () => {
    const projectTitle =
      CROCHET_PROJECTS.find((p) => p.id === selectedTemplateId)?.title ?? 'Progetto Personalizzato';
    const lines = [
      `Preventivo Uncinetto — ${projectTitle}`,
      ...rows.map(
        (r) => `- ${r.name} (×${r.quantity}): ${formatEur(r.quantity * r.unitCostEur)}`
      ),
      `Packaging & Cartellino: ${formatEur(packagingCostEur)}`,
      `Totale Materiali: ${formatEur(baseProductionCost)}`,
      `Manodopera (${hoursWorked} h × ${formatEur(hourlyRateEur)}/h): ${formatEur(laborTotal)}`,
      `Margine Atelier (+${marginPercent}%): ${formatEur(suggestedRetailPrice - fullCostWithLabor)}`,
      `Prezzo Finale Consigliato: ${formatEur(suggestedRetailPrice)}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted frames; ignore silently
    }
  };

  return (
    <section id="calcolatore-costi" className="py-16 border-t border-[#E7E5E0]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2">
            Preventivo & Sostenibilità Artigianale
          </p>
          <h2 className="text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] leading-tight">
            Calcolatore Costi Finali
          </h2>
          <p className="text-sm text-[#57534E] mt-3 leading-relaxed">
            Carica uno dei modelli del catalogo o personalizza le voci di spesa per conoscere il costo vivo dei materiali, il valore del tempo impiegato e il prezzo finale consigliato.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <label htmlFor="template-select" className="sr-only">
            Scegli modello di partenza
          </label>
          <select
            id="template-select"
            value={selectedTemplateId}
            onChange={(e) => loadTemplate(e.target.value)}
            className="px-3.5 py-2 text-sm bg-white border border-[#D6D3CD] rounded-lg text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#2C4A3E]/30"
          >
            {CROCHET_PROJECTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} ({p.category})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => loadTemplate(selectedTemplateId)}
            className="p-2 text-[#57534E] hover:text-[#1C1917] bg-white border border-[#D6D3CD] rounded-lg transition-colors cursor-pointer"
            title="Ripristina valori originali"
            aria-label="Ripristina valori originali"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Editable BOM */}
        <div className="lg:col-span-7 bg-white border border-[#E7E5E0] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E7E5E0]">
            <h3 className="text-base font-semibold text-[#1C1917]">
              Distinta Materiali e Forniture
            </h3>
            <button
              type="button"
              onClick={addRow}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#2C4A3E] bg-[#2C4A3E]/8 hover:bg-[#2C4A3E]/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Aggiungi voce
            </button>
          </div>

          <div className="space-y-3">
            {rows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-12 gap-3 items-center py-2 border-b border-[#F2EFE9] last:border-b-0"
              >
                <div className="col-span-12 sm:col-span-6">
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                    aria-label="Nome materiale"
                    className="w-full px-3 py-1.5 text-sm bg-[#FAF9F6] border border-[#E7E5E0] rounded-md text-[#1C1917] focus:outline-none focus:border-[#2C4A3E]"
                  />
                </div>
                <div className="col-span-4 sm:col-span-2">
                  <label className="block text-[11px] text-[#57534E] sm:hidden mb-0.5">Qtà</label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={row.quantity}
                    onChange={(e) => updateRow(row.id, 'quantity', parseFloat(e.target.value) || 0)}
                    aria-label="Quantità"
                    className="w-full px-2.5 py-1.5 text-sm font-mono tabular-nums bg-[#FAF9F6] border border-[#E7E5E0] rounded-md text-[#1C1917] focus:outline-none focus:border-[#2C4A3E]"
                  />
                </div>
                <div className="col-span-5 sm:col-span-2">
                  <label className="block text-[11px] text-[#57534E] sm:hidden mb-0.5">€ cad.</label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={row.unitCostEur}
                    onChange={(e) =>
                      updateRow(row.id, 'unitCostEur', parseFloat(e.target.value) || 0)
                    }
                    aria-label="Costo unitario in euro"
                    className="w-full px-2.5 py-1.5 text-sm font-mono tabular-nums bg-[#FAF9F6] border border-[#E7E5E0] rounded-md text-[#1C1917] focus:outline-none focus:border-[#2C4A3E]"
                  />
                </div>
                <div className="col-span-3 sm:col-span-2 flex items-center justify-end gap-2">
                  <span className="text-xs font-mono tabular-nums font-medium text-[#1C1917]">
                    {formatEur(row.quantity * row.unitCostEur)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeRow(row.id)}
                    aria-label="Rimuovi voce"
                    className="p-1.5 text-[#A8A29E] hover:text-red-700 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-5 border-t border-[#E7E5E0]">
            <div>
              <label htmlFor="calc-hours" className="block text-xs font-medium text-[#57534E] mb-1.5">
                Tempo di lavoro (ore)
              </label>
              <input
                id="calc-hours"
                type="number"
                min="0"
                step="0.5"
                value={hoursWorked}
                onChange={(e) => setHoursWorked(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF9F6] border border-[#E7E5E0] rounded-lg text-[#1C1917]"
              />
            </div>
            <div>
              <label htmlFor="calc-rate" className="block text-xs font-medium text-[#57534E] mb-1.5">
                Tariffa oraria (€/ora)
              </label>
              <input
                id="calc-rate"
                type="number"
                min="0"
                step="1"
                value={hourlyRateEur}
                onChange={(e) => setHourlyRateEur(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF9F6] border border-[#E7E5E0] rounded-lg text-[#1C1917]"
              />
            </div>
            <div>
              <label htmlFor="calc-pack" className="block text-xs font-medium text-[#57534E] mb-1.5">
                Packaging & Dust bag (€)
              </label>
              <input
                id="calc-pack"
                type="number"
                min="0"
                step="0.5"
                value={packagingCostEur}
                onChange={(e) => setPackagingCostEur(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF9F6] border border-[#E7E5E0] rounded-lg text-[#1C1917]"
              />
            </div>
          </div>
        </div>

        {/* Right: Cost Summary Output */}
        <div className="lg:col-span-5 bg-white border border-[#E7E5E0] rounded-xl p-6 lg:p-8">
          <p className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
            Riepilogo Economico
          </p>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-[#F2EFE9]">
              <span className="text-[#57534E]">Solo filati e minuteria</span>
              <span className="font-mono tabular-nums font-medium text-[#1C1917]">
                {formatEur(materialsTotal)}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#F2EFE9]">
              <span className="text-[#57534E]">Costo vivo totale (con packaging)</span>
              <span className="font-mono tabular-nums font-medium text-[#1C1917]">
                {formatEur(baseProductionCost)}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#F2EFE9]">
              <span className="text-[#57534E]">
                Manodopera ({hoursWorked} h × {formatEur(hourlyRateEur)})
              </span>
              <span className="font-mono tabular-nums font-medium text-[#1C1917]">
                {formatEur(laborTotal)}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#F2EFE9]">
              <label htmlFor="calc-margin" className="text-[#57534E]">
                Margine laboratorio (%)
              </label>
              <input
                id="calc-margin"
                type="number"
                min="0"
                max="200"
                step="5"
                value={marginPercent}
                onChange={(e) => setMarginPercent(parseFloat(e.target.value) || 0)}
                className="w-20 px-2.5 py-1 text-right text-sm font-mono tabular-nums bg-[#FAF9F6] border border-[#E7E5E0] rounded-md text-[#1C1917]"
              />
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#E7E5E0] flex items-baseline justify-between">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-[#2C4A3E]">
                Prezzo Finale Consigliato
              </div>
              <div className="text-xs text-[#57534E] mt-0.5">
                Per uso proprio: costo materiali {formatEur(baseProductionCost)}
              </div>
            </div>
            <div className="text-3xl font-serif font-semibold tabular-nums text-[#1C1917]">
              {formatEur(suggestedRetailPrice)}
            </div>
          </div>

          <button
            type="button"
            onClick={copySummary}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#2C4A3E] hover:bg-[#223B31] rounded-lg transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Preventivo copiato negli appunti' : 'Copia scheda costi'}
          </button>
        </div>
      </div>
    </section>
  );
};
