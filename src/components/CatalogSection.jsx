import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Filter, Search, X } from 'lucide-react';
import SpeciesImage from './SpeciesImage';
import { RARITY_CATEGORIES } from '../data/reference';

const CATEGORY_MAP = Object.fromEntries(RARITY_CATEGORIES.map((c) => [c.code, c]));

export default function CatalogSection({
  id,
  chapterLabel,
  title,
  subtitle,
  speciesList,
  accent = 'crimson', // 'crimson' for fauna, 'sage' for flora
  onSelectSpecies,
}) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedGroup, setSelectedGroup] = useState('ALL');

  const isFlora = accent === 'sage';
  const accentText = isFlora ? 'text-[#2D4F3E]' : 'text-[#B91C1C]';
  const accentBg = isFlora ? 'bg-[#2D4F3E]' : 'bg-[#B91C1C]';

  const groups = useMemo(() => {
    return ['ALL', ...Array.from(new Set(speciesList.map((s) => s.group)))];
  }, [speciesList]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return speciesList.filter((item) => {
      const matchesCat = selectedCategory === 'ALL' || item.category === selectedCategory;
      const matchesGroup = selectedGroup === 'ALL' || item.group === selectedGroup;
      const matchesQuery =
        !q ||
        item.nameKk.toLowerCase().includes(q) ||
        item.nameRu.toLowerCase().includes(q) ||
        item.nameLat.toLowerCase().includes(q) ||
        item.distribution.toLowerCase().includes(q);
      return matchesCat && matchesGroup && matchesQuery;
    });
  }, [speciesList, search, selectedCategory, selectedGroup]);

  return (
    <section
      id={id}
      className={`border-b border-[#E5E2DC] py-16 sm:py-24 ${
        isFlora ? 'bg-[#F5F6F2]' : 'bg-[#FAF9F6]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 md:flex-row md:items-end">
          <div>
            <span className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${accentText}`}>
              {chapterLabel}
            </span>
            <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#141816] sm:text-5xl">
              {title}
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-[#525B56]">{subtitle}</p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="no-print mb-8 flex flex-col gap-4 rounded-sm border border-[#E5E2DC] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525B56]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Қазақша, орысша немесе латынша іздеу..."
              className="w-full rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] py-2 pl-9 pr-8 text-sm text-[#141816] placeholder:text-[#525B56]/70 focus:border-[#141816] focus:bg-white focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#525B56] hover:text-[#141816]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Rarity Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#525B56]">
              <Filter className="h-3 w-3" /> Санат:
            </span>
            {['ALL', 'I', 'II', 'III', 'IV', 'V'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-sm border px-2.5 py-1 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? `${accentBg} border-transparent text-white`
                    : 'border-[#E5E2DC] bg-[#FAF9F6] text-[#141816] hover:border-[#141816]/40'
                }`}
              >
                {cat === 'ALL' ? 'Барлығы' : `${cat} санат`}
              </button>
            ))}
          </div>

          {/* Taxonomic Group Select */}
          <div className="flex items-center gap-2">
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              aria-label="Топ бойынша сүзу"
              className="rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#141816] focus:border-[#141816] focus:outline-none"
            >
              {groups.map((grp) => (
                <option key={grp} value={grp}>
                  {grp === 'ALL' ? 'Барлық топтар' : grp}
                </option>
              ))}
            </select>
            <span className="text-xs font-medium text-[#525B56]">
              {filtered.length} / {speciesList.length}
            </span>
          </div>
        </div>

        {/* Species Editorial Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-sm border border-dashed border-[#E5E2DC] bg-white py-14 text-center">
            <p className="font-serif-editorial text-2xl text-[#141816]">
              Сұраныс бойынша түрлер табылмады
            </p>
            <p className="mt-1 text-sm text-[#525B56]">
              Іздеу сөзін немесе санат сүзгісін өзгертіп көріңіз.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('ALL');
                setSelectedGroup('ALL');
              }}
              className="mt-4 rounded-sm border border-[#141816] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#141816] hover:bg-[#141816] hover:text-white"
            >
              Сүзгіні тазалау
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((species, idx) => {
              const catInfo = CATEGORY_MAP[species.category] || CATEGORY_MAP.III;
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
                  className="print-avoid-break group flex cursor-pointer flex-col overflow-hidden rounded-sm border border-[#E5E2DC] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#141816]/40 hover:shadow-md"
                >
                  <div className="relative">
                    <SpeciesImage species={species} />
                    <div className="absolute left-3 top-3 flex items-center gap-1.5">
                      <span
                        className={`rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-xs ${catInfo.bgClass}`}
                      >
                        {species.category} санат
                      </span>
                      <span className="rounded-sm bg-[#141816]/75 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                        IUCN: {species.iucn}
                      </span>
                    </div>
                    <span className="absolute right-3 top-3 rounded-sm bg-white/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#141816]">
                      №{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#525B56]">
                        {species.group}
                      </span>
                      <h3 className="font-serif-editorial mt-1 text-xl font-bold leading-snug text-[#141816] group-hover:text-[#B91C1C] transition-colors">
                        {species.nameKk}
                      </h3>
                      <p className="font-serif-editorial text-sm italic text-[#2D4F3E]">
                        {species.nameLat}
                      </p>
                      <p className="mt-0.5 text-xs text-[#525B56]">{species.nameRu}</p>
                      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#525B56]">
                        {species.distribution}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E5E2DC] pt-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#141816]">
                      <span>Ғылыми төлқұжат</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
