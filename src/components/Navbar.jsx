import React, { useState } from 'react';
import { BookOpen, Menu, Printer, X } from 'lucide-react';
import { FAUNA_SPECIES, FLORA_SPECIES } from '../data/species';

const NAV_ITEMS = [
  { href: '#cover', label: 'Мұқаба' },
  { href: '#intro', label: 'Кіріспе' },
  { href: '#fauna', label: `Жануарлар (${FAUNA_SPECIES.length})` },
  { href: '#flora', label: `Өсімдіктер (${FLORA_SPECIES.length})` },
  { href: '#map', label: 'Карта' },
  { href: '#curiosities', label: 'Деректер' },
  { href: '#qr-hub', label: 'QR-орталық' },
  { href: '#conservation', label: 'Қорғау' },
  { href: '#quiz', label: 'Викторина' },
  { href: '#authors', label: 'Авторлар' },
  { href: '#conclusion', label: 'Дереккөздер' },
];

export default function Navbar({ onPrintAll }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E5E2DC] bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#cover" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#B91C1C] text-white">
            <BookOpen className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="font-serif-editorial block text-lg font-bold tracking-wide text-[#141816]">
              ҚЫЗЫЛ КІТАП
            </span>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#525B56]">
              Қазақстан • Цифрлық каталог
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm px-2.5 py-1.5 text-xs font-medium text-[#141816]/80 transition-colors hover:bg-[#141816]/5 hover:text-[#B91C1C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrintAll}
            className="hidden items-center gap-1.5 rounded-sm border border-[#141816] bg-[#141816] px-3 py-1.5 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#B91C1C] hover:border-[#B91C1C] sm:inline-flex"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>PDF / Басып шығару</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Мәзірді ашу"
            className="inline-flex items-center justify-center rounded-sm border border-[#E5E2DC] p-2 text-[#141816] xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E5E2DC] bg-[#FAF9F6] px-4 py-3 xl:hidden">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm border border-transparent px-3 py-2 text-xs font-medium text-[#141816] hover:border-[#E5E2DC] hover:bg-white"
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onPrintAll();
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-sm bg-[#141816] px-3 py-2 text-xs font-medium text-white sm:hidden"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>PDF ретінде жүктеу / Басып шығару</span>
          </button>
        </div>
      )}
    </header>
  );
}
