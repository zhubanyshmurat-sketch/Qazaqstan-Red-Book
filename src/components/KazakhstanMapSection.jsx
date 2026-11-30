import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Building2, Compass, Layers, Leaf, MapPin, PawPrint } from 'lucide-react';
import { ECO_REGIONS } from '../data/reference';
import {
  KZ_CITIES,
  KZ_ECO_CENTROIDS,
  KZ_LAKES,
  KZ_MAP_VIEWBOX,
  KZ_NEIGHBOURS,
  KZ_NEIGHBOUR_LABELS,
  KZ_OBLASTS,
} from '../data/kzMapPaths';

// Muted, ecologically meaningful palette per region
const ECO_COLORS = {
  caspian: '#3E5D6E', // brackish sea lowland
  ustyurt: '#7C6A4C', // limestone plateau
  north_steppe: '#5F6B3B', // feather-grass steppe
  kyzylkum: '#8C7047', // sand desert
  balkhash: '#4A6F63', // lake–tugai basin
  tianshan: '#3C6147', // spruce mountain forest
  altai: '#2E5049', // taiga & alpine
};

// Hand-tuned label offsets so labels don't sit on lakes / borders
const LABEL_OFFSETS = {
  caspian: [0, 10],
  ustyurt: [18, 14],
  north_steppe: [0, 0],
  kyzylkum: [0, -6],
  balkhash: [14, 34],
  tianshan: [-30, 26],
  altai: [6, 4],
};

// Open water of the middle Caspian, south of Mangyshlak (not covered by any land polygon)
const CASPIAN_LABEL_FALLBACK = { x: 52, y: 450 };

const WATER_LABELS = [
  { kk: 'Арал', match: 'North Aral Sea', dy: 2 },
  { kk: 'Балқаш', match: 'Lake Balkhash', dy: 4 },
  { kk: 'Зайсан', match: 'Lake Zaysan', dy: 12 },
  { kk: 'Алакөл', match: 'Alaköl', dy: 12 },
];

