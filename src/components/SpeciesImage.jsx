import React, { useState } from 'react';
import { Leaf, PawPrint } from 'lucide-react';

export default function SpeciesImage({ species, className = '', aspectClass = 'aspect-[4/3]' }) {
  const [failed, setFailed] = useState(false);

  const isFlora = species.type === 'flora';

  if (failed || !species.image) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden border-b border-[#E5E2DC] ${aspectClass} ${
          isFlora ? 'bg-[#EEF2EE]' : 'bg-[#F3EFEA]'
        } ${className}`}
      >
        <div className="pointer-events-none absolute inset-3 border border-[#141816]/10" />
        <div
          className={`mb-2 flex h-12 w-12 items-center justify-center rounded-full border ${
            isFlora
              ? 'border-[#2D4F3E]/25 bg-[#2D4F3E]/10 text-[#2D4F3E]'
              : 'border-[#B91C1C]/25 bg-[#B91C1C]/10 text-[#B91C1C]'
          }`}
        >
          {isFlora ? <Leaf className="h-6 w-6" /> : <PawPrint className="h-6 w-6" />}
        </div>
        <p className="font-serif-editorial px-4 text-center text-lg italic text-[#141816]">
          {species.nameLat}
        </p>
        <p className="mt-1 px-4 text-center text-[11px] uppercase tracking-[0.14em] text-[#525B56]">
          {species.group}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECEAE4] ${aspectClass} ${className}`}>
      <img
        src={species.image}
        alt={`${species.nameKk} (${species.nameLat})`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141816]/40 via-transparent to-transparent" />
      {species.photoSource && (
        <span className="pointer-events-none absolute bottom-2 right-2 rounded-xs bg-[#141816]/65 px-1.5 py-0.5 text-[9px] font-medium tracking-wider text-white/85 backdrop-blur-xs">
          Фото: {species.photoSource}
        </span>
      )}
    </div>
  );
}
