import React from 'react';
import { Users } from 'lucide-react';

const PROJECT_AUTHORS = [
  {
    name: 'Муслим Жібек',
    initials: 'МЖ',
    role: 'Жоба авторы • Ғылыми редактор',
  },
  {
    name: 'Мақсат Алуа',
    initials: 'МА',
    role: 'Жоба авторы • Фауна бөлімін зерттеуші',
  },
  {
    name: 'Мұратқызы Жарқынай',
    initials: 'МЖ',
    role: 'Жоба авторы • Флора бөлімін зерттеуші',
  },
  {
    name: 'Өскенбай Ұлдай',
    initials: 'ӨҰ',
    role: 'Жоба авторы • Картография және экожүйелер',
  },
  {
    name: 'Парымбек Диана',
    initials: 'ПД',
    role: 'Жоба авторы • Цифрлық каталог және дерекқор',
  },
];

export default function AuthorsSection() {
  return (
    <section id="authors" className="border-b border-[#E5E2DC] bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#E5E2DC] pb-5 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B91C1C]">
              <Users className="h-3.5 w-3.5" />
              X Бөлім • Шығармашылық-зерттеу тобы
            </span>
            <h2 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[#141816] sm:text-4xl">
              Жоба авторлары
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#525B56]">
            «Қазақстанның Қызыл кітабы» цифрлық ғылыми энциклопедиясын әзірлеген авторлық ұжым.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {PROJECT_AUTHORS.map((author, idx) => (
            <div
              key={author.name}
              className="print-avoid-break flex flex-col justify-between rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] p-4 transition-colors hover:border-[#141816]/35"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#141816] font-serif-editorial text-sm font-bold tracking-wider text-[#FAF9F6]">
                  {author.initials}
                </span>
                <span className="font-mono text-[11px] text-[#525B56]">0{idx + 1}</span>
              </div>
              <div>
                <h3 className="font-serif-editorial text-xl font-bold leading-snug text-[#141816]">
                  {author.name}
                </h3>
                <p className="mt-1 text-[11px] leading-snug text-[#2D4F3E] font-medium">
                  {author.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