export default function KazakhstanMapSection({ allSpecies, onSelectSpecies }) {
  const [activeRegionId, setActiveRegionId] = useState('tianshan');
  const [hoverRegionId, setHoverRegionId] = useState(null);
  const [hoverOblast, setHoverOblast] = useState(null);
  const [showCities, setShowCities] = useState(true);

  const { width: W, height: H } = KZ_MAP_VIEWBOX;
  const caspianLabel = CASPIAN_LABEL_FALLBACK;

  const countsByRegion = useMemo(() => {
    const m = {};
    for (const r of ECO_REGIONS) m[r.id] = allSpecies.filter((s) => s.regions.includes(r.id)).length;
    return m;
  }, [allSpecies]);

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

  const regionName = (id) => ECO_REGIONS.find((r) => r.id === id)?.name || '';

  const lakes = useMemo(() => {
    // de-duplicate (Natural Earth lists Zaysan twice)
    const seen = new Set();
    return KZ_LAKES.filter((l) => {
      const key = l.name + l.area;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, []);

  const oblastFill = (eco) => {
    if (eco === activeRegionId) return '#B91C1C';
    if (eco === hoverRegionId) return '#6E8C78';
    return ECO_COLORS[eco] || '#3A4A40';
  };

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
            Нақты әкімшілік шекаралар негізінде құрылған 7 табиғи-экологиялық аймақ. Аймақты
            таңдаңыз — сол өңірге тән Қызыл кітап түрлері бірден ашылады.
          </p>
        </div>

        {/* Region Quick Selector Pills */}
        <div className="no-print mb-6 flex flex-wrap gap-2">
          {ECO_REGIONS.map((region) => {
            const isSelected = region.id === activeRegionId;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => setActiveRegionId(region.id)}
                onMouseEnter={() => setHoverRegionId(region.id)}
                onMouseLeave={() => setHoverRegionId(null)}
                className={`inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-[#B91C1C] bg-[#B91C1C] text-white'
                    : 'border-white/15 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/10'
                }`}
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-[2px] border border-white/30"
                  style={{ backgroundColor: isSelected ? '#FAF9F6' : ECO_COLORS[region.id] }}
                />
                {region.name}
                <span className="opacity-70">({countsByRegion[region.id]})</span>
              </button>
            );
          })}
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* ===== Map ===== */}
          <div className="relative overflow-hidden rounded-sm border border-white/15 bg-[#1A201D] lg:col-span-8">
            {/* Map toolbar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white/55">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-[#FCA5A5]" />
                Albers проекциясы • 40°–56° с.е. / 46°–88° ш.б.
              </span>
              <button
                type="button"
                onClick={() => setShowCities((v) => !v)}
                className={`no-print inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 normal-case tracking-normal transition-colors ${
                  showCities ? 'border-white/30 bg-white/10 text-white' : 'border-white/15 text-white/60 hover:text-white'
                }`}
              >
                <Building2 className="h-3 w-3" />
                Қалалар
              </button>
            </div>

            <div className="relative">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="block h-auto w-full select-none"
                role="img"
                aria-label="Қазақстанның экологиялық аймақтарының интерактивті картасы"
                onMouseLeave={() => {
                  setHoverOblast(null);
                  setHoverRegionId(null);
                }}
              >
                <defs>
                  <pattern id="kz-graticule" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
                  </pattern>
                  <linearGradient id="kz-water" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#21445A" />
                    <stop offset="100%" stopColor="#1B394D" />
                  </linearGradient>
                  <filter id="kz-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="kz-shadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000" floodOpacity="0.55" />
                  </filter>
                </defs>

                {/* Water background (Caspian shows through the gap between countries) */}
                <rect width={W} height={H} fill="url(#kz-water)" />

                {/* Neighbouring countries */}
                <g pointerEvents="none">
                  {KZ_NEIGHBOURS.map((n) => (
                    <path key={n.id} d={n.d} fill="#202824" stroke="#3A463F" strokeWidth="0.8" fillRule="evenodd" />
                  ))}
                </g>
                <rect width={W} height={H} fill="url(#kz-graticule)" pointerEvents="none" />

                {/* National border trick: thick light stroke under all oblasts; fills on top
                    hide the inner half, leaving a crisp outer border that matches oblast data exactly */}
                <g pointerEvents="none" filter="url(#kz-shadow)">
                  {KZ_OBLASTS.map((o) => (
                    <path key={`b-${o.id}`} d={o.d} fill="#FAF9F6" stroke="#FAF9F6" strokeWidth="3.2" strokeLinejoin="round" />
                  ))}
                </g>

                {/* Oblasts coloured by ecoregion */}
                <g>
                  {KZ_OBLASTS.map((o) => {
                    const isActive = o.eco === activeRegionId;
                    return (
                      <path
                        key={o.id}
                        d={o.d}
                        fill={oblastFill(o.eco)}
                        fillOpacity={isActive ? 0.92 : 0.9}
                        stroke={isActive ? '#F87171' : 'rgba(250,249,246,0.28)'}
                        strokeWidth={isActive ? 1.1 : 0.7}
                        strokeLinejoin="round"
                        fillRule="evenodd"
                        className="cursor-pointer transition-[fill] duration-300"
                        onClick={() => setActiveRegionId(o.eco)}
                        onMouseEnter={() => {
                          setHoverOblast(o);
                          setHoverRegionId(o.eco);
                        }}
                      >
                        <title>{`${o.nameKk} — ${regionName(o.eco)}`}</title>
                      </path>
                    );
                  })}
                </g>

                {/* Lakes */}
                <g pointerEvents="none">
                  {lakes.map((l) => (
                    <path key={l.name + l.area} d={l.d} fill="#2B5670" stroke="#4F86A6" strokeWidth="0.6" fillRule="evenodd" />
                  ))}
                </g>

                {/* Caspian sea label */}
                <text
                  x={caspianLabel.x}
                  y={caspianLabel.y}
                  textAnchor="middle"
                  fill="#7FB3D1"
                  fontSize="12"
                  fontStyle="italic"
                  pointerEvents="none"
                  transform={`rotate(-72 ${caspianLabel.x} ${caspianLabel.y})`}
                  letterSpacing="1"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  Каспий теңізі
                </text>

                {/* Neighbour + sea labels */}
                <g pointerEvents="none">
                  {KZ_NEIGHBOUR_LABELS.filter((l) => !l.water).map((l) => (
                    <text
                      key={l.kk}
                      x={l.x}
                      y={l.y}
                      textAnchor="middle"
                      fill={l.water ? '#7FB3D1' : 'rgba(250,249,246,0.28)'}
                      fontSize={l.water ? 11 : 10}
                      fontStyle={l.water ? 'italic' : 'normal'}
                      letterSpacing={l.water ? 0.5 : 3}
                      style={{ fontFamily: l.water ? 'Cormorant Garamond, serif' : 'Inter, sans-serif' }}
                    >
                      {l.kk}
                    </text>
                  ))}
                  {WATER_LABELS.map((w) => {
                    const lake = lakes.find((l) => l.name === w.match);
                    if (!lake) return null;
                    return (
                      <text
                        key={w.kk}
                        x={lake.cx}
                        y={lake.cy + w.dy}
                        textAnchor="middle"
                        fill="#9CC7E0"
                        fontSize="9.5"
                        fontStyle="italic"
                        style={{ fontFamily: 'Cormorant Garamond, serif', paintOrder: 'stroke' }}
                        stroke="#15293A"
                        strokeWidth="2.5"
                      >
                        {w.kk}
                      </text>
                    );
                  })}
                </g>

                {/* Cities */}
                {showCities && (
                  <g pointerEvents="none">
                    {KZ_CITIES.map((c) => (
                      <g key={c.kk}>
                        {c.capital ? (
                          <>
                            <circle cx={c.x} cy={c.y} r="5" fill="none" stroke="#FAF9F6" strokeWidth="1.2" />
                            <circle cx={c.x} cy={c.y} r="2" fill="#FAF9F6" />
                          </>
                        ) : (
                          <circle cx={c.x} cy={c.y} r="2.4" fill="#FAF9F6" stroke="#141816" strokeWidth="0.8" />
                        )}
                        <text
                          x={c.x + 6}
                          y={c.y + 3.5}
                          fill="#FAF9F6"
                          fillOpacity="0.85"
                          fontSize={c.capital ? 11 : 9.5}
                          fontWeight={c.capital ? 700 : 500}
                          stroke="#141816"
                          strokeWidth="2.5"
                          strokeOpacity="0.7"
                          style={{ paintOrder: 'stroke', fontFamily: 'Inter, sans-serif' }}
                        >
                          {c.kk}
                        </text>
                      </g>
                    ))}
                  </g>
                )}

                {/* Ecoregion labels */}
                <g pointerEvents="none">
                  {ECO_REGIONS.map((r) => {
                    const c = KZ_ECO_CENTROIDS[r.id];
                    if (!c) return null;
                    const [dx, dy] = LABEL_OFFSETS[r.id] || [0, 0];
                    const x = c.x + dx;
                    const y = c.y + dy;
                    const isActive = r.id === activeRegionId;
                    const label = r.name;
                    const w = Math.max(label.length * 8.2 + 24, 78);
                    return (
                      <g key={r.id} filter={isActive ? 'url(#kz-glow)' : undefined}>
                        <rect
                          x={x - w / 2}
                          y={y - 15}
                          width={w}
                          height={32}
                          rx="3"
                          fill={isActive ? '#FAF9F6' : 'rgba(20,24,22,0.78)'}
                          stroke={isActive ? '#FAF9F6' : 'rgba(250,249,246,0.25)'}
                          strokeWidth="0.8"
                        />
                        <text
                          x={x}
                          y={y + 1}
                          textAnchor="middle"
                          fill={isActive ? '#141816' : '#FAF9F6'}
                          fontSize="13"
                          fontWeight="700"
                          style={{ fontFamily: 'Cormorant Garamond, serif' }}
                        >
                          {label}
                        </text>
                        <text
                          x={x}
                          y={y + 12.5}
                          textAnchor="middle"
                          fill={isActive ? '#B91C1C' : '#A7F3D0'}
                          fontSize="8.5"
                          fontWeight="600"
                          letterSpacing="0.8"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {countsByRegion[r.id]} ТҮР
                        </text>
                      </g>
                    );
                  })}
                </g>

                {/* Compass rose */}
                <g transform={`translate(${W - 46}, ${H - 58})`} pointerEvents="none" opacity="0.75">
                  <circle r="18" fill="rgba(20,24,22,0.7)" stroke="rgba(250,249,246,0.35)" strokeWidth="0.8" />
                  <path d="M0,-14 L4,0 L0,14 L-4,0 Z" fill="rgba(250,249,246,0.35)" />
                  <path d="M0,-14 L4,0 L-4,0 Z" fill="#F87171" />
                  <text y="-21" textAnchor="middle" fill="#FAF9F6" fontSize="9" fontWeight="700">
                    С
                  </text>
                </g>

                {/* Scale bar (~500 km) */}
                <g transform={`translate(28, ${H - 28})`} pointerEvents="none">
                  <rect width="66" height="4" fill="#FAF9F6" fillOpacity="0.8" />
                  <rect x="33" width="33" height="4" fill="#141816" stroke="#FAF9F6" strokeOpacity="0.8" strokeWidth="0.6" />
                  <text y="-5" fill="#FAF9F6" fillOpacity="0.7" fontSize="9">0</text>
                  <text x="66" y="-5" textAnchor="end" fill="#FAF9F6" fillOpacity="0.7" fontSize="9">
                    ≈ 500 км
                  </text>
                </g>
              </svg>

              {/* Hover tooltip */}
              {hoverOblast && (
                <div className="pointer-events-none absolute left-3 top-3 rounded-sm border border-white/20 bg-[#141816]/90 px-3 py-2 text-xs shadow-lg backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 font-semibold text-white">
                    <MapPin className="h-3 w-3 text-[#FCA5A5]" />
                    {hoverOblast.nameKk}
                  </div>
                  <div className="mt-0.5 text-white/65">
                    Экоаймақ: <span className="text-[#A7F3D0]">{regionName(hoverOblast.eco)}</span> •{' '}
                    {countsByRegion[hoverOblast.eco]} сирек түр
                  </div>
                </div>
              )}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 px-4 py-3 text-[11px] text-white/70">
              <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-white/50">
                <Layers className="h-3 w-3" /> Шартты белгілер:
              </span>
              {ECO_REGIONS.map((r) => (
                <span key={r.id} className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-3.5 rounded-[2px]" style={{ backgroundColor: ECO_COLORS[r.id] }} />
                  {r.name}
                </span>
              ))}
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-3.5 rounded-[2px] bg-[#2B5670]" /> Көлдер / теңіз
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-3.5 rounded-[2px] bg-[#B91C1C]" /> Таңдалған аймақ
              </span>
            </div>
          </div>

          {/* ===== Selected Region Details ===== */}
          <div className="flex flex-col justify-between rounded-sm border border-white/15 bg-[#1A201D] p-6 lg:col-span-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FCA5A5]">
                Таңдалған экожүйе
              </span>
              <h3 className="font-serif-editorial mt-1 text-3xl font-bold text-white">{activeRegion.name}</h3>
              <p className="text-xs text-white/65">{activeRegion.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/85">{activeRegion.description}</p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-y border-white/10 py-3 text-xs">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-white/50">Климаты</span>
                  <span className="text-white/90">{activeRegion.climate}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-white/50">Биіктік белдеуі</span>
                  <span className="text-white/90">{activeRegion.elevation}</span>
                </div>
                <div className="col-span-2">
                  <span className="block text-[10px] uppercase tracking-wider text-white/50">Әкімшілік өңірлер</span>
                  <span className="text-white/90">
                    {KZ_OBLASTS.filter((o) => o.eco === activeRegionId)
                      .map((o) => o.nameKk)
                      .join(', ')}
                  </span>
                </div>
              </div>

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
              Шекаралар: geoBoundaries (CC BY 4.0), су айдындары: Natural Earth. Экоаймақтар
              әкімшілік облыстар бойынша жалпыланған.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
