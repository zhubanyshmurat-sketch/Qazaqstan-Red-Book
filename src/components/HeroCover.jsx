import React, { useEffect, useState } from 'react';
import { ArrowDownRight, Check, Edit3, RotateCcw } from 'lucide-react';
import { FAUNA_SPECIES, FLORA_SPECIES } from '../data/species';

const N_FAUNA = FAUNA_SPECIES.length;
const N_FLORA = FLORA_SPECIES.length;

const DEFAULT_AUTHOR_INFO = {
  authors: 'Муслим Жібек, Мақсат Алуа, Мұратқызы Жарқынай, Өскенбай Ұлдай, Парымбек Диана',
  institution: 'Қазақстан Республикасының білім беру мекемесі',
  supervisor: 'Ғылыми жетекші: б.ғ.к., биология пәнінің оқытушысы',
  year: '2026 жыл • Алматы / Астана',
  note: 'Бұл өрісті «Өңдеу» батырмасы арқылы мекеме немесе жетекші деректеріне сәйкес толықтыруға болады.',
};

const STORAGE_KEY = 'qyzyl_kitap_author_info_v2';

export default function HeroCover() {
  const [authorInfo, setAuthorInfo] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_AUTHOR_INFO, ...JSON.parse(saved) } : DEFAULT_AUTHOR_INFO;
    } catch {
      return DEFAULT_AUTHOR_INFO;
    }
  });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(authorInfo);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authorInfo));
    } catch {
      // ignore storage quota errors
    }
  }, [authorInfo]);

  const handleSave = () => {
    setAuthorInfo(draft);
    setEditing(false);
  };

  const handleReset = () => {
    setDraft(DEFAULT_AUTHOR_INFO);
    setAuthorInfo(DEFAULT_AUTHOR_INFO);
    setEditing(false);
  };

  return (
    <section
      id="cover"
      className="relative min-h-[90vh] border-b border-[#E5E2DC] bg-[#141816] text-[#FAF9F6] overflow-hidden"
    >
      {/* Background Editorial Wildlife Imagery */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="https://inaturalist-open-data.s3.amazonaws.com/photos/16308659/large.jpg"
          alt="Қар барысы — Қазақстанның Қызыл кітабы"
          className="h-full w-full object-cover object-center opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141816]/85 via-[#141816]/75 to-[#141816]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(185,28,28,0.18),transparent_55%)]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col justify-between px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Top Editorial Masthead Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
          <div className="inline-flex items-center gap-2.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#B91C1C]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAF9F6]/85">
              4-Басылым • Цифрлық ғылыми энциклопедия
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#FAF9F6]/65">
            <span>IUCN &amp; GBIF Үйлесімді</span>
            <span className="text-white/25">|</span>
            <span>ISSN 2026-KZ-RB</span>
          </div>
        </div>

        {/* Main Cover Grid */}
        <div className="my-12 grid items-end gap-10 lg:grid-cols-12 lg:my-16">
          <div className="lg:col-span-7">
            <p className="mb-4 inline-flex items-center gap-2 rounded-sm border border-[#B91C1C]/60 bg-[#B91C1C]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FCA5A5]">
              Қазақстан Республикасының Биоалуантүрлілік Мұрасы
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              ҚЫЗЫЛ КІТАП
            </h1>
            <p className="font-serif-editorial mt-5 max-w-2xl text-xl leading-relaxed text-[#FAF9F6]/85 sm:text-2xl">
              Қазақстанның сирек кездесетін және жойылып кету қаупі төнген өсімдіктері мен
              жануарларының цифрлық каталогы
            </p>

            {/* Quick Navigation CTAs */}
            <div className="no-print mt-8 flex flex-wrap gap-3">
              <a
                href="#fauna"
                className="inline-flex items-center gap-2 rounded-sm bg-[#B91C1C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#991B1B]"
              >
                <span>Жануарлар каталогы ({N_FAUNA})</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#flora"
                className="inline-flex items-center gap-2 rounded-sm bg-[#2D4F3E] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#223C2F]"
              >
                <span>Өсімдіктер каталогы ({N_FLORA})</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#map"
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/15"
              >
                <span>Интерактивті карта</span>
              </a>
            </div>
          </div>

          {/* Editable Author & Project Info Card */}
          <div className="lg:col-span-5">
            <div className="rounded-sm border border-white/15 bg-[#1C221F]/90 p-6 backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FCA5A5]">
                    Жоба төлқұжаты
                  </span>
                  <h2 className="font-serif-editorial text-xl font-semibold text-white">
                    Авторлар туралы мәлімет
                  </h2>
                </div>
                <div className="no-print flex items-center gap-1.5">
                  {!editing ? (
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(authorInfo);
                        setEditing(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-sm border border-white/20 px-2.5 py-1 text-[11px] font-medium text-white/85 transition-colors hover:bg-white/10"
                    >
                      <Edit3 className="h-3 w-3" />
                      <span>Өңдеу</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleSave}
                        className="inline-flex items-center gap-1 rounded-sm bg-[#2D4F3E] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#3A6650]"
                      >
                        <Check className="h-3 w-3" />
                        <span>Сақтау</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        title="Бастапқы мәнге қайтару"
                        className="inline-flex items-center rounded-sm border border-white/20 p-1 text-white/75 hover:bg-white/10"
                      >
                        <RotateCcw className="h-3 w-3" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {!editing ? (
                <dl className="space-y-2.5 text-sm">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-white/50">
                      Автор(лар)
                    </dt>
                    <dd className="font-medium text-white">{authorInfo.authors}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-white/50">
                      Мекеме / Оқу орны
                    </dt>
                    <dd className="text-white/90">{authorInfo.institution}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-white/50">
                      Ғылыми жетекші
                    </dt>
                    <dd className="text-white/90">{authorInfo.supervisor}</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs text-white/70">
                    <span>{authorInfo.year}</span>
                    <span className="text-[#FCA5A5]">Цифрлық басылым</span>
                  </div>
                  {authorInfo.note && (
                    <p className="text-[11px] italic leading-relaxed text-white/55">
                      {authorInfo.note}
                    </p>
                  )}
                </dl>
              ) : (
                <div className="space-y-2.5 text-xs">
                  <div>
                    <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-white/60">
                      Автор(лар)
                    </label>
                    <input
                      type="text"
                      value={draft.authors}
                      onChange={(e) => setDraft({ ...draft, authors: e.target.value })}
                      className="w-full rounded-sm border border-white/20 bg-black/30 px-2.5 py-1.5 text-white focus:border-[#FCA5A5] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-white/60">
                      Мекеме / Оқу орны
                    </label>
                    <input
                      type="text"
                      value={draft.institution}
                      onChange={(e) => setDraft({ ...draft, institution: e.target.value })}
                      className="w-full rounded-sm border border-white/20 bg-black/30 px-2.5 py-1.5 text-white focus:border-[#FCA5A5] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-white/60">
                      Ғылыми жетекші
                    </label>
                    <input
                      type="text"
                      value={draft.supervisor}
                      onChange={(e) => setDraft({ ...draft, supervisor: e.target.value })}
                      className="w-full rounded-sm border border-white/20 bg-black/30 px-2.5 py-1.5 text-white focus:border-[#FCA5A5] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-white/60">
                      Жылы және қаласы
                    </label>
                    <input
                      type="text"
                      value={draft.year}
                      onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                      className="w-full rounded-sm border border-white/20 bg-black/30 px-2.5 py-1.5 text-white focus:border-[#FCA5A5] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-white/60">
                      Қосымша ескертпе
                    </label>
                    <textarea
                      rows={2}
                      value={draft.note}
                      onChange={(e) => setDraft({ ...draft, note: e.target.value })}
                      className="w-full rounded-sm border border-white/20 bg-black/30 px-2.5 py-1.5 text-white focus:border-[#FCA5A5] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Editorial Metrics Bar */}
        <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
          {[
            { value: String(N_FAUNA + N_FLORA), label: 'Толық ғылыми төлқұжат' },
            { value: `${N_FAUNA} + ${N_FLORA}`, label: 'Сирек жануар мен өсімдік' },
            { value: '7 аймақ', label: 'Экологиялық таралу картасы' },
            { value: '11 бөлім', label: 'Академиялық құрылым' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-serif-editorial text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </div>
              <div className="text-[11px] uppercase tracking-[0.12em] text-white/60">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
