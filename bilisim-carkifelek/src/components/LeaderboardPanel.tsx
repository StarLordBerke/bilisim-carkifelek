import { useState } from 'react';
import { ChevronDown, ChevronUp, Minus, Plus, RotateCcw, Trophy } from 'lucide-react';

interface LeaderboardPanelProps {
  students: string[];
  scores: Record<string, number>;
  activeStudent: string | null;
  onAdjustScore: (name: string, delta: number) => void;
  onResetScores: () => void;
}

export default function LeaderboardPanel({
  students,
  scores,
  activeStudent,
  onAdjustScore,
  onResetScores,
}: LeaderboardPanelProps) {
  const [isOpen, setIsOpen] = useState(true);

  const ranked = [...students]
    .map((name) => ({
      name,
      score: scores[name] ?? 0,
    }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'tr'));

  const totalPoints = ranked.reduce((acc, item) => acc + item.score, 0);
  const topScore = ranked[0]?.score ?? 0;

  return (
    <section
      aria-label="Sınıf Skor Tablosu"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 px-4 sm:px-5 py-3.5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex items-center gap-2.5 sm:gap-3 text-left min-h-[44px] flex-1 min-w-[210px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-lg"
          aria-expanded={isOpen}
        >
          <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
          <div className="flex items-baseline gap-x-2.5 gap-y-0.5 flex-wrap">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              Liderlik ve Skor Tablosu
            </h2>
            <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-mono-num">
              {students.length} Öğrenci <span aria-hidden="true">·</span> Toplam{' '}
              {totalPoints} Puan
            </span>
          </div>
          <span className="ml-auto text-slate-500 dark:text-slate-400 shrink-0">
            {isOpen ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </span>
        </button>

        {totalPoints > 0 && (
          <button
            type="button"
            onClick={onResetScores}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Tüm puanları sıfırla"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Puanları Sıfırla</span>
          </button>
        )}
      </div>

      {isOpen && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800">
          {ranked.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-4 text-center">
              Sınıf listesi boş. Ayarlar panelinden öğrenci ekleyebilirsiniz.
            </p>
          ) : (
            <div className="flex flex-col gap-2 max-h-[420px] overflow-y-auto pr-1">
              {ranked.map((entry, idx) => {
                const isActive = activeStudent === entry.name;
                const isLeader = topScore > 0 && entry.score === topScore;
                const rankBg =
                  isLeader
                    ? 'bg-amber-500 text-white'
                    : idx === 1 && entry.score > 0
                    ? 'bg-slate-400 dark:bg-slate-500 text-white'
                    : idx === 2 && entry.score > 0
                    ? 'bg-orange-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200';

                return (
                  <div
                    key={entry.name}
                    className={`flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border transition-colors ${
                      isActive
                        ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-700'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-bold font-mono-num flex items-center justify-center shrink-0 ${rankBg}`}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100 break-words leading-snug">
                        {entry.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onAdjustScore(entry.name, -5)}
                        disabled={entry.score <= 0}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 cursor-pointer transition-colors"
                        aria-label={`${entry.name} puanından 5 düş`}
                        title="-5 Puan"
                      >
                        <Minus className="w-4 h-4" />
                      </button>

                      <span className="min-w-[54px] sm:min-w-[68px] text-center font-bold font-mono-num text-sm sm:text-base text-slate-900 dark:text-white">
                        {entry.score}{' '}
                        <span className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
                          Puan
                        </span>
                      </span>

                      <button
                        type="button"
                        onClick={() => onAdjustScore(entry.name, 10)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer transition-colors"
                        aria-label={`${entry.name} puanına 10 ekle`}
                        title="+10 Puan"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
