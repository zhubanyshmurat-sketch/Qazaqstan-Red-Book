import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Compass, Leaf, PawPrint } from 'lucide-react';
import { ECO_REGIONS } from '../data/reference';

// Stylized, cartographically recognizable ecological regions of Kazakhstan (viewBox 0 0 960 520)
const REGION_SHAPES = {
  caspian: {
    d: 'M 48 168 L 152 152 L 222 206 L 195 278 L 128 310 L 82 280 L 42 232 Z',
    labelX: 126,
    labelY: 224,
  },
  ustyurt: {
    d: 'M 128 310 L 195 278 L 308 308 L 315 395 L 228 446 L 146 418 L 116 364 Z',
    labelX: 214,
    labelY: 368,
  },
  north_steppe: {
    d: 'M 152 152 L 296 76 L 496 64 L 668 96 L 732 178 L 620 250 L 444 268 L 308 308 L 195 278 L 222 206 Z',
    labelX: 432,
    labelY: 168,
  },
  kyzylkum: {
    d: 'M 308 308 L 444 268 L 575 304 L 585 415 L 478 468 L 352 442 L 315 395 Z',
    labelX: 454,
    labelY: 382,
  },
  balkhash: {
    d: 'M 575 304 L 620 250 L 732 178 L 810 242 L 775 338 L 656 364 Z',
    labelX: 696,
    labelY: 280,
  },
  altai: {
    d: 'M 668 96 L 802 92 L 908 164 L 872 252 L 810 242 L 732 178 Z',
    labelX: 808,
    labelY: 174,
  },
  tianshan: {
    d: 'M 585 415 L 575 304 L 656 364 L 775 338 L 848 358 L 812 444 L 672 478 Z',
    labelX: 705,
    labelY: 416,
  },
};

