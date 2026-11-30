import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Moon,
  Music,
  PlusCircle,
  SlidersHorizontal,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import AddCardModal from './components/AddCardModal';
import ConfettiBurst from './components/ConfettiBurst';
import FlashcardStage from './components/FlashcardStage';
import LeaderboardPanel from './components/LeaderboardPanel';
import NameWheel from './components/NameWheel';
import SettingsDrawer from './components/SettingsDrawer';
import WinnerModal from './components/WinnerModal';
import {
  CardTypeFilter,
  CategoryId,
  DEFAULT_FLASHCARDS,
  DEFAULT_STUDENTS,
  Flashcard,
} from './data/flashcards';
import { soundEngine } from './utils/sound';

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export default function App() {
  // Theme & Audio State
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    readStorage<'light' | 'dark'>('bc_theme', 'light')
  );
  const [isMuted, setIsMuted] = useState<boolean>(() =>
    readStorage<boolean>('bc_muted', false)
  );
  const [musicEnabled, setMusicEnabled] = useState<boolean>(() =>
    readStorage<boolean>('bc_music_enabled', true)
  );

  // Roster & Game Settings State
  const [students, setStudents] = useState<string[]>(() =>
    readStorage<string[]>('bc_students_v2', DEFAULT_STUDENTS)
  );
  const [eliminatedStudents, setEliminatedStudents] = useState<string[]>(() =>
    readStorage<string[]>('bc_eliminated_v2', [])
  );
  const [eliminateOnSelect, setEliminateOnSelect] = useState<boolean>(() =>
    readStorage<boolean>('bc_eliminate_on_select', true)
  );
  const [scores, setScores] = useState<Record<string, number>>(() =>
    readStorage<Record<string, number>>('bc_scores_v2', {})
  );
  const [duration, setDuration] = useState<number>(() =>
    readStorage<number>('bc_duration_v2', 120)
  );
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>(() =>
    readStorage<CategoryId>('bc_category', 'all')
  );
  const [cardTypeFilter, setCardTypeFilter] = useState<CardTypeFilter>(() =>
    readStorage<CardTypeFilter>('bc_card_type', 'all')
  );
  const [customCards, setCustomCards] = useState<Flashcard[]>(() =>
    readStorage<Flashcard[]>('bc_custom_cards', [])
  );

  // Active Turn State
  const [activeStudent, setActiveStudent] = useState<string | null>(null);
  const [winnerModalName, setWinnerModalName] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  // Flashcard Deck State (starts on Page 0 cover)
  const [isCoverOpen, setIsCoverOpen] = useState<boolean>(true);
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentCardId, setCurrentCardId] = useState<string | null>(null);
  const [seenCardIds, setSeenCardIds] = useState<string[]>([]);
  const [roundFeedback, setRoundFeedback] = useState<{
    type: 'correct' | 'pass';
    message: string;
  } | null>(null);

  // Timer State
  const [timeLeft, setTimeLeft] = useState<number>(duration);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const lastAlertedSecondRef = useRef<number | null>(null);

  // Modals / Drawers
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);

  // Sync theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    writeStorage('bc_theme', theme);
  }, [theme]);

  // Sync audio mute & background music
  useEffect(() => {
    soundEngine.setMuted(isMuted);
    writeStorage('bc_muted', isMuted);
  }, [isMuted]);

  useEffect(() => {
    soundEngine.setMusicEnabled(musicEnabled);
    writeStorage('bc_music_enabled', musicEnabled);
  }, [musicEnabled]);

  useEffect(() => {
    const unlock = () => {
      soundEngine.unlockAndSyncMusic();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Persist core data
  useEffect(() => writeStorage('bc_students_v2', students), [students]);
  useEffect(
    () => writeStorage('bc_eliminated_v2', eliminatedStudents),
    [eliminatedStudents]
  );
  useEffect(
    () => writeStorage('bc_eliminate_on_select', eliminateOnSelect),
    [eliminateOnSelect]
  );
  useEffect(() => writeStorage('bc_scores_v2', scores), [scores]);
  useEffect(() => writeStorage('bc_duration_v2', duration), [duration]);
  useEffect(() => writeStorage('bc_category', selectedCategory), [selectedCategory]);
  useEffect(() => writeStorage('bc_card_type', cardTypeFilter), [cardTypeFilter]);
  useEffect(() => writeStorage('bc_custom_cards', customCards), [customCards]);

  // Combine built-in and custom cards
  const allCards = useMemo(
    () => [...DEFAULT_FLASHCARDS, ...customCards],
    [customCards]
  );

  const hasConceptCards = useMemo(
    () => allCards.some((c) => (c.cardType ?? 'concept') === 'concept'),
    [allCards]
  );

  useEffect(() => {
    if (!hasConceptCards && cardTypeFilter === 'concept') {
      setCardTypeFilter('all');
    }
  }, [hasConceptCards, cardTypeFilter]);

  const filterCardsPool = useCallback(
    (cat: CategoryId, typeFilter: CardTypeFilter) => {
      return allCards.filter((c) => {
        const matchesCat = cat === 'all' || c.category === cat;
        const resolvedType = c.cardType ?? 'concept';
        const matchesType = typeFilter === 'all' || resolvedType === typeFilter;
        return matchesCat && matchesType;
      });
    },
    [allCards]
  );

  const filteredCards = useMemo(
    () => filterCardsPool(selectedCategory, cardTypeFilter),
    [filterCardsPool, selectedCategory, cardTypeFilter]
  );

  // Draw a random card without repeating until full cycle
  const drawRandomCard = useCallback(
    (cardsPool: Flashcard[], excludeId: string | null, seenList: string[]) => {
      if (cardsPool.length === 0) {
        setCurrentCardId(null);
        return;
      }

      let candidates = cardsPool.filter(
        (c) => c.id !== excludeId && !seenList.includes(c.id)
      );

      let nextSeen = seenList;
      if (candidates.length === 0) {
        // Cycle complete — reset seen list except current card
        candidates = cardsPool.filter((c) => c.id !== excludeId);
        if (candidates.length === 0) candidates = cardsPool;
        nextSeen = [];
      }

      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      setCurrentCardId(chosen.id);
      setSeenCardIds([...nextSeen, chosen.id]);
      setIsFlipped(false);
    },
    []
  );

  // Initialize or re-sync currentCard when filteredCards changes (only when cover is closed)
  useEffect(() => {
    if (isCoverOpen) return;
    const existsInFilter = filteredCards.some((c) => c.id === currentCardId);
    if (!existsInFilter) {
      drawRandomCard(filteredCards, null, []);
    }
  }, [filteredCards, currentCardId, drawRandomCard, isCoverOpen]);

  const currentCard = useMemo(
    () => (isCoverOpen ? null : filteredCards.find((c) => c.id === currentCardId) ?? null),
    [filteredCards, currentCardId, isCoverOpen]
  );

  const cardPosition = useMemo(() => {
    if (isCoverOpen) return { current: 0, total: filteredCards.length };
    if (!currentCard) return { current: 0, total: filteredCards.length };
    const idx = filteredCards.findIndex((c) => c.id === currentCard.id);
    return {
      current: idx >= 0 ? idx + 1 : 1,
      total: filteredCards.length,
    };
  }, [filteredCards, currentCard, isCoverOpen]);

  // Countdown Timer Effect
  useEffect(() => {
    if (!isTimerRunning) return;

    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setIsTimerRunning(false);
          if (lastAlertedSecondRef.current !== 0) {
            lastAlertedSecondRef.current = 0;
            soundEngine.playGong();
          }
          return 0;
        }

        const next = prev - 1;
        if (next <= 5 && next >= 1 && lastAlertedSecondRef.current !== next) {
          lastAlertedSecondRef.current = next;
          soundEngine.playTimerTick(next % 2 === 1);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isTimerRunning]);

  // Active students left on the wheel
  const wheelStudents = useMemo(
    () => students.filter((s) => !eliminatedStudents.includes(s)),
    [students, eliminatedStudents]
  );

  // Handlers
  const handleSetDuration = (sec: number) => {
    setDuration(sec);
    setIsTimerRunning(false);
    setTimeLeft(sec);
    lastAlertedSecondRef.current = null;
  };

  const handleSelectCategory = (cat: CategoryId) => {
    setSelectedCategory(cat);
    setRoundFeedback(null);
    if (isCoverOpen) {
      setCurrentCardId(null);
      return;
    }
    const pool = filterCardsPool(cat, cardTypeFilter);
    drawRandomCard(pool, currentCardId, []);
  };

  const handleSelectCardTypeFilter = (typeFilter: CardTypeFilter) => {
    setCardTypeFilter(typeFilter);
    setRoundFeedback(null);
    if (isCoverOpen) {
      setCurrentCardId(null);
      return;
    }
    const pool = filterCardsPool(selectedCategory, typeFilter);
    drawRandomCard(pool, currentCardId, []);
  };

  const handleToggleMusic = () => {
    setMusicEnabled((prev) => {
      const next = !prev;
      if (next) {
        soundEngine.setMusicEnabled(true);
        soundEngine.unlockAndSyncMusic();
      }
      return next;
    });
  };

  const handleStudentSelected = (name: string) => {
    setActiveStudent(name);
    setWinnerModalName(name);
    setConfettiKey((k) => k + 1);
    setRoundFeedback(null);
    setIsTimerRunning(false);
    setTimeLeft(duration);
    lastAlertedSecondRef.current = null;

    if (!isCoverOpen && isFlipped) {
      drawRandomCard(filteredCards, currentCardId, seenCardIds);
    }

    if (eliminateOnSelect) {
      setEliminatedStudents((prev) =>
        prev.includes(name) ? prev : [...prev, name]
      );
    }
  };

  const handleStartRoundFromModal = () => {
    setWinnerModalName(null);
    setTimeLeft(duration);
    lastAlertedSecondRef.current = null;
    if (isCoverOpen && filteredCards.length > 0) {
      setIsCoverOpen(false);
      drawRandomCard(filteredCards, null, seenCardIds);
    }
    setIsTimerRunning(true);
  };

  const handleResetWheelList = () => {
    setEliminatedStudents([]);
  };

  const handleOpenCover = () => {
    setRoundFeedback(null);
    soundEngine.playFlip();
    setIsCoverOpen(true);
    setIsFlipped(false);
  };

  const handleStartFromCover = () => {
    if (filteredCards.length === 0) return;
    const firstCard = filteredCards[0];
    setRoundFeedback(null);
    soundEngine.playFlip();
    setIsCoverOpen(false);
    setCurrentCardId(firstCard.id);
    setSeenCardIds((prev) =>
      prev.includes(firstCard.id) ? prev : [...prev, firstCard.id]
    );
    setIsFlipped(false);
  };

  const handleFlipCard = () => {
    if (isCoverOpen || !currentCard) return;
    soundEngine.playFlip();
    setIsFlipped((prev) => !prev);
  };

  const handleDrawNewCard = () => {
    setRoundFeedback(null);
    soundEngine.playFlip();
    setIsCoverOpen(false);
    drawRandomCard(
      filteredCards,
      isCoverOpen ? null : currentCardId,
      seenCardIds
    );
  };

  const handleSelectCardById = (id: string) => {
    setRoundFeedback(null);
    soundEngine.playFlip();
    setIsCoverOpen(false);
    setCurrentCardId(id);
    setSeenCardIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setIsFlipped(false);
    setIsTimerRunning(false);
    setTimeLeft(duration);
    lastAlertedSecondRef.current = null;
  };

  const handlePrevCard = () => {
    if (filteredCards.length === 0 || isCoverOpen) return;
    const idx = filteredCards.findIndex((c) => c.id === currentCardId);
    if (idx <= 0) {
      handleOpenCover();
      return;
    }
    handleSelectCardById(filteredCards[idx - 1].id);
  };

  const handleNextCard = () => {
    if (filteredCards.length === 0) return;
    if (isCoverOpen) {
      handleStartFromCover();
      return;
    }
    const idx = filteredCards.findIndex((c) => c.id === currentCardId);
    const nextIdx = idx < 0 || idx >= filteredCards.length - 1 ? 0 : idx + 1;
    handleSelectCardById(filteredCards[nextIdx].id);
  };

  const handleCorrectAnswer = () => {
    setIsTimerRunning(false);
    soundEngine.playSuccess();
    setConfettiKey((k) => k + 1);

    if (activeStudent) {
      setScores((prev) => ({
        ...prev,
        [activeStudent]: (prev[activeStudent] ?? 0) + 10,
      }));
      setRoundFeedback({
        type: 'correct',
        message: `Tebrikler ${activeStudent}! +10 puan eklendi ve yeni karta geçildi.`,
      });
    } else {
      setRoundFeedback({
        type: 'correct',
        message: 'Doğru cevap! Yeni karta geçildi.',
      });
    }

    setTimeLeft(duration);
    lastAlertedSecondRef.current = null;
    drawRandomCard(filteredCards, currentCardId, seenCardIds);
  };

  const handlePassAnswer = () => {
    setIsTimerRunning(false);
    soundEngine.playPass();
    setIsFlipped(true);
    setRoundFeedback({
      type: 'pass',
      message: activeStudent
        ? `${activeStudent} pas geçti — Cevap kartın arka yüzünde açıldı.`
        : 'Pas geçildi — Cevap kartın arka yüzünde açıldı.',
    });
  };

  const handleAdjustScore = (name: string, delta: number) => {
    setScores((prev) => ({
      ...prev,
      [name]: Math.max(0, (prev[name] ?? 0) + delta),
    }));
  };

  const handleResetScores = () => {
    setScores({});
  };

  const handleAddCustomCard = (card: Flashcard) => {
    setCustomCards((prev) => [card, ...prev]);
    const matchesCat =
      selectedCategory === 'all' || selectedCategory === card.category;
    const matchesType =
      cardTypeFilter === 'all' ||
      (card.cardType ?? 'concept') === cardTypeFilter;
    if (matchesCat && matchesType) {
      setIsCoverOpen(false);
      setCurrentCardId(card.id);
      setIsFlipped(false);
    }
  };

  const handleDeleteCustomCard = (id: string) => {
    setCustomCards((prev) => prev.filter((c) => c.id !== id));
  };

  const handleUpdateStudents = (nextStudents: string[]) => {
    setStudents(nextStudents);
    setEliminatedStudents((prev) =>
      prev.filter((name) => nextStudents.includes(name))
    );
    if (activeStudent && !nextStudents.includes(activeStudent)) {
      setActiveStudent(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors overflow-x-hidden">
      <ConfettiBurst triggerKey={confettiKey} />

      {/* Top Navigation / Smartboard Header */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-6">
          {/* Brand Wordmark */}
          <span className="font-display text-base sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
            Bilişim Çarkıfelek
          </span>

          {/* Navigation / Teacher Controls */}
          <nav
            aria-label="Öğretmen Araçları"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300"
          >
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
            >
              Sınıf Listesi ve Ayarlar
            </button>
            <button
              type="button"
              onClick={() => setIsAddCardOpen(true)}
              className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
            >
              Yeni Bilgi Kartı Ekle
            </button>
          </nav>

          {/* Right Utility Controls: Mobile Menu Triggers + Music + Mute + Theme Switch */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsAddCardOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              aria-label="Yeni Bilgi Kartı Ekle"
              title="Yeni Bilgi Kartı Ekle"
            >
              <PlusCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              aria-label="Sınıf Listesi ve Ayarlar"
              title="Sınıf Listesi ve Ayarlar"
            >
              <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={handleToggleMusic}
              className={`inline-flex items-center justify-center gap-2 w-9 h-9 sm:w-auto sm:px-3.5 sm:h-11 rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                musicEnabled && !isMuted
                  ? 'border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
              aria-label={musicEnabled ? 'Müziği Kapat' : 'Müziği Aç'}
              title={
                musicEnabled
                  ? 'Dinlendirici Arka Plan Müziğini Kapat'
                  : 'Dinlendirici Arka Plan Müziğini Aç'
              }
            >
              <Music
                className={`w-4 h-4 sm:w-5 sm:h-5 ${
                  musicEnabled && !isMuted
                    ? 'text-sky-600 dark:text-sky-400'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              />
              <span className="hidden sm:inline">
                {musicEnabled ? 'Müzik Açık' : 'Müzik Kapalı'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 w-9 h-9 sm:w-auto sm:px-3.5 sm:h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label={isMuted ? 'Sesi Aç' : 'Sessize Al'}
              title={isMuted ? 'Sesi Aç' : 'Sessize Al'}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500" />
              ) : (
                <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-sky-600 dark:text-sky-400" />
              )}
              <span className="hidden sm:inline">
                {isMuted ? 'Sessiz' : 'Ses Açık'}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
              }
              className="inline-flex items-center justify-center gap-2 w-9 h-9 sm:w-auto sm:px-3.5 sm:h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label={
                theme === 'light' ? 'Koyu Moda Geç' : 'Açık Moda Geç'
              }
              title={theme === 'light' ? 'Koyu Moda Geç' : 'Açık Moda Geç'}
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
                  <span className="hidden sm:inline">Koyu Mod</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
                  <span className="hidden sm:inline">Açık Mod</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Two-Column Smartboard Workspace */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left Column: Interactive Wheel */}
          <div className="lg:col-span-5 flex flex-col">
            <NameWheel
              students={wheelStudents}
              totalStudentsCount={students.length}
              eliminateOnSelect={eliminateOnSelect}
              onToggleEliminate={setEliminateOnSelect}
              onResetList={handleResetWheelList}
              onOpenSettings={() => setIsSettingsOpen(true)}
              onStudentSelected={handleStudentSelected}
              isSpinning={isSpinning}
              setIsSpinning={setIsSpinning}
            />
          </div>

          {/* Right Column: Flashcard + Timer + Leaderboard */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <FlashcardStage
              activeStudent={activeStudent}
              isCoverOpen={isCoverOpen}
              currentCard={currentCard}
              cardsPool={filteredCards}
              seenCardIds={seenCardIds}
              cardPosition={cardPosition}
              isFlipped={isFlipped}
              onStartFromCover={handleStartFromCover}
              onOpenCover={handleOpenCover}
              onFlipCard={handleFlipCard}
              onDrawNewCard={handleDrawNewCard}
              onSelectCardById={handleSelectCardById}
              onPrevCard={handlePrevCard}
              onNextCard={handleNextCard}
              onCorrectAnswer={handleCorrectAnswer}
              onPassAnswer={handlePassAnswer}
              duration={duration}
              timeLeft={timeLeft}
              isTimerRunning={isTimerRunning}
              onStartTimer={() => {
                if (timeLeft > 0) {
                  if (isCoverOpen && filteredCards.length > 0) {
                    setIsCoverOpen(false);
                    drawRandomCard(filteredCards, null, seenCardIds);
                  }
                  setIsTimerRunning(true);
                }
              }}
              onPauseTimer={() => setIsTimerRunning(false)}
              onResetTimer={() => {
                setIsTimerRunning(false);
                setTimeLeft(duration);
                lastAlertedSecondRef.current = null;
              }}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              cardTypeFilter={cardTypeFilter}
              onSelectCardTypeFilter={handleSelectCardTypeFilter}
              hasConceptCards={hasConceptCards}
              roundFeedback={roundFeedback}
            />

            <LeaderboardPanel
              students={students}
              scores={scores}
              activeStudent={activeStudent}
              onAdjustScore={handleAdjustScore}
              onResetScores={handleResetScores}
            />
          </div>
        </div>
      </main>

      {/* Celebration Modal when Wheel Stops */}
      <WinnerModal
        studentName={winnerModalName}
        onStartRound={handleStartRoundFromModal}
        onDismiss={() => setWinnerModalName(null)}
      />

      {/* Settings & Student List Drawer */}
      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        students={students}
        eliminatedStudents={eliminatedStudents}
        onSetStudents={handleUpdateStudents}
        onResetEliminated={handleResetWheelList}
        duration={duration}
        onSetDuration={handleSetDuration}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        allCards={allCards}
      />

      {/* Add Custom Flashcard Modal */}
      <AddCardModal
        isOpen={isAddCardOpen}
        onClose={() => setIsAddCardOpen(false)}
        customCards={customCards}
        onAddCard={handleAddCustomCard}
        onDeleteCustomCard={handleDeleteCustomCard}
      />
    </div>
  );
}
