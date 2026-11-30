import { ChangeEvent, DragEvent, FormEvent, useRef, useState } from 'react';
import {
  Clock,
  FileText,
  FileUp,
  FolderOpen,
  Loader2,
  Plus,
  RotateCcw,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  DEFAULT_STUDENTS,
  Flashcard,
} from '../data/flashcards';
import { parseStudentsFromFile } from '../utils/studentFileParser';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  students: string[];
  eliminatedStudents: string[];
  onSetStudents: (next: string[]) => void;
  onResetEliminated: () => void;
  duration: number;
  onSetDuration: (sec: number) => void;
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  allCards: Flashcard[];
}

const DURATION_OPTIONS = [30, 45, 60, 90, 120];

export default function SettingsDrawer({
  isOpen,
  onClose,
  students,
  eliminatedStudents,
  onSetStudents,
  onResetEliminated,
  duration,
  onSetDuration,
  selectedCategory,
  onSelectCategory,
  allCards,
}: SettingsDrawerProps) {
  const [singleName, setSingleName] = useState('');
  const [bulkText, setBulkText] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isParsingFile, setIsParsingFile] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setFeedback(msg);
    setUploadError(null);
    window.setTimeout(() => setFeedback(null), 3200);
  };

  const processUploadedFile = async (file: File) => {
    setUploadError(null);
    setIsParsingFile(true);
    try {
      const parsedNames = await parseStudentsFromFile(file);
      if (parsedNames.length === 0) {
        setUploadError(
          'Dosyada okunabilir öğrenci ismi bulunamadı. Metin tabanlı .pdf veya .txt dosyası yükleyin.'
        );
        return;
      }
      onSetStudents(parsedNames);
      onResetEliminated();
      showToast(
        `"${file.name}" dosyasından ${parsedNames.length} öğrenci yüklendi ve çark güncellendi.`
      );
    } catch (err) {
      const msg =
        err instanceof Error && err.message === 'UNSUPPORTED_FORMAT'
          ? 'Yalnızca .pdf veya .txt uzantılı dosyalar desteklenmektedir.'
          : 'Dosya okunurken bir hata oluştu. Lütfen metin tabanlı geçerli bir .pdf veya .txt dosyası deneyin.';
      setUploadError(msg);
    } finally {
      setIsParsingFile(false);
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) {
      void processUploadedFile(file);
    }
  };

  const handleFileDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void processUploadedFile(file);
    }
  };

  const handleAddSingle = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = singleName.trim();
    if (!trimmed) return;
    if (students.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      showToast(`"${trimmed}" zaten listede bulunuyor.`);
      return;
    }
    onSetStudents([...students, trimmed]);
    setSingleName('');
    showToast(`"${trimmed}" listeye eklendi.`);
  };

  const parseBulkNames = (): string[] => {
    return bulkText
      .split(/\r?\n|,|;/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
  };

  const handleBulkReplace = () => {
    const names = Array.from(new Set(parseBulkNames()));
    if (names.length === 0) return;
    onSetStudents(names);
    onResetEliminated();
    setBulkText('');
    showToast(`${names.length} öğrenci ile sınıf listesi güncellendi.`);
  };

  const handleBulkAppend = () => {
    const incoming = parseBulkNames();
    if (incoming.length === 0) return;
    const existingLower = new Set(students.map((s) => s.toLowerCase()));
    const added: string[] = [];
    for (const n of incoming) {
      if (!existingLower.has(n.toLowerCase())) {
        existingLower.add(n.toLowerCase());
        added.push(n);
      }
    }
    if (added.length === 0) {
      showToast('Girilen tüm isimler zaten listede mevcut.');
      return;
    }
    onSetStudents([...students, ...added]);
    setBulkText('');
    showToast(`${added.length} yeni öğrenci eklendi.`);
  };

  const handleRemoveStudent = (name: string) => {
    onSetStudents(students.filter((s) => s !== name));
  };

  const handleLoadDefaults = () => {
    onSetStudents([...DEFAULT_STUDENTS]);
    onResetEliminated();
    showToast(`Varsayılan ${DEFAULT_STUDENTS.length} kişilik sınıf listesi yüklendi.`);
  };

  const getCategoryCount = (catId: CategoryId) => {
    if (catId === 'all') return allCards.length;
    return allCards.filter((c) => c.category === catId).length;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs">
      <div
        className="w-full max-w-xl bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-drawer-title"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div>
            <h2
              id="settings-drawer-title"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              Sınıf Listesi ve Oyun Ayarları
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Tüm değişiklikler tarayıcınıza otomatik kaydedilir.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Ayarları Kapat"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {feedback && (
            <div
              role="status"
              className="px-4 py-3 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-200 text-sm font-semibold"
            >
              {feedback}
            </div>
          )}

          {/* 1. Tur Süresi Ayarı */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Tur Başına Süre
              </h3>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {DURATION_OPTIONS.map((sec) => {
                const active = duration === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => onSetDuration(sec)}
                    title={sec === 120 ? '120 saniye (2 dakika)' : `${sec} saniye`}
                    className={`py-3 px-2.5 min-h-[48px] rounded-xl font-bold text-sm font-mono-num border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-sky-600 border-sky-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {sec === 120 ? '2 dk' : `${sec} sn`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Kategori Filtresi */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FolderOpen className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Konu / Ünite Filtresi
              </h3>
            </div>
            <div className="space-y-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                const count = getCategoryCount(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 min-h-[48px] rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-sky-50 dark:bg-sky-950/50 border-sky-500 text-sky-900 dark:text-sky-200 font-bold'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium'
                    }`}
                  >
                    <span className="text-sm">{cat.label}</span>
                    <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400 shrink-0">
                      {count} kart
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Öğrenci Listesi Yönetimi */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Öğrenci İsimleri ({students.length})
                </h3>
              </div>

              <button
                type="button"
                onClick={handleLoadDefaults}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Varsayılan Sınıf Listesi</span>
              </button>
            </div>

            {/* PDF / TXT Document Upload */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFile(true);
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={handleFileDrop}
              className={`rounded-2xl border-2 border-dashed p-4 transition-colors ${
                isDraggingFile
                  ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40'
                  : 'border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,application/pdf,text/plain"
                onChange={handleFileInputChange}
                className="hidden"
                id="student-file-upload"
              />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    {isParsingFile ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <FileText className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Dosyadan İsim Listesi Yükle (.pdf / .txt)
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Dosya seçtiğinizde isimler otomatik okunur ve çark anında güncellenir.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isParsingFile}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 w-full sm:w-auto"
                >
                  <FileUp className="w-4 h-4 shrink-0" />
                  <span>{isParsingFile ? 'Okunuyor...' : 'PDF / TXT Seç'}</span>
                </button>
              </div>

              {uploadError && (
                <p className="mt-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {uploadError}
                </p>
              )}
            </div>

            {/* Single Student Add */}
            <form onSubmit={handleAddSingle} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={singleName}
                onChange={(e) => setSingleName(e.target.value)}
                placeholder="Tek öğrenci adı yazın..."
                className="flex-1 px-4 py-3 min-h-[48px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 min-h-[48px] rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <UserPlus className="w-4 h-4" />
                <span>Ekle</span>
              </button>
            </form>

            {/* Current Students List */}
            {students.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 py-4 text-center border border-dashed border-slate-200 dark:border-slate-700 rounded-xl">
                Henüz öğrenci eklenmedi.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[240px] overflow-y-auto pr-1">
                {students.map((name) => {
                  const isEliminated = eliminatedStudents.includes(name);
                  return (
                    <div
                      key={name}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70"
                    >
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold truncate ${
                            isEliminated
                              ? 'line-through text-slate-400 dark:text-slate-500'
                              : 'text-slate-800 dark:text-slate-100'
                          }`}
                        >
                          {name}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveStudent(name)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer shrink-0"
                        aria-label={`${name} adlı öğrenciyi sil`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Bulk Paste Box */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
              <label
                htmlFor="bulk-student-textarea"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Toplu İsim Ekle / Yapıştır (Her satıra bir isim)
              </label>
              <textarea
                id="bulk-student-textarea"
                rows={4}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder={'Ali Yılmaz\nFatma Kaya\nKerem Demir...'}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleBulkAppend}
                  disabled={!bulkText.trim()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-700 disabled:opacity-40 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>Mevcut Listeye Ekle</span>
                </button>
                <button
                  type="button"
                  onClick={handleBulkReplace}
                  disabled={!bulkText.trim()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Listeyi Bununla Değiştir</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 shrink-0 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 min-h-[48px] rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm transition-colors cursor-pointer"
          >
            Tamam, Oyuna Dön
          </button>
        </div>
      </div>
    </div>
  );
}
