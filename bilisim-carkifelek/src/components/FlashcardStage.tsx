import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Grid3X3,
  HelpCircle,
  Layers,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Shuffle,
  UserCheck,
  X,
  XCircle,
} from 'lucide-react';
import { CATEGORIES, CardTypeFilter, CategoryId, Flashcard } from '../data/flashcards';

interface FlashcardStageProps {
  activeStudent: string | null;
  isCoverOpen: boolean;
  currentCard: Flashcard | null;
  cardsPool: Flashcard[];
  seenCardIds: string[];
  cardPosition: { current: number; total: number };
  isFlipped: boolean;
  onStartFromCover: () => void;
  onOpenCover: () => void;
  onFlipCard: () => void;
  onDrawNewCard: () => void;
  onSelectCardById: (id: string) => void;
  onPrevCard: () => void;
  onNextCard: () => void;
  onCorrectAnswer: () => void;
  onPassAnswer: () => void;
  // Timer props
  duration: number;
  timeLeft: number;
  isTimerRunning: boolean;
  onStartTimer: () => void;
  onPauseTimer: () => void;
  onResetTimer: () => void;
  // Category & Type quick filters
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  cardTypeFilter: CardTypeFilter;
  onSelectCardTypeFilter: (type: CardTypeFilter) => void;
  hasConceptCards?: boolean;
  roundFeedback: { type: 'correct' | 'pass'; message: string } | null;
}

