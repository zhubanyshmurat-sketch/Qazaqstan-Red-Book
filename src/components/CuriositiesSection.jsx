import React, { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const FEATURED_IDS = [
  'malus-sieversii',
  'tulipa-greigii',
  'saiga-tatarica',
  'ranodon-sibiricus',
  'panthera-uncia',
  'artemisia-cina',
  'phoenicopterus-roseus',
  'equus-hemionus',
];

export default function CuriositiesSection({ allSpecies, onSelectSpecies }) {
  const [filter, setFilter] = useState('featured');

  const items =
    filter === 'featured'
      ? FEATURED_IDS.map((id) => allSpecies.find((s) => s.id === id)).filter(Boolean)
      : filter === 'fauna'
      ? allSpecies.filter((s) => s.type === 'fauna')
      : filter === 'flora'
      ? allSpecies.filter((s) => s.type === 'flora')
      : allSpecies;

  return (
    <section id="curiosities" className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2D4F3E]">
              VII Бөлім • Ғылыми фактілер мұрағаты
            </span>
            <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#141816] sm:text-5xl">
              Қызықты ғылыми деректер
            </h2>
          </div>

          <div className="no-print flex flex-wrap gap-1.5">
            {[
              { id: 'featured', label: 'Таңдаулы (8)' },
              { id: 'fauna', label: `Жануарлар (${allSpecies.filter((s) => s.type === 'fauna').length})` },
              { id: 'flora', label: `Өсімдіктер (${allSpecies.filter((s) => s.type === 'flora').length})` },
              { id: 'all', label: `Барлығы (${allSpecies.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === tab.id
                    ? 'border-[#141816] bg-[#141816] text-white'
                    : 'border-[#E5E2DC] bg-white text-[#141816] hover:border-[#141816]/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((species) => {
            const isFlora = species.type === 'flora';
            return (
              <article
                key={species.id}
                onClick={() => onSelectSpecies(species)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSpecies(species);
                  }
                }}
                className="print-avoid-break group flex cursor-pointer flex-col justify-between rounded-sm border border-[#E5E2DC] bg-white p-5 transition-all hover:border-[#141816]/40 hover:shadow-sm"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                        isFlora ? 'text-[#2D4F3E]' : 'text-[#B91C1C]'
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {isFlora ? 'Флора дерегі' : 'Фауна дерегі'}
                    </span>
                    <span className="text-[10px] font-semibold text-[#525B56]">
                      {species.category} санат
                    </span>
                  </div>

                  <p className="font-serif-editorial text-lg leading-relaxed text-[#141816]">
                    «{species.funFact}»
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E5E2DC] pt-3">
                  <div>
                    <div className="text-xs font-bold text-[#141816] group-hover:text-[#B91C1C]">
                      {species.nameKk}
                    </div>
                    <div className="font-serif-editorial text-xs italic text-[#525B56]">
                      {species.nameLat}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#525B56] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141816]" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
