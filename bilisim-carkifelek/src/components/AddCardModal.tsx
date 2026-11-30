import { FormEvent, useState } from 'react';
import { PlusCircle, Trash2, X } from 'lucide-react';
import { CATEGORIES, CategoryId, Flashcard } from '../data/flashcards';

interface AddCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  customCards: Flashcard[];
  onAddCard: (card: Flashcard) => void;
  onDeleteCustomCard: (id: string) => void;
}

const CARD_CATEGORIES = CATEGORIES.filter(
  (c): c is { id: Exclude<CategoryId, 'all'>; label: string; shortLabel: string } =>
    c.id !== 'all'
);

export default function AddCardModal({
  isOpen,
  onClose,
  customCards,
  onAddCard,
  onDeleteCustomCard,
}: AddCardModalProps) {
  const [term, setTerm] = useState('');
  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>(
    'giris_tarihce_bellek'
  );
  const [cardType, setCardType] = useState<'concept' | 'question'>('concept');
  const [explanationText, setExplanationText] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTerm = term.trim();
    const lines = explanationText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (!cleanTerm) {
      setError(
        cardType === 'question'
          ? 'Lütfen soru metnini girin.'
          : 'Lütfen kavram adını girin.'
      );
      return;
    }
    if (lines.length === 0) {
      setError('Lütfen kartın arkasında görünecek en az bir cevap/açıklama satırı girin.');
      return;
    }

    const newCard: Flashcard = {
      id: `custom-${Date.now()}`,
      category,
      cardType,
      term: cleanTerm,
      hint: '',
      explanation: lines,
      isCustom: true,
    };

    onAddCard(newCard);
    setTerm('');
    setExplanationText('');
    setError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-card-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2
              id="add-card-modal-title"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              Yeni Bilgi Kartı / Soru Ekle
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Eklediğiniz kartlar otomatik olarak desteye ve tarayıcı hafızasına eklenir.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="px-4 py-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-sm font-semibold">
                {error}
              </div>
            )}

            <div>
              <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                Kart Türü
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setCardType('concept')}
                  className={`py-2.5 px-4 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    cardType === 'concept'
                      ? 'bg-sky-50 dark:bg-sky-950/50 border-sky-500 text-sky-700 dark:text-sky-300'
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Kavram Kartı
                </button>
                <button
                  type="button"
                  onClick={() => setCardType('question')}
                  className={`py-2.5 px-4 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    cardType === 'question'
                      ? 'bg-sky-50 dark:bg-sky-950/50 border-sky-500 text-sky-700 dark:text-sky-300'
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Klasik Soru Kartı
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="card-term-input"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  {cardType === 'question' ? 'Soru Metni (Ön Yüz)' : 'Kavram Adı (Ön Yüz)'}
                </label>
                <input
                  id="card-term-input"
                  type="text"
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  placeholder={
                    cardType === 'question'
                      ? 'Örn: 1 Byte kaç Bit’ten oluşur?'
                      : 'Örn: Bulut Depolama'
                  }
                  className="w-full px-4 py-3 min-h-[48px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                />
              </div>

              <div>
                <label
                  htmlFor="card-cat-select"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Kategori
                </label>
                <select
                  id="card-cat-select"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as Exclude<CategoryId, 'all'>)
                  }
                  className="w-full px-4 py-3 min-h-[48px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  {CARD_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="card-exp-textarea"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
              >
                Cevap / Açıklama (Arka Yüz — Her satır bir madde olur)
              </label>
              <textarea
                id="card-exp-textarea"
                rows={4}
                value={explanationText}
                onChange={(e) => setExplanationText(e.target.value)}
                placeholder={
                  'Bilgisayarda yer kaplamadan dosyaların internette saklanmasını sağlar.\nGoogle Drive, OneDrive ve Dropbox popüler örnekleridir.'
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <PlusCircle className="w-5 h-5" />
                <span>Kartı Desteye Ekle</span>
              </button>
            </div>
          </form>

          {/* Custom Cards List */}
          {customCards.length > 0 && (
            <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Öğretmen Tarafından Eklenen Kartlar ({customCards.length})
              </h3>
              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                {customCards.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {c.term}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {CATEGORIES.find((cat) => cat.id === c.category)?.shortLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteCustomCard(c.id)}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer shrink-0"
                      aria-label={`${c.term} kartını sil`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