const CARD_TYPE_TABS: { id: CardTypeFilter; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'concept', label: 'Kavramlar' },
  { id: 'question', label: 'Sorular' },
];

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function FlashcardStage({
  activeStudent,
  isCoverOpen,
  currentCard,
  cardsPool,
  seenCardIds,
  cardPosition,
  isFlipped,
  onStartFromCover,
  onOpenCover,
  onFlipCard,
  onDrawNewCard,
  onSelectCardById,
  onPrevCard,
  onNextCard,
  onCorrectAnswer,
  onPassAnswer,
  duration,
  timeLeft,
  isTimerRunning,
  onStartTimer,
  onPauseTimer,
  onResetTimer,
  selectedCategory,
  onSelectCategory,
  cardTypeFilter,
  onSelectCardTypeFilter,
  hasConceptCards = false,
  roundFeedback,
}: FlashcardStageProps) {
  const [isCardPickerOpen, setIsCardPickerOpen] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<Flashcard | null>(null);

  const selectedCategoryMeta = CATEGORIES.find((c) => c.id === selectedCategory);
  const categoryLabel = currentCard
    ? CATEGORIES.find((c) => c.id === currentCard.category)?.label ?? ''
    : '';

  const isQuestion = currentCard?.cardType === 'question';

  const progress = duration > 0 ? Math.max(0, Math.min(1, timeLeft / duration)) : 0;
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const isCritical = timeLeft <= 5 && timeLeft > 0;
  const isTimeUp = timeLeft === 0;
  const durationLabel = duration % 60 === 0 ? `${duration / 60} dk` : `${duration} sn`;

  const previewCard = hoveredCard ?? currentCard;

  return (
    <section
      aria-label="Bilgi Kartı ve Sayaç Alanı"
      className="flex flex-col gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm"
    >
      {/* Top Bar: Active Student + Category Filter + Countdown Timer */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        {/* Student & Category */}
        <div className="flex flex-col gap-2.5 min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <UserCheck
              className={`w-5 h-5 shrink-0 ${
                activeStudent
                  ? 'text-sky-600 dark:text-sky-400'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            />
            {activeStudent ? (
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Sıradaki Öğrenci:
                </span>
                <span className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {activeStudent}
                </span>
              </div>
            ) : (
              <span className="text-base sm:text-lg font-semibold text-slate-600 dark:text-slate-300">
                Çarkı çevirerek öğrenci seçin veya doğrudan kart çalışın
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <label htmlFor="quick-category-select" className="sr-only">
              Konu Kategorisi Seç
            </label>
            <select
              id="quick-category-select"
              value={selectedCategory}
              onChange={(e) => onSelectCategory(e.target.value as CategoryId)}
              className="w-full sm:w-auto px-3 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer max-w-full"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  Konu: {cat.label}
                </option>
              ))}
            </select>

            {hasConceptCards && (
              <div
                role="group"
                aria-label="Kart Türü Filtresi"
                className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              >
                {CARD_TYPE_TABS.map((tab) => {
                  const active = cardTypeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onSelectCardTypeFilter(tab.id)}
                      aria-pressed={active}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap text-center ${
                        active
                          ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}

            {cardsPool.length > 0 && (
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={onPrevCard}
                  disabled={isCoverOpen}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
                  aria-label="Önceki Sayfa"
                  title={
                    !isCoverOpen && cardPosition.current === 1
                      ? '0. Sayfa (Kapak)'
                      : 'Önceki Soru'
                  }
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsCardPickerOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 hover:bg-sky-100 dark:hover:bg-sky-900/50 text-sky-800 dark:text-sky-200 text-xs sm:text-sm font-bold font-mono-num transition-colors cursor-pointer whitespace-nowrap"
                  title={`0–${cardsPool.length} arası sayfa veya soru seç`}
                >
                  <Grid3X3 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                  <span>
                    {isCoverOpen
                      ? `0. Sayfa / ${cardPosition.total}`
                      : `${hasConceptCards ? 'Kart' : 'Soru'} ${cardPosition.current} / ${cardPosition.total}`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onNextCard}
                  disabled={cardsPool.length === 0}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
                  aria-label={isCoverOpen ? '1. Soruya Geç' : 'Sonraki Soru'}
                  title={isCoverOpen ? '1. Soruya Geç' : 'Sonraki Soru'}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Countdown Timer Widget */}
        <div
          className={`flex items-center justify-between sm:justify-end gap-3 px-4 py-2.5 rounded-2xl border transition-colors ${
            isTimeUp
              ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
              : isCritical
              ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800'
              : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700/80'
          }`}
        >
          <div className="flex items-center gap-3">
            {/* Circular SVG ring */}
            <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 60 60">
                <circle
                  cx="30"
                  cy="30"
                  r={radius}
                  fill="none"
                  className="stroke-slate-200 dark:stroke-slate-700"
                  strokeWidth="5"
                />
                <circle
                  cx="30"
                  cy="30"
                  r={radius}
                  fill="none"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className={`transition-all duration-300 ${
                    isTimeUp || isCritical
                      ? 'stroke-rose-600 dark:stroke-rose-500'
                      : 'stroke-sky-600 dark:stroke-sky-400'
                  }`}
                />
              </svg>
              <span
                className={`absolute text-xs font-bold font-mono-num ${
                  isTimeUp || isCritical
                    ? 'text-rose-700 dark:text-rose-300'
                    : 'text-slate-800 dark:text-slate-100'
                }`}
              >
                {timeLeft}
              </span>
            </div>

            <div className="flex flex-col">
              <span
                className={`text-2xl font-bold font-mono-num leading-none ${
                  isTimeUp || isCritical
                    ? 'text-rose-700 dark:text-rose-300'
                    : 'text-slate-900 dark:text-white'
                }`}
              >
                {formatTime(timeLeft)}
              </span>
              <span className="text-xs font-semibold mt-1 flex items-center gap-1">
                {isTimeUp ? (
                  <span className="text-rose-600 dark:text-rose-400 inline-flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Süre Doldu
                  </span>
                ) : isCritical ? (
                  <span className="text-rose-600 dark:text-rose-400 inline-flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Son Saniyeler
                  </span>
                ) : isTimerRunning ? (
                  <span className="text-sky-600 dark:text-sky-400">
                    Sayaç İşliyor
                  </span>
                ) : (
                  <span className="text-slate-500 dark:text-slate-400">
                    Hazır ({durationLabel})
                  </span>
                )}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isTimerRunning ? (
              <button
                type="button"
                onClick={onPauseTimer}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                aria-label="Sayacı Duraklat"
              >
                <Pause className="w-4 h-4 fill-current" />
                <span>Duraklat</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onStartTimer}
                disabled={timeLeft === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-45 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                aria-label="Sayacı Başlat"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Başlat</span>
              </button>
            )}

            <button
              type="button"
              onClick={onResetTimer}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
              aria-label="Sayacı Sıfırla"
              title="Sayacı Sıfırla"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Optional Round Feedback Banner */}
      {roundFeedback && (
        <div
          role="status"
          className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm sm:text-base font-semibold border ${
            roundFeedback.type === 'correct'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200'
          }`}
        >
          {roundFeedback.type === 'correct' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <XCircle className="w-5 h-5 shrink-0 text-amber-600 dark:text-amber-400" />
          )}
          <span>{roundFeedback.message}</span>
        </div>
      )}

      {/* Page 0 Cover or 3D Flip Flashcard Area with Layered Deck Backing */}
      {isCoverOpen && cardsPool.length > 0 ? (
        <div className="relative pt-1.5 pb-3 px-1">
          {/* Subtle physical card stack layers */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-6 top-3 bottom-0.5 rounded-3xl bg-slate-200/75 dark:bg-slate-800/60 border border-slate-300/60 dark:border-slate-700/50 rotate-[0.7deg]"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-4 top-2.5 bottom-1 rounded-3xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-300/70 dark:border-slate-700/60 -rotate-[0.6deg]"
          />

          <div className="relative w-full min-h-[300px] sm:min-h-[380px] rounded-3xl border border-slate-200/90 dark:border-slate-700 bg-gradient-to-br from-white via-slate-50 to-sky-50/80 dark:from-slate-800 dark:via-slate-800/95 dark:to-slate-900 flex flex-col justify-between shadow-lg ring-1 ring-inset ring-white/70 dark:ring-white/5 overflow-hidden">
            {/* Soft ambient corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-25 dark:opacity-20 bg-sky-400"
            />

            {/* Top decorative hairline */}
            <div
              aria-hidden="true"
              className="h-2 w-full shrink-0 bg-gradient-to-r from-sky-500 via-cyan-500 to-indigo-500"
            />

            <div className="relative flex-1 flex flex-col justify-between p-5 sm:p-9">
              {/* Cover Header */}
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-700/80 text-xs sm:text-sm font-semibold">
                <div className="flex items-center gap-2 min-w-0 text-slate-600 dark:text-slate-300">
                  <span className="font-mono-num text-slate-900 dark:text-white shrink-0">
                    0. Sayfa
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                    ·
                  </span>
                  <span className="truncate">Kapak</span>
                </div>

                <span className="inline-flex items-center gap-1.5 shrink-0 text-sky-700 dark:text-sky-300 font-mono-num">
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>{cardsPool.length} Soru Hazır</span>
                </span>
              </div>

              {/* Cover Center Focal Title */}
              <div className="my-auto py-5 text-center flex flex-col items-center justify-center gap-4">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shadow-xs border bg-sky-100/85 dark:bg-sky-500/15 border-sky-200 dark:border-sky-500/30 text-sky-600 dark:text-sky-400"
                >
                  <BookOpen className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>

                <div className="space-y-2 max-w-xl">
                  <h3
                    className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    Bilgi Kartları
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedCategory === 'all'
                      ? `Bilişim Teknolojileri ve Windows 10 konularından ${cardsPool.length} soruluk sınıf içi soru-cevap destesi.`
                      : `${selectedCategoryMeta?.label ?? 'Seçili Ünite'} konusunda ${cardsPool.length} soruluk çalışma destesi.`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onStartFromCover}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-xl font-bold text-sm sm:text-base bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white shadow-sm transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 fill-current shrink-0" />
                    <span>1. Soruya Başla</span>
                  </button>

                  <button
                    type="button"
                    onClick={onDrawNewCard}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl font-bold text-sm sm:text-base border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Shuffle className="w-4 h-4 shrink-0" />
                    <span>Rastgele Soru Çek</span>
                  </button>
                </div>
              </div>

              {/* Cover Footer */}
              <div className="pt-3 border-t border-slate-200/70 dark:border-slate-700/70 flex items-center justify-center text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 text-center">
                <span>
                  Başlamak için bir soru açın, numara seçin veya sol taraftan çarkı çevirin
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : currentCard ? (
        <div className="relative pt-1.5 pb-3 px-1">
          {/* Subtle physical card stack layers */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-6 top-3 bottom-0.5 rounded-3xl bg-slate-200/75 dark:bg-slate-800/60 border border-slate-300/60 dark:border-slate-700/50 rotate-[0.7deg]"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-4 top-2.5 bottom-1 rounded-3xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-300/70 dark:border-slate-700/60 -rotate-[0.6deg]"
          />

          <div className="perspective-1200 relative w-full">
            <div
              role="button"
              tabIndex={0}
              onClick={onFlipCard}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onFlipCard();
                }
              }}
              aria-label={
                isFlipped
                  ? 'Kartın ön yüzüne dönmek için tıklayın'
                  : 'Cevabı görmek için karta tıklayın'
              }
              className={`relative w-full min-h-[300px] sm:min-h-[380px] preserve-3d card-flip-transition cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500 rounded-3xl ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Face (Question / Concept) */}
              <div className="absolute inset-0 backface-hidden rounded-3xl border border-slate-200/90 dark:border-slate-700 bg-gradient-to-br from-white via-slate-50 to-sky-50/70 dark:from-slate-800 dark:via-slate-800/95 dark:to-slate-900 flex flex-col justify-between shadow-lg ring-1 ring-inset ring-white/70 dark:ring-white/5 overflow-hidden">
                {/* Soft ambient corner glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-25 dark:opacity-20 ${
                    isQuestion ? 'bg-amber-400' : 'bg-sky-400'
                  }`}
                />

                {/* Top decorative hairline */}
                <div
                  aria-hidden="true"
                  className={`h-2 w-full shrink-0 ${
                    isQuestion
                      ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500'
                      : 'bg-gradient-to-r from-sky-500 via-cyan-500 to-indigo-500'
                  }`}
                />

                <div className="relative flex-1 flex flex-col justify-between p-5 sm:p-9 overflow-y-auto">
                  {/* Front Header */}
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-700/80 text-xs sm:text-sm font-semibold">
                    <div className="flex items-center gap-2 min-w-0 text-slate-600 dark:text-slate-300">
                      <span className="font-mono-num text-slate-900 dark:text-white shrink-0">
                        #{cardPosition.current}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <span className="truncate">{categoryLabel}</span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 shrink-0 ${
                        isQuestion
                          ? 'text-amber-700 dark:text-amber-300'
                          : 'text-sky-700 dark:text-sky-300'
                      }`}
                    >
                      {isQuestion ? (
                        <HelpCircle className="w-4 h-4 shrink-0" />
                      ) : (
                        <BookOpen className="w-4 h-4 shrink-0" />
                      )}
                      <span>{isQuestion ? 'Klasik Soru' : 'Kavram Kartı'}</span>
                    </span>
                  </div>

                  {/* Center Focal Icon + Prompt (No Hints) */}
                  <div className="my-auto py-5 text-center flex flex-col items-center justify-center gap-4">
                    <div
                      aria-hidden="true"
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shadow-xs border ${
                        isQuestion
                          ? 'bg-amber-100/80 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30 text-amber-600 dark:text-amber-400'
                          : 'bg-sky-100/80 dark:bg-sky-500/15 border-sky-200 dark:border-sky-500/30 text-sky-600 dark:text-sky-400'
                      }`}
                    >
                      {isQuestion ? (
                        <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                      ) : (
                        <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
                      )}
                    </div>

                    <h3
                      className={`font-display font-extrabold text-slate-900 dark:text-white tracking-tight ${
                        isQuestion
                          ? 'text-xl sm:text-3xl xl:text-[32px] leading-snug max-w-2xl'
                          : 'text-2xl sm:text-4xl xl:text-[42px] leading-tight max-w-2xl'
                      }`}
                      style={{ textWrap: 'balance' }}
                    >
                      {currentCard.term}
                    </h3>
                  </div>

                  {/* Front Footer */}
                  <div className="pt-3 border-t border-slate-200/70 dark:border-slate-700/70 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-sky-700 dark:text-sky-400 text-center">
                    <RotateCw className="w-4 h-4 shrink-0" />
                    <span>Cevabı görmek için karta dokunun veya aşağıdaki butonu kullanın</span>
                  </div>
                </div>
              </div>

              {/* Back Face (Answer / Explanation) */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border border-emerald-200 dark:border-emerald-800/80 bg-gradient-to-br from-emerald-50/85 via-white to-teal-50/75 dark:from-slate-800 dark:via-slate-800/95 dark:to-emerald-950/35 flex flex-col justify-between shadow-lg ring-1 ring-inset ring-white/70 dark:ring-white/5 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-emerald-400 blur-3xl opacity-20"
                />

                {/* Top decorative hairline */}
                <div
                  aria-hidden="true"
                  className="h-2 w-full shrink-0 bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500"
                />

                <div className="relative flex-1 flex flex-col justify-between p-6 sm:p-8 overflow-y-auto">
                  {/* Back Header */}
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-emerald-200/80 dark:border-slate-700">
                    <h3 className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-200 truncate">
                      #{cardPosition.current} · {currentCard.term}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Cevap</span>
                    </span>
                  </div>

                  {/* Clean Concise Answer Points */}
                  <ul className="my-auto py-4 space-y-2.5 text-left">
                    {currentCard.explanation.map((line, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 px-4 py-3.5 rounded-2xl bg-white/95 dark:bg-slate-900/70 border border-emerald-200/80 dark:border-emerald-800/45 text-base sm:text-lg xl:text-[19px] text-slate-800 dark:text-slate-100 leading-relaxed font-medium shadow-2xs"
                      >
                        <span className="mt-0.5 w-6 h-6 rounded-full bg-emerald-600 dark:bg-emerald-500 text-white text-xs font-bold font-mono-num flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Back Footer */}
                  <div className="pt-3 border-t border-emerald-200/70 dark:border-slate-700/70 flex items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    <span className="truncate">{categoryLabel}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Ön yüze dön</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-[370px] rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center p-8 text-center">
          <p className="text-lg font-bold text-slate-800 dark:text-slate-200">
            Bu kategoride henüz kart bulunmuyor
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Başka bir kategori seçebilir veya sağ üstten yeni kart ekleyebilirsiniz.
          </p>
        </div>
      )}

      {/* Bottom Smartboard Control Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 pt-1">
        <button
          type="button"
          onClick={onFlipCard}
          disabled={isCoverOpen || !currentCard}
          className="inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[54px] rounded-xl font-bold text-sm sm:text-base border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
        >
          <Eye className="w-5 h-5 shrink-0" />
          <span>{isFlipped ? 'Ön Yüze Dön' : 'Cevabı Gör'}</span>
        </button>

        <button
          type="button"
          onClick={onCorrectAnswer}
          disabled={isCoverOpen || !currentCard}
          className="inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[54px] rounded-xl font-bold text-sm sm:text-base bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white shadow-sm transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Bildi (+10 Puan)</span>
        </button>

        <button
          type="button"
          onClick={onPassAnswer}
          disabled={isCoverOpen || !currentCard}
          className="inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[54px] rounded-xl font-bold text-sm sm:text-base bg-amber-600 hover:bg-amber-700 active:scale-[0.98] text-white shadow-sm transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
        >
          <XCircle className="w-5 h-5 shrink-0" />
          <span>Bilemedi / Pas</span>
        </button>

        <button
          type="button"
          onClick={onDrawNewCard}
          disabled={cardsPool.length === 0}
          className="inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[54px] rounded-xl font-bold text-sm sm:text-base bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white shadow-sm transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
        >
          <Shuffle className="w-5 h-5 shrink-0" />
          <span>Yeni Kart Çek</span>
        </button>
      </div>

      {/* 0-160 Interactive Number Picker Modal */}
      {isCardPickerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="card-picker-modal-title"
        >
          <div className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2
                  id="card-picker-modal-title"
                  className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white"
                >
                  Sayfa / Soru Numarası Seç (0 – {cardsPool.length})
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  0. sayfa kapağına dönebilir veya istediğiniz soru numarasına doğrudan geçebilirsiniz.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCardPickerOpen(false);
                  setHoveredCard(null);
                }}
                className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Kapat"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Live Preview Strip */}
            <div className="px-6 py-3 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 min-h-[52px]">
              {hoveredCard ? (
                <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                  <span className="font-mono-num text-sky-600 dark:text-sky-400 mr-2">
                    #{cardsPool.findIndex((c) => c.id === hoveredCard.id) + 1}
                  </span>
                  {hoveredCard.term}
                </p>
              ) : isCoverOpen ? (
                <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                  <span className="font-mono-num text-sky-600 dark:text-sky-400 mr-2">
                    #0
                  </span>
                  Bilgi Kartları (Kapak Sayfası)
                </p>
              ) : previewCard ? (
                <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                  <span className="font-mono-num text-sky-600 dark:text-sky-400 mr-2">
                    #{cardsPool.findIndex((c) => c.id === previewCard.id) + 1}
                  </span>
                  {previewCard.term}
                </p>
              ) : (
                <span className="text-xs sm:text-sm text-slate-500">
                  Önizlemek için bir numaranın üzerine gelin
                </span>
              )}

              <div className="hidden sm:flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 shrink-0">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-sky-600 inline-block" />
                  <span>Aktif</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-emerald-100 dark:bg-emerald-900/60 border border-emerald-400 inline-block" />
                  <span>Görüldü</span>
                </span>
              </div>
            </div>

            {/* Number Grid 0-160 */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
              <button
                type="button"
                onClick={() => {
                  onOpenCover();
                  setIsCardPickerOpen(false);
                  setHoveredCard(null);
                }}
                onMouseEnter={() => setHoveredCard(null)}
                className={`w-full h-11 px-4 rounded-xl text-sm font-bold border transition-all cursor-pointer flex items-center justify-between ${
                  isCoverOpen
                    ? 'bg-sky-600 border-sky-600 text-white shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-sky-50 dark:hover:bg-slate-700 hover:border-sky-400'
                }`}
              >
                <span className="font-mono-num">0. Sayfa</span>
                <span>Bilgi Kartları (Kapak)</span>
              </button>

              <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2">
                {cardsPool.map((card, index) => {
                  const num = index + 1;
                  const isCurrent = !isCoverOpen && currentCard?.id === card.id;
                  const isSeen = seenCardIds.includes(card.id);
                  const isQ = card.cardType === 'question';
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        onSelectCardById(card.id);
                        setIsCardPickerOpen(false);
                        setHoveredCard(null);
                      }}
                      onMouseEnter={() => setHoveredCard(card)}
                      onFocus={() => setHoveredCard(card)}
                      title={`#${num} (${isQ ? 'Soru' : 'Kavram'}): ${card.term}`}
                      className={`h-11 rounded-xl font-mono-num text-sm font-bold border transition-all cursor-pointer flex items-center justify-center relative ${
                        isCurrent
                          ? 'bg-sky-600 border-sky-600 text-white shadow-sm scale-[1.03]'
                          : isSeen
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-sky-50 dark:hover:bg-slate-700 hover:border-sky-400'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
