import React from 'react';
import { BookMarked, Scale, ShieldAlert } from 'lucide-react';
import { RARITY_CATEGORIES } from '../data/reference';

export default function IntroductionSection() {
  return (
    <section id="intro" className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B91C1C]">
              II Бөлім • Ғылыми кіріспе
            </span>
            <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#141816] sm:text-5xl">
              Қазақстанның Қызыл кітабы
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#525B56]">
            Биоалуантүрлілікті сақтаудың мемлекеттік құжаты, тарихи кезеңдері және халықаралық
            сиректік санаттарының жүйесі.
          </p>
        </div>

        {/* 3 Editorial Columns: Overview, History, Legal Significance */}
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-sm border border-[#E5E2DC] bg-white p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-sm bg-[#B91C1C]/10 text-[#B91C1C]">
              <BookMarked className="h-5 w-5" />
            </div>
            <h3 className="font-serif-editorial text-2xl font-bold text-[#141816]">
              Тарихи қалыптасуы
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#525B56]">
              Қазақстанның алғашқы Қызыл кітабы <strong>1978 жылы</strong> (1-бөлім: омыртқалы
              жануарлар — 87 түр) және <strong>1981 жылы</strong> (2-бөлім: жоғары сатыдағы
              өсімдіктер — 307 түр) жарық көрді. Кейін 1991, 1996 және 2010/2014 жылдары
              толықтырылған <strong>4-басылымы</strong> шықты. Бүгінде Қызыл кітапқа омыртқалы
              жануарлардың 128 түрі, омыртқасыздардың 96 түрі және өсімдіктердің 387 түрі енгізілген.
            </p>
          </article>

          <article className="rounded-sm border border-[#E5E2DC] bg-white p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-sm bg-[#2D4F3E]/10 text-[#2D4F3E]">
              <Scale className="h-5 w-5" />
            </div>
            <h3 className="font-serif-editorial text-2xl font-bold text-[#141816]">
              Құқықтық мәртебесі
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#525B56]">
              Қызыл кітап жай ғана анықтамалық емес — ол <strong>ҚР Экологиялық кодексі</strong>{' '}
              мен «Жануарлар дүниесін қорғау, өсімін молайту және пайдалану туралы» Заңымен
              бекітілген ресми мемлекеттік құжат. Оған енген кез келген түрді аулауға, жинауға,
              тасымалдауға немесе мекен ету ортасын бүлдіруге заңмен қатаң тыйым салынады.
            </p>
          </article>

          <article className="rounded-sm border border-[#E5E2DC] bg-white p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-sm bg-[#141816]/10 text-[#141816]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h3 className="font-serif-editorial text-2xl font-bold text-[#141816]">
              Ғылыми маңызы
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#525B56]">
              Қазақстан Еуразияның дәл орталығында орналасқандықтан, дала, шөл, биік тау және
              сулы-батпақты экожүйелердің түйісуінде ерекше эндемдік генофонд сақталған. Қызыл
              кітап популяцияларды бақылауға, қорықтар ашуға және <em>Сиверс алмасы</em> мен{' '}
              <em>құлан</em> секілді түрлерді қалпына келтіруге ғылыми негіз болады.
            </p>
          </article>
        </div>

        {/* 5 Rarity Categories Table / Cards */}
        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif-editorial text-3xl font-bold text-[#141816]">
              Сиректік мәртебесінің 5 санаты (I–V санаттар)
            </h3>
            <span className="text-xs uppercase tracking-[0.14em] text-[#525B56]">
              ҚР Қызыл кітабы және IUCN жіктемесі
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RARITY_CATEGORIES.map((cat) => (
              <div
                key={cat.code}
                className="print-avoid-break flex flex-col justify-between rounded-sm border border-[#E5E2DC] bg-white p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-bold tracking-wider ${cat.bgClass}`}
                    >
                      {cat.roman}
                    </span>
                  </div>
                  <h4 className="font-serif-editorial text-lg font-bold leading-snug text-[#141816]">
                    {cat.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#525B56]">{cat.description}</p>
                </div>
                <div className="mt-4 border-t border-[#E5E2DC] pt-3 text-[11px] font-medium text-[#141816]/75">
                  IUCN: {cat.iucn}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