export default function KazakhstanMapSection({ allSpecies, onSelectSpecies }) {
  const [activeRegionId, setActiveRegionId] = useState('tianshan');

  const activeRegion = useMemo(
    () => ECO_REGIONS.find((r) => r.id === activeRegionId) || ECO_REGIONS[0],
    [activeRegionId]
  );

  const regionSpecies = useMemo(
    () => allSpecies.filter((s) => s.regions.includes(activeRegionId)),
    [allSpecies, activeRegionId]
  );

  const faunaInRegion = regionSpecies.filter((s) => s.type === 'fauna');
  const floraInRegion = regionSpecies.filter((s) => s.type === 'flora');

  return (
    <section id="map" className="border-b border-[#E5E2DC] bg-[#141816] py-16 text-[#FAF9F6] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FCA5A5]">
              VI Бөлім • Географиялық таралуы
            </span>
            <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-white sm:text-5xl">
              Қазақстанның интерактивті картасы
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-white/70">
            Экологиялық аймақты таңдаңыз — сол өңірге тән Қызыл кітапқа енген сирек жануарлар мен
            өсімдіктер тізімі бірден ашылады.
          </p>
        </div>

        {/* Region Quick Selector Pills */}
        <div className="no-print mb-6 flex flex-wrap gap-2">
          {ECO_REGIONS.map((region) => {
            const count = allSpecies.filter((s) => s.regions.includes(region.id)).length;
            const isSelected = region.id === activeRegionId;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => setActiveRegionId(region.id)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-[#B91C1C] bg-[#B91C1C] text-white'
                    : 'border-white/15 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/10'
                }`}
              >
                {region.name} <span className="ml-1 opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Map + Region Species Split */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive SVG Map */}
          <div className="rounded-sm border border-white/15 bg-[#1A201D] p-4 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-white/55">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-[#FCA5A5]" />
                7 Табиғи-экологиялық аймақ
              </span>
              <span>40°N–55°N • 46°E–87°E</span>
            </div>

            <svg
              viewBox="0 0 960 520"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Қазақстанның экологиялық аймақтарының интерактивті картасы"
            >
              {/* Subtle Cartographic Graticule */}
              <defs>
                <pattern id="map-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path
                    d="M 60 0 L 0 0 0 60"
                    fill="none"
                    stroke="rgba(255,255,255,0.045)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="960" height="520" fill="url(#map-grid)" />

              {/* Decorative Water Bodies (Caspian, Aral, Balkhash) */}
              <ellipse cx="64" cy="340" rx="34" ry="86" fill="#1E3A4C" opacity="0.55" />
              <text
                x="64"
                y="344"
                textAnchor="middle"
                fill="#93C5FD"
                opacity="0.65"
                fontSize="10"
                fontStyle="italic"
              >
                Каспий
              </text>

              {/* Ecological Region Polygons */}
              {ECO_REGIONS.map((region) => {
                const shape = REGION_SHAPES[region.id];
                const isSelected = region.id === activeRegionId;
                const count = allSpecies.filter((s) => s.regions.includes(region.id)).length;

                return (
                  <g
                    key={region.id}
                    onClick={() => setActiveRegionId(region.id)}
                    className="cursor-pointer transition-all"
                  >
                    <path
                      d={shape.d}
                      fill={isSelected ? '#B91C1C' : '#24342B'}
                      fillOpacity={isSelected ? 0.88 : 0.72}
                      stroke={isSelected ? '#FAF9F6' : '#526B5D'}
                      strokeWidth={isSelected ? 2.5 : 1.2}
                      className="transition-all duration-300 hover:fill-[#2D4F3E]"
                    />
                    <circle
                      cx={shape.labelX}
                      cy={shape.labelY - 18}
                      r={isSelected ? 6 : 4}
                      fill={isSelected ? '#FAF9F6' : '#FCA5A5'}
                    />
                    <text
                      x={shape.labelX}
                      y={shape.labelY + 2}
                      textAnchor="middle"
                      fill="#FAF9F6"
                      fontSize={isSelected ? '15' : '13'}
                      fontWeight="700"
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      {region.name}
                    </text>
                    <text
                      x={shape.labelX}
                      y={shape.labelY + 18}
                      textAnchor="middle"
                      fill={isSelected ? '#FEE2E2' : '#A7F3D0'}
                      fontSize="10.5"
                      fontWeight="500"
                    >
                      {count} түр
                    </text>
                  </g>
                );
              })}

              {/* Balkhash Lake silhouette accent */}
              <path
                d="M 624 294 Q 674 282 728 296 Q 682 312 624 294 Z"
                fill="#38BDF8"
                opacity="0.35"
                pointerEvents="none"
              />
            </svg>
          </div>

          {/* Selected Region Details & Species List */}
          <div className="flex flex-col justify-between rounded-sm border border-white/15 bg-[#1A201D] p-6 lg:col-span-5">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FCA5A5]">
                Таңдалған экожүйе
              </span>
              <h3 className="font-serif-editorial mt-1 text-3xl font-bold text-white">
                {activeRegion.name}
              </h3>
              <p className="text-xs text-white/65">{activeRegion.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                {activeRegion.description}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-y border-white/10 py-3 text-xs">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-white/50">
                    Климаты
                  </span>
                  <span className="text-white/90">{activeRegion.climate}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-white/50">
                    Биіктік белдеуі
                  </span>
                  <span className="text-white/90">{activeRegion.elevation}</span>
                </div>
              </div>

              {/* Fauna & Flora Lists */}
              <div className="mt-5 space-y-4">
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FCA5A5]">
                    <PawPrint className="h-3.5 w-3.5" />
                    <span>Сирек жануарлар ({faunaInRegion.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {faunaInRegion.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onSelectSpecies(s)}
                        className="inline-flex items-center gap-1 rounded-sm border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white transition-colors hover:border-[#FCA5A5] hover:bg-[#B91C1C]/30"
                      >
                        <span>{s.nameKk}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A7F3D0]">
                    <Leaf className="h-3.5 w-3.5" />
                    <span>Сирек өсімдіктер ({floraInRegion.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {floraInRegion.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onSelectSpecies(s)}
                        className="inline-flex items-center gap-1 rounded-sm border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white transition-colors hover:border-[#A7F3D0] hover:bg-[#2D4F3E]/50"
                      >
                        <span>{s.nameKk}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-6 text-[11px] italic text-white/50">
              Кез келген түр атауын басып, оның толық ғылыми төлқұжаты мен QR-кодын аша аласыз.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
