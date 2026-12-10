import React, { useMemo, useState } from 'react';
import { Award, BarChart3, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { ECO_REGIONS, QUIZ_QUESTIONS, RARITY_CATEGORIES } from '../data/reference';

export default function QuizAndStatsSection({ allSpecies }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const categoryStats = useMemo(() => {
    return RARITY_CATEGORIES.map((cat) => {
      const faunaCount = allSpecies.filter(
        (s) => s.type === 'fauna' && s.category === cat.code
      ).length;
      const floraCount = allSpecies.filter(
        (s) => s.type === 'flora' && s.category === cat.code
      ).length;
      return {
        ...cat,
        faunaCount,
        floraCount,
        total: faunaCount + floraCount,
      };
    });
  }, [allSpecies]);

  const regionStats = useMemo(() => {
    return ECO_REGIONS.map((region) => ({
      id: region.id,
      name: region.name,
      count: allSpecies.filter((s) => s.regions.includes(region.id)).length,
    })).sort((a, b) => b.count - a.count);
  }, [allSpecies]);

  const maxRegionCount = Math.max(...regionStats.map((r) => r.count), 1);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (optionIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section id="quiz" className="border-b border-[#E5E2DC] bg-[#F5F6F2] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B91C1C]">
              IX Бөлім • Талдау және интерактивті тексеру
            </span>
            <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#141816] sm:text-5xl">
              Сиректік статистикасы және Эко-викторина
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-[#525B56]">
            Каталогтағы {allSpecies.length} түрдің сиректік санаттары мен экожүйелер бойынша үлесі және білімді
            бекітуге арналған ғылыми викторина.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Rarity & Ecosystem Statistics */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-[#E5E2DC] bg-white p-6">
              <div className="mb-4 flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-[#B91C1C]" />
                <h3 className="font-serif-editorial text-2xl font-bold text-[#141816]">
                  Санаттар бойынша үлестірім
                </h3>
              </div>
              <div className="space-y-3.5">
                {categoryStats.map((stat) => {
                  const pct = Math.round((stat.total / allSpecies.length) * 100);
                  return (
                    <div key={stat.code}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#141816]">
                          {stat.roman}{' '}
                          <span className="font-normal text-[#525B56]">
                            ({stat.faunaCount} жануар, {stat.floraCount} өсімдік)
                          </span>
                        </span>
                        <span className="font-mono font-bold text-[#141816]">
                          {stat.total} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-xs bg-[#FAF9F6] border border-[#E5E2DC]">
                        <div
                          className="h-full transition-all duration-500"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: stat.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-sm border border-[#E5E2DC] bg-white p-6">
              <h3 className="font-serif-editorial mb-4 text-2xl font-bold text-[#141816]">
                Экожүйелер бойынша түр байлығы
              </h3>
              <div className="space-y-2.5">
                {regionStats.map((reg) => {
                  const widthPct = Math.round((reg.count / maxRegionCount) * 100);
                  return (
                    <div key={reg.id} className="flex items-center gap-3 text-xs">
                      <span className="w-32 shrink-0 font-medium text-[#141816]">{reg.name}</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-xs bg-[#FAF9F6] border border-[#E5E2DC]">
                        <div
                          className="h-full bg-[#2D4F3E]"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                      <span className="w-10 text-right font-mono font-semibold text-[#2D4F3E]">
                        {reg.count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive Scientific Quiz */}
          <div className="rounded-sm border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-[#E5E2DC] pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2D4F3E]">
                  Интерактивті білім тексеру
                </span>
                <h3 className="font-serif-editorial text-2xl font-bold text-[#141816] sm:text-3xl">
                  Қызыл кітап эко-викторинасы
                </h3>
              </div>
              {!finished && (
                <span className="rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] px-3 py-1 font-mono text-xs font-semibold text-[#141816]">
                  {currentIdx + 1} / {QUIZ_QUESTIONS.length}
                </span>
              )}
            </div>

            {!finished ? (
              <div>
                <p className="font-serif-editorial text-xl font-semibold leading-snug text-[#141816] sm:text-2xl">
                  {currentQuestion.question}
                </p>

                <div className="mt-6 space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    let btnStyle =
                      'border-[#E5E2DC] bg-[#FAF9F6] text-[#141816] hover:border-[#141816] hover:bg-white';

                    if (selectedOption !== null) {
                      if (isCorrect) {
                        btnStyle = 'border-[#2D4F3E] bg-[#2D4F3E]/10 text-[#141816] font-semibold';
                      } else if (isPicked && !isCorrect) {
                        btnStyle = 'border-[#B91C1C] bg-[#B91C1C]/10 text-[#B91C1C]';
                      } else {
                        btnStyle = 'border-[#E5E2DC] bg-[#FAF9F6]/60 text-[#525B56] opacity-70';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(idx)}
                        disabled={selectedOption !== null}
                        className={`flex w-full items-center justify-between rounded-sm border px-4 py-3 text-left text-sm transition-colors ${btnStyle}`}
                      >
                        <span>
                          <span className="mr-2 font-mono text-xs opacity-60">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          {opt}
                        </span>
                        {selectedOption !== null && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2D4F3E]" />
                        )}
                        {selectedOption !== null && isPicked && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-[#B91C1C]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-5 rounded-sm border border-[#E5E2DC] bg-[#FAF9F6] p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2D4F3E]">
                      Ғылыми түсіндірме
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#141816]/90">
                      {currentQuestion.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="mt-4 rounded-sm bg-[#141816] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#B91C1C]"
                    >
                      {currentIdx + 1 < QUIZ_QUESTIONS.length
                        ? 'Келесі сұрақ →'
                        : 'Нәтижені көру'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#2D4F3E]/10 text-[#2D4F3E]">
                  <Award className="h-7 w-7" />
                </div>
                <h4 className="font-serif-editorial text-3xl font-bold text-[#141816]">
                  Нәтижеңіз: {score} / {QUIZ_QUESTIONS.length}
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#525B56]">
                  {score >= 7
                    ? 'Тамаша нәтиже! Сіз Қазақстанның сирек өсімдіктері мен жануарлары туралы терең ғылыми білім көрсеттіңіз.'
                    : score >= 4
                    ? 'Жақсы нәтиже! Каталогтағы ғылыми төлқұжаттарды қарап, біліміңізді одан әрі толықтыра аласыз.'
                    : 'Қызыл кітап каталогын мұқият оқып, викторинаны қайта тапсырып көріңіз!'}
                </p>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#141816] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#B91C1C]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Викторинаны қайта бастау</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
