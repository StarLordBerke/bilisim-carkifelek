import { Play, Trophy, X } from 'lucide-react';

interface WinnerModalProps {
  studentName: string | null;
  onStartRound: () => void;
  onDismiss: () => void;
}

export default function WinnerModal({
  studentName,
  onStartRound,
  onDismiss,
}: WinnerModalProps) {
  if (!studentName) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="winner-modal-title"
    >
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-10 shadow-2xl text-center">
        <button
          type="button"
          onClick={onDismiss}
          className="absolute top-4 right-4 w-11 h-11 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Kapat"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-5">
          <Trophy className="w-9 h-9" />
        </div>

        <p className="text-sm font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-2">
          Sıradaki Yarışmacı
        </p>

        <h2
          id="winner-modal-title"
          className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 break-words"
        >
          {studentName}
        </h2>

        <p className="text-base text-slate-600 dark:text-slate-300 mb-8">
          Bilgi kartı hazır. Süreyi başlatarak soruyu sorabilirsiniz.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStartRound}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[54px] rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-base transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Süreyi Başlat ve Sor</span>
          </button>

          <button
            type="button"
            onClick={onDismiss}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 min-h-[54px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold text-base transition-colors cursor-pointer whitespace-nowrap"
          >
            Sadece Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
