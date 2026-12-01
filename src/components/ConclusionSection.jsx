import React from 'react';
import { BookOpenCheck, Printer } from 'lucide-react';
import { BIBLIOGRAPHY } from '../data/reference';

export default function ConclusionSection({ onPrintAll }) {
  return (
    <section id="conclusion" className="bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2D4F3E]">
              XI Бөлім • Академиялық қорытынды
            </span>
            <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#141816] sm:text-5xl">
              Қорытынды және пайдаланылған дереккөздер
            </h2>
          </div>

          <button
            type="button"
            onClick={onPrintAll}
            className="no-print inline-flex items-center gap-2 rounded-sm bg-[#B91C1C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#991B1B]"
          >
            <Printer className="h-4 w-4" />
            <span>PDF ретінде жүктеу / Басып шығару</span>
          </button>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Academic Conclusion */}
          <div className="lg:col-span-5">
            <div className="rounded-sm border border-[#E5E2DC] bg-white p-6 sm:p-8">
              <h3 className="font-serif-editorial text-2xl font-bold text-[#141816]">
                Биоалуантүрлілікті сақтау — ұрпақ алдындағы парыз
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#525B56]">
                Қазақстанның Қызыл кітабына енген әрбір өсімдік пен жануар — миллиондаған жылдық
                эволюцияның қайталанбас нәтижесі және тұтас экожүйенің ажырамас буыны.{' '}
                <em>Сиверс алмасы</em> мен <em>Грейг қызғалдағы</em> әлемдік генетикалық қордың
                негізін қаласа, <em>Қар барысы</em>, <em>Ақбөкен</em> және{' '}
                <em>Жетісу аяқтыбалығы</em> таулы-далалы ортаның экологиялық саулығын айқындайды.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#525B56]">
                Осы цифрлық каталогтың басты мақсаты — ғылыми дәл деректерді, заманауи QR-кодтарды
                және интерактивті картаны біріктіре отырып, Қазақстанның сирек табиғи мұрасын
                зерттеуге, насихаттауға және болашақ ұрпаққа аман жеткізуге үлес қосу.
              </p>
              <div className="mt-6 border-t border-[#E5E2DC] pt-4">
                <p className="font-serif-editorial text-lg italic text-[#2D4F3E]">
                  «Табиғатты қорғау — өз болашағымызды қорғау.»
                </p>
              </div>
            </div>
          </div>

          {/* Official Bibliography */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#E5E2DC] bg-white p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2">
                <BookOpenCheck className="h-5 w-5 text-[#B91C1C]" />
                <h3 className="font-serif-editorial text-2xl font-bold text-[#141816]">
                  Пайдаланылған ғылыми әдебиеттер мен ресми дереккөздер
                </h3>
              </div>

              <ol className="space-y-4">
                {BIBLIOGRAPHY.map((item, idx) => (
                  <li
                    key={item.citation}
                    className="flex gap-3 border-b border-[#E5E2DC]/70 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-xs font-bold text-[#B91C1C] pt-0.5">
                      [{idx + 1}]
                    </span>
                    <div>
                      <p className="text-sm leading-relaxed text-[#141816]">{item.citation}</p>
                      <span className="mt-1 inline-block rounded-sm bg-[#FAF9F6] border border-[#E5E2DC] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#525B56]">
                        {item.tag}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#E5E2DC] pt-6 text-xs text-[#525B56] sm:flex-row">
          <div>
            <strong className="font-serif-editorial text-sm text-[#141816]">ҚЫЗЫЛ КІТАП</strong> —
            Қазақстанның сирек өсімдіктері мен жануарларының цифрлық энциклопедиясы
          </div>
          <div>Барлық 70 түр iNaturalist, GBIF және Wikimedia Commons дерекқорларымен сәйкестендірілген.</div>
        </footer>
      </div>
    </section>
  );
}
