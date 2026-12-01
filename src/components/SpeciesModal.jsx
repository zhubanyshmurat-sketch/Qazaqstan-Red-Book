import React, { useEffect } from 'react';
import {
  AlertTriangle,
  Compass,
  Database,
  Dna,
  ExternalLink,
  MapPin,
  Printer,
  Sparkles,
  Trees,
  X,
} from 'lucide-react';
import SpeciesImage from './SpeciesImage';
import QrCodeBox from './QrCodeBox';
import { RARITY_CATEGORIES } from '../data/reference';

const CATEGORY_MAP = Object.fromEntries(RARITY_CATEGORIES.map((c) => [c.code, c]));
const fmt = (n) => Number(n).toLocaleString('ru-RU');

export default function SpeciesModal({ species, onClose }) {
  useEffect(() => {
    if (!species) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [species, onClose]);

  if (!species) return null;

  const catInfo = CATEGORY_MAP[species.category] || CATEGORY_MAP.III;
  const isFlora = species.type === 'flora';

  const handlePrintPassport = () => {
    document.body.classList.add('printing-species-modal');
    const cleanup = () => {
      document.body.classList.remove('printing-species-modal');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    setTimeout(cleanup, 1500);
  };

  return (
    <div
      className="species-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#141816]/75 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${species.nameKk} — Ғылыми төлқұжат`}
    >
      <div
        className="species-modal-card relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E2DC] bg-[#FAF9F6]/95 px-5 py-3 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#525B56]">
            <span className={isFlora ? 'text-[#2D4F3E] font-semibold' : 'text-[#B91C1C] font-semibold'}>
              {isFlora ? 'Флора • Өсімдіктер бөлімі' : 'Фауна • Жануарлар бөлімі'}
            </span>
            <span>•</span>
            <span>Түрдің ғылыми төлқұжаты</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPassport}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#141816] bg-[#141816] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#B91C1C] hover:border-[#B91C1C]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Төлқұжатты PDF / Басып шығару</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Жабу"
              className="rounded-sm border border-[#E5E2DC] bg-white p-1.5 text-[#141816] hover:bg-[#141816] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Header + Hero Photo Split */}
        <div className="grid border-b border-[#E5E2DC] bg-white md:grid-cols-12">
          <div className="md:col-span-5">
            <SpeciesImage species={species} aspectClass="aspect-[4/3] md:h-full" />
          </div>
          <div className="flex flex-col justify-between p-6 md:col-span-7">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${catInfo.bgClass}`}
                >
                  {catInfo.roman} — {catInfo.title}
                </span>
                <span className="rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-1 text-xs font-semibold text-[#141816]">
                  IUCN: {species.iucn}
                </span>
              </div>

              <h2 className="font-display text-3xl font-bold leading-tight text-[#141816] sm:text-4xl">
                {species.nameKk}
              </h2>

              {/* 3 Languages Structured Taxonomy Table */}
              <div className="mt-4 grid grid-cols-1 gap-2 rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] p-3.5 sm:grid-cols-3">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#525B56]">
                    Қазақша атауы
                  </span>
                  <span className="text-sm font-semibold text-[#141816]">{species.nameKk}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#525B56]">
                    Орысша атауы
                  </span>
                  <span className="text-sm font-medium text-[#141816]">{species.nameRu}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#525B56]">
                    Латынша атауы
                  </span>
                  <span className="font-serif-editorial text-base font-semibold italic text-[#2D4F3E]">
                    {species.nameLat}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E2DC] pt-3 text-xs text-[#525B56]">
              <span>
                <strong className="text-[#141816]">Таксономия:</strong> {species.order}
              </span>
              <span>
                <strong className="text-[#141816]">Популяция:</strong> {species.population}
              </span>
            </div>
          </div>
        </div>

        {/* Scientific Profile Details */}
        <div className="grid gap-6 p-6 md:grid-cols-12">
          <div className="space-y-5 md:col-span-8">
            <div className="rounded-sm border border-[#E5E2DC] bg-white p-4">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#2D4F3E]">
                <MapPin className="h-4 w-4" />
                <span>Таралу аймағы (Қазақстан бойынша)</span>
              </div>
              <p className="text-sm leading-relaxed text-[#141816]/90">{species.distribution}</p>
            </div>

            <div className="rounded-sm border border-[#E5E2DC] bg-white p-4">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#2D4F3E]">
                <Trees className="h-4 w-4" />
                <span>Тіршілік ету ортасы және экожүйесі</span>
              </div>
              <p className="text-sm leading-relaxed text-[#141816]/90">{species.habitat}</p>
            </div>

            <div className="rounded-sm border border-[#E5E2DC] bg-white p-4">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#141816]">
                <Dna className="h-4 w-4" />
                <span>Биологиялық ерекшеліктері</span>
              </div>
              <p className="text-sm leading-relaxed text-[#141816]/90">{species.biology}</p>
            </div>

            <div className="rounded-sm border border-[#B91C1C]/25 bg-[#B91C1C]/[0.04] p-4">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                <AlertTriangle className="h-4 w-4" />
                <span>Жойылу қаупінің себептері мен шектеуші факторлар</span>
              </div>
              <p className="text-sm leading-relaxed text-[#141816]/90">{species.threats}</p>
            </div>

            {species.external && (species.external.gbifKey || species.external.inatTaxonId) && (
              <div className="rounded-sm border border-[#E5E2DC] bg-white p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#141816]">
                  <Database className="h-4 w-4" />
                  <span>Халықаралық дерекқор көрсеткіштері</span>
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs sm:grid-cols-3">
                  {species.external.family && (
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#525B56]">Тұқымдасы (GBIF)</dt>
                      <dd className="font-serif-editorial text-sm font-semibold italic text-[#2D4F3E]">{species.external.family}</dd>
                    </div>
                  )}
                  {species.external.className && (
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#525B56]">Класы</dt>
                      <dd className="font-serif-editorial text-sm font-semibold italic text-[#141816]">{species.external.className}</dd>
                    </div>
                  )}
                  {species.external.gbifOccKZ != null && (
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#525B56]">GBIF: Қазақстандағы тіркеулер</dt>
                      <dd className="font-mono text-sm font-bold text-[#141816]">{fmt(species.external.gbifOccKZ)}</dd>
                    </div>
                  )}
                  {species.external.gbifOccWorld != null && (
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#525B56]">GBIF: Әлемдегі тіркеулер</dt>
                      <dd className="font-mono text-sm font-bold text-[#141816]">{fmt(species.external.gbifOccWorld)}</dd>
                    </div>
                  )}
                  {species.external.inatObsKZ != null && (
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#525B56]">iNaturalist: Қазақстандағы бақылаулар</dt>
                      <dd className="font-mono text-sm font-bold text-[#141816]">{fmt(species.external.inatObsKZ)}</dd>
                    </div>
                  )}
                  {species.external.inatObsWorld != null && (
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#525B56]">iNaturalist: Әлемдегі бақылаулар</dt>
                      <dd className="font-mono text-sm font-bold text-[#141816]">{fmt(species.external.inatObsWorld)}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-3 flex flex-wrap gap-2 border-t border-[#E5E2DC] pt-3">
                  {species.external.gbifUrl && (
                    <a href={species.external.gbifUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#141816] hover:border-[#141816]">
                      GBIF түр беті <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {species.external.inatUrl && (
                    <a href={species.external.inatUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#141816] hover:border-[#141816]">
                      iNaturalist таксоны <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <a href={`https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(species.nameLat)}&title=Special:MediaSearch&type=image`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#141816] hover:border-[#141816]">
                    Wikimedia Commons суреттері <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                {species.photoAttribution && (
                  <p className="mt-3 text-[10px] leading-relaxed text-[#525B56]">
                    Фото: {species.photoAttribution}
                    {species.photoLicense ? ` • Лицензия: ${species.photoLicense.toUpperCase()}` : ''} • Дереккөз: {species.photoSource}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Scientific Fact Callout + Working QR Code */}
          <div className="flex flex-col gap-5 md:col-span-4">
            <div className="rounded-sm border border-[#2D4F3E]/30 bg-[#2D4F3E] p-5 text-[#FAF9F6]">
              <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A7F3D0]">
                <Sparkles className="h-4 w-4" />
                <span>Қызықты ғылыми дерек</span>
              </div>
              <p className="font-serif-editorial text-lg leading-relaxed text-white">
                «{species.funFact}»
              </p>
            </div>

            <div className="flex flex-col items-center rounded-sm border border-[#E5E2DC] bg-white p-5 text-center">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#141816]">
                <Compass className="h-3.5 w-3.5 text-[#B91C1C]" />
                <span>Ғылыми дерекқор QR-коды</span>
              </div>
              <p className="mb-3 text-xs text-[#525B56]">
                GBIF халықаралық биоалуантүрлілік порталындағы <em>{species.nameLat}</em> бетіне
                тікелей өту:
              </p>
              <QrCodeBox url={species.qrUrl} size={136} />
              <div className="mt-4 w-full border-t border-[#E5E2DC] pt-3">
                <a
                  href={species.wikiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#141816] hover:text-[#B91C1C]"
                >
                  <span>Қазақша Уикипедия мақаласы</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
