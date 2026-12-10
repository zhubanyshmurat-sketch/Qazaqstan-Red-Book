import React from 'react';
import { Mountain, ShieldCheck, Trees } from 'lucide-react';
import { NATIONAL_PARKS, PROTECTED_RESERVES } from '../data/reference';

const CONSERVATION_MEASURES = [
  {
    title: 'Ерекше қорғалатын табиғи аумақтарды кеңейту',
    detail:
      'Қорықтар, ұлттық парктер мен экологиялық дәліздер арқылы жануарлардың маусымдық көші-қон жолдарын және эндемдік флораның табиғи ареалдарын сақтау.',
  },
  {
    title: 'Реинтродукция және питомниктер',
    detail:
      'Түрікмен құланы, Пржевальский жылқысы, ителгі және сирек бекіре балықтарын арнайы питомниктерде өсіріп, тарихи мекендеріне қайта жіберу.',
  },
  {
    title: 'Заңнамалық бақылау және цифрлық мониторинг',
    detail:
      'Фототұзақтар, спутниктік қарғыбаулар, дрондар арқылы браконьерлікпен күресу және Қызыл кітап түрлеріне келтірілген зиян үшін жауапкершілікті күшейту.',
  },
  {
    title: 'Экологиялық білім беру және ғылым',
    detail:
      'Сиверс алмасы мен Грейг қызғалдағы сияқты бірегей генофондты ботаникалық бақтарда (ex-situ) сақтау және жастар арасында табиғатты аялау мәдениетін қалыптастыру.',
  },
];

export default function ConservationSection() {
  return (
    <section id="conservation" className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2D4F3E]">
              VIII Бөлім • Ерекше қорғалатын табиғи аумақтар
            </span>
            <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#141816] sm:text-5xl">
              Табиғатты қорғау және қорықтар
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-[#525B56]">
            Қазақстанның мемлекеттік табиғи қорықтары, ұлттық табиғи парктері және сирек түрлерді
            сақтау жөніндегі жүйелі шаралар.
          </p>
        </div>

        {/* Nature Reserves Grid */}
        <div className="mb-12">
          <div className="mb-5 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#B91C1C]" />
            <h3 className="font-serif-editorial text-3xl font-bold text-[#141816]">
              Мемлекеттік табиғи қорықтар
            </h3>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROTECTED_RESERVES.map((reserve) => (
              <article
                key={reserve.name}
                className="print-avoid-break flex flex-col justify-between rounded-sm border border-[#E5E2DC] bg-white p-5"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
                    <span className="text-[#B91C1C]">{reserve.year} ж. құрылған</span>
                    <span className="font-mono text-[#525B56]">{reserve.area}</span>
                  </div>
                  <h4 className="font-serif-editorial text-xl font-bold leading-snug text-[#141816]">
                    {reserve.name}
                  </h4>
                  <p className="mt-1 text-xs text-[#525B56]">{reserve.region}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#141816]/85">
                    {reserve.highlight}
                  </p>
                </div>
                <div className="mt-4 border-t border-[#E5E2DC] pt-3 text-xs">
                  <span className="font-semibold text-[#2D4F3E]">Негізгі қорғалатын түрлер: </span>
                  <span className="text-[#525B56]">{reserve.keySpecies}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* National Parks Structured Data Table */}
        <div className="mb-12">
          <div className="mb-5 flex items-center gap-2">
            <Mountain className="h-5 w-5 text-[#2D4F3E]" />
            <h3 className="font-serif-editorial text-3xl font-bold text-[#141816]">
              Мемлекеттік ұлттық табиғи парктер
            </h3>
          </div>

          <div className="overflow-x-auto rounded-sm border border-[#E5E2DC] bg-white">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#E5E2DC] bg-[#F5F6F2] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525B56]">
                <tr>
                  <th className="px-4 py-3.5">Ұлттық парк атауы</th>
                  <th className="px-4 py-3.5">Құрылған жылы</th>
                  <th className="px-4 py-3.5">Аумағы</th>
                  <th className="px-4 py-3.5">Орналасқан өңірі</th>
                  <th className="px-4 py-3.5">Негізгі қорғалатын түрлер</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E2DC]">
                {NATIONAL_PARKS.map((park) => (
                  <tr key={park.name} className="hover:bg-[#FAF9F6]">
                    <td className="px-4 py-3.5 font-serif-editorial text-base font-bold text-[#141816]">
                      {park.name}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#525B56]">{park.year} ж.</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#2D4F3E] font-semibold">
                      {park.area}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#525B56]">{park.region}</td>
                    <td className="px-4 py-3.5 text-xs text-[#141816]/85">{park.keySpecies}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Conservation Action Pillars */}
        <div className="rounded-sm border border-[#2D4F3E]/25 bg-[#2D4F3E] p-6 text-[#FAF9F6] sm:p-8">
          <div className="mb-6 flex items-center gap-2">
            <Trees className="h-5 w-5 text-[#A7F3D0]" />
            <h3 className="font-serif-editorial text-2xl font-bold text-white sm:text-3xl">
              Биоалуантүрлілікті қорғаудың 4 стратегиялық бағыты
            </h3>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONSERVATION_MEASURES.map((m, idx) => (
              <div key={m.title} className="border-t border-white/20 pt-4">
                <span className="font-mono text-xs text-[#A7F3D0]">0{idx + 1}</span>
                <h4 className="font-serif-editorial mt-1 text-lg font-bold text-white">{m.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-white/80">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
