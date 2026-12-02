/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  CATEGORIES,
  CROCHET_PROJECTS,
  CrochetProject,
  ProjectCategory,
} from './data/crochetCatalog';
import { ProjectMedia } from './components/ProjectMedia';
import { ProjectDetailView } from './components/ProjectDetailView';
import { YarnHookMatrix } from './components/YarnHookMatrix';
import { CostCalculator } from './components/CostCalculator';
import { CareGuideOverview } from './components/CareGuideOverview';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'Tutti' | ProjectCategory>('Tutti');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<CrochetProject | null>(null);

  const filteredProjects = useMemo(() => {
    return CROCHET_PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'Tutti' || project.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.yarn.name.toLowerCase().includes(q) ||
        project.hook.primaryMm.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const navigateToSection = (sectionId: string) => {
    if (activeProject) {
      setActiveProject(null);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getMaterialTotal = (project: CrochetProject) =>
    project.materials.reduce((sum, item) => sum + item.quantity * item.unitCostEur, 0);

  const formatEur = (val: number) =>
    val.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1917]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-xs border-b border-[#E7E5E0]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveProject(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xl font-serif font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Trama & Uncinetto
          </button>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]">
            <button
              type="button"
              onClick={() => navigateToSection('progetti')}
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Progetti
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('filati-uncinetti')}
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Filati & Uncinetti
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('calcolatore-costi')}
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Calcolatore Costi
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('cura-manutenzione')}
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cura Borse
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => navigateToSection('calcolatore-costi')}
              className="px-4 py-2 text-xs font-medium text-white bg-[#2C4A3E] hover:bg-[#223B31] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Calcola Preventivo
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {activeProject ? (
          <ProjectDetailView
            project={activeProject}
            onBack={() => setActiveProject(null)}
            onGoToCalculator={() => navigateToSection('calcolatore-costi')}
          />
        ) : (
          <>
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 pt-12 pb-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-between py-2">
                  <div>
                    <p className="text-xs font-medium tracking-widest uppercase text-[#57534E]">
                      Archivio Tecnico di Maglieria & Pelletteria Tessile
                    </p>
                    <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-serif font-medium text-[#1C1917] leading-[1.08] mt-4 text-balance">
                      Base completa per borse, accessori e oggetti all’uncinetto
                    </h1>
                    <p className="text-base text-[#57534E] mt-5 leading-relaxed max-w-xl">
                      Schede operative complete per progettare e realizzare borse strutturate, porta cellulari, portafogli, cesti, addobbi e bigiotteria: filati, uncinetto adatto, schemi grafici, spiegazioni passo per passo, costi reali e manutenzione di ogni singolo modello.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mt-8">
                    <button
                      type="button"
                      onClick={() => navigateToSection('progetti')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2C4A3E] hover:bg-[#223B31] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Esplora i modelli
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToSection('filati-uncinetti')}
                      className="px-5 py-2.5 text-sm font-medium text-[#1C1917] bg-white border border-[#D6D3CD] hover:border-[#1C1917] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Guida filati e uncinetti
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <figure className="h-full flex flex-col">
                    <div className="aspect-[4/3] lg:h-full w-full rounded-xl overflow-hidden border border-[#E7E5E0] bg-[#EFECE6]">
                      <img
                        src="/src/assets/images/bag_bucket_cordino_1796209398011.jpg"
                        alt="Borsa Secchiello Verbena realizzata all'uncinetto in cordino Thai verde salvia"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="text-xs font-serif italic text-[#57534E] mt-2.5">
                      Fig. 1 — Borsa Secchiello Verbena in cordino Thai da 2,5 mm, uncinetto 4,0 mm e minuteria in ottone spazzolato.
                    </figcaption>
                  </figure>
                </div>
              </div>

              {/* Full-width 4-Column Quantitative Strip below Hero Split */}
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-[#E7E5E0]">
                <div>
                  <dt className="text-xs text-[#57534E]">Modelli in Archivio</dt>
                  <dd className="text-2xl font-serif font-medium tabular-nums text-[#1C1917] mt-1">
                    7 Schede Complete
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#57534E]">Categorie Coperte</dt>
                  <dd className="text-2xl font-serif font-medium text-[#1C1917] mt-1">
                    Borse, Piccola Pelletteria, Casa
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#57534E]">Calibri Uncinetto</dt>
                  <dd className="text-2xl font-serif font-medium tabular-nums text-[#1C1917] mt-1">
                    1,25 mm – 8,0 mm
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#57534E]">Protocolli di Cura</dt>
                  <dd className="text-2xl font-serif font-medium text-[#2C4A3E] mt-1">
                    Specifici per ogni borsa
                  </dd>
                </div>
              </dl>
            </section>

            {/* Main Workspace Container */}
            <div className="max-w-7xl mx-auto px-6">
              {/* Catalog Section */}
              <section id="progetti" className="py-14 border-t border-[#E7E5E0]">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                  <div>
                    <p className="text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2">
                      Catalogo Tecnico & Schemi
                    </p>
                    <h2 className="text-3xl lg:text-4xl font-serif font-medium text-[#1C1917]">
                      Creazioni all’Uncinetto
                    </h2>
                  </div>

                  {/* Search Input */}
                  <div className="relative w-full lg:w-72">
                    <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cerca borsa, filato o mm..."
                      aria-label="Cerca creazione per nome, filato o uncinetto"
                      className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-[#D6D3CD] rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#2C4A3E]"
                    />
                  </div>
                </div>

                {/* Category Filter Bar */}
                <div className="flex items-center gap-1.5 p-1 bg-[#EFECE6] rounded-lg overflow-x-auto mb-10">
                  {CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedCategory === category
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* 3-Column Uniform Product Grid */}
                {filteredProjects.length === 0 ? (
                  <div className="bg-white border border-[#E7E5E0] rounded-xl p-12 text-center">
                    <p className="text-base font-medium text-[#1C1917]">
                      Nessuna creazione trovata per "{searchQuery}"
                    </p>
                    <p className="text-sm text-[#57534E] mt-1">
                      Prova a selezionare un’altra categoria o a cercare per tipo di filato (es. Rafia, Cordino, Cotone).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory('Tutti');
                        setSearchQuery('');
                      }}
                      className="mt-5 px-4 py-2 text-xs font-medium text-white bg-[#2C4A3E] rounded-lg cursor-pointer"
                    >
                      Mostra tutti i modelli
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {filteredProjects.map((project) => {
                      const materialCost = getMaterialTotal(project);
                      return (
                        <article
                          key={project.id}
                          className="group bg-white border border-[#E7E5E0] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                        >
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="text-left flex-1 flex flex-col cursor-pointer"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E7E5E0]">
                              <ProjectMedia project={project} className="w-full h-full" />
                            </div>

                            <div className="p-6 flex-1 flex flex-col justify-between w-full">
                              <div>
                                {/* Unboxed zero-pill metadata */}
                                <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-1.5">
                                  <span>{project.category}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono tabular-nums">
                                    Uncinetto {project.hook.primaryMm}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono tabular-nums">
                                    {project.timeBreakdown.totalHours} ore
                                  </span>
                                </div>

                                <h3 className="text-xl font-serif font-medium text-[#1C1917] mt-2 group-hover:text-[#2C4A3E] transition-colors">
                                  {project.title}
                                </h3>

                                <p className="text-sm text-[#57534E] mt-2 line-clamp-2 leading-relaxed">
                                  {project.subtitle}
                                </p>
                              </div>

                              <div className="mt-5 pt-4 border-t border-[#F2EFE9] flex items-center justify-between text-xs">
                                <span className="text-[#57534E]">
                                  Materiali:{' '}
                                  <strong className="font-mono tabular-nums font-medium text-[#1C1917]">
                                    {formatEur(materialCost)}
                                  </strong>
                                </span>
                                <span className="font-medium text-[#2C4A3E] inline-flex items-center gap-1">
                                  Scheda e schema
                                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                                </span>
                              </div>
                            </div>
                          </button>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Yarn & Hook Compatibility Matrix */}
              <YarnHookMatrix />

              {/* Cost & Retail Price Calculator */}
              <CostCalculator />

              {/* Individual Bag & Item Care Guide */}
              <CareGuideOverview onSelectProject={(p) => setActiveProject(p)} />
            </div>
          </>
        )}
      </main>

      <footer className="border-t border-[#E7E5E0] bg-white mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            <span className="font-serif text-sm font-semibold text-[#1C1917]">
              Trama & Uncinetto
            </span>{' '}
            — Base tecnica per borse, piccola pelletteria tessile, casa e bigiotteria.
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigateToSection('progetti')}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Modelli
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('filati-uncinetti')}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Filati
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('calcolatore-costi')}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Costi
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('cura-manutenzione')}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Manutenzione
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
