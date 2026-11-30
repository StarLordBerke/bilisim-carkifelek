import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles, UserMinus, Users } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface NameWheelProps {
  students: string[];
  totalStudentsCount: number;
  eliminateOnSelect: boolean;
  onToggleEliminate: (val: boolean) => void;
  onResetList: () => void;
  onOpenSettings: () => void;
  onStudentSelected: (name: string) => void;
  isSpinning: boolean;
  setIsSpinning: (spinning: boolean) => void;
}

const SLICE_PALETTE = [
  { bg: '#0284C7', text: '#FFFFFF' }, // Sky 600
  { bg: '#0D9488', text: '#FFFFFF' }, // Teal 600
  { bg: '#D97706', text: '#FFFFFF' }, // Amber 600
  { bg: '#2563EB', text: '#FFFFFF' }, // Blue 600
  { bg: '#059669', text: '#FFFFFF' }, // Emerald 600
  { bg: '#E11D48', text: '#FFFFFF' }, // Rose 600
  { bg: '#4F46E5', text: '#FFFFFF' }, // Indigo 600
  { bg: '#EA580C', text: '#FFFFFF' }, // Orange 600
  { bg: '#0891B2', text: '#FFFFFF' }, // Cyan 600
  { bg: '#7C3AED', text: '#FFFFFF' }, // Violet 600
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSector(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    'M',
    cx,
    cy,
    'L',
    start.x,
    start.y,
    'A',
    r,
    r,
    0,
    largeArc,
    0,
    end.x,
    end.y,
    'Z',
  ].join(' ');
}

export default function NameWheel({
  students,
  totalStudentsCount,
  eliminateOnSelect,
  onToggleEliminate,
  onResetList,
  onOpenSettings,
  onStudentSelected,
  isSpinning,
  setIsSpinning,
}: NameWheelProps) {
  const [rotation, setRotation] = useState(0);
  const [pointerKick, setPointerKick] = useState(0);
  const rotationRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);
  const lastSegmentRef = useRef<number>(-1);
  const kickTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
      if (kickTimeoutRef.current !== null) {
        window.clearTimeout(kickTimeoutRef.current);
      }
    };
  }, []);

  const sliceCount = students.length;
  const sliceAngle = sliceCount > 0 ? 360 / sliceCount : 360;

  const handleSpin = () => {
    if (isSpinning || sliceCount === 0) return;

    setIsSpinning(true);

    // Choose a random target slice uniformly, then compute exact rotation
    const chosenIndex = Math.floor(Math.random() * sliceCount);

    // If only 1 student, just do a celebratory spin
    const fullSpins = (5 + Math.floor(Math.random() * 3)) * 360;
    // Pointer is at 0 deg (12 o'clock). Slice i spans [i*sliceAngle, (i+1)*sliceAngle] in unrotated coordinates.
    // After clockwise rotation R, the angle at 12 o'clock corresponds to (360 - (R % 360)) % 360.
    // We want that point to land strictly inside slice chosenIndex (avoiding exact border edges).
    const margin = Math.min(sliceAngle * 0.18, 6);
    const targetSliceCenter =
      chosenIndex * sliceAngle +
      margin +
      Math.random() * Math.max(sliceAngle - margin * 2, 1);

    const desiredMod = (360 - (targetSliceCenter % 360) + 360) % 360;
    const currentMod = ((rotationRef.current % 360) + 360) % 360;
    let deltaMod = desiredMod - currentMod;
    if (deltaMod < 0) deltaMod += 360;

    const startRotation = rotationRef.current;
    const targetRotation = startRotation + fullSpins + deltaMod;
    const totalDelta = targetRotation - startRotation;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReducedMotion ? 300 : 4400;
    const startTime = performance.now();

    lastSegmentRef.current = Math.floor(
      (((360 - (startRotation % 360)) % 360 + 360) % 360) / sliceAngle
    );

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Quintic ease-out for realistic heavy wheel friction deceleration
      const eased = 1 - Math.pow(1 - t, 4.2);
      const currentRot = startRotation + totalDelta * eased;

      rotationRef.current = currentRot;
      setRotation(currentRot);

      const pointerAngle = ((360 - (currentRot % 360)) % 360 + 360) % 360;
      const currentSeg = Math.floor(pointerAngle / sliceAngle) % sliceCount;

      if (currentSeg !== lastSegmentRef.current && t < 0.995) {
        lastSegmentRef.current = currentSeg;
        const speedRatio = Math.max(0.75, 1.15 - t * 0.4);
        soundEngine.playTick(speedRatio);
        setPointerKick(-18);
        if (kickTimeoutRef.current !== null) {
          window.clearTimeout(kickTimeoutRef.current);
        }
        kickTimeoutRef.current = window.setTimeout(() => {
          setPointerKick(0);
        }, 65);
      }

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        setIsSpinning(false);
        setPointerKick(0);
        const finalPointerAngle =
          ((360 - (currentRot % 360)) % 360 + 360) % 360;
        const winnerIndex =
          Math.floor(finalPointerAngle / sliceAngle) % sliceCount;
        const winnerName = students[winnerIndex];
        soundEngine.playCelebration();
        onStudentSelected(winnerName);
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  };

  // Dynamic font size based on slice count and name length
  const getLabelFontSize = (nameLength: number) => {
    if (sliceCount <= 6) return nameLength > 15 ? 14 : 17;
    if (sliceCount <= 10) return nameLength > 15 ? 12 : 14;
    if (sliceCount <= 16) return nameLength > 16 ? 10 : 12;
    if (sliceCount <= 20) {
      if (nameLength > 17) return 8.3;
      if (nameLength > 14) return 9.2;
      return 10.2;
    }
    return 8;
  };

  const truncateName = (name: string) => {
    const maxLen = sliceCount > 22 ? 12 : 20;
    return name.length > maxLen ? `${name.slice(0, maxLen - 1)}…` : name;
  };

  const eliminatedCount = totalStudentsCount - students.length;

  return (
    <section
      aria-label="Öğrenci Seçim Çarkı"
      className="flex flex-col items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm h-full"
    >
      {/* Top Section Header */}
      <div className="w-full flex items-center justify-between gap-4 mb-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Öğrenci Çarkı
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-mono-num">
            Aktif: {students.length} <span aria-hidden="true">·</span> Toplam:{' '}
            {totalStudentsCount}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          disabled={isSpinning}
          className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Users className="w-4 h-4" />
          <span>Listeyi Düzenle</span>
        </button>
      </div>

      {/* Wheel Visual Stage */}
      <div className="relative flex items-center justify-center w-full max-w-[440px] aspect-square my-2 select-none">
        {sliceCount === 0 ? (
          <div className="flex flex-col items-center justify-center text-center p-8 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-700 w-[85%] h-[85%] bg-slate-50 dark:bg-slate-800/50">
            <Users className="w-12 h-12 text-slate-400 dark:text-slate-500 mb-3" />
            <p className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">
              Tüm Öğrenciler Seçildi
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5 max-w-[240px]">
              Tur tamamlandı. Çarkı tekrar doldurmak için listeyi sıfırlayın.
            </p>
            <button
              type="button"
              onClick={onResetList}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Listeyi Sıfırla</span>
            </button>
          </div>
        ) : (
          <>
            {/* Top Stationary Pointer / Flapper */}
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
              style={{
                transformOrigin: '50% 6px',
                transform: `rotate(${pointerKick}deg)`,
                transition: 'transform 55ms ease-out',
              }}
            >
              <svg
                width="42"
                height="48"
                viewBox="0 0 42 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-md"
              >
                <path
                  d="M21 46L5 14C3.2 10.4 5.8 6 9.8 6H32.2C36.2 6 38.8 10.4 37 14L21 46Z"
                  fill="#DC2626"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
                <circle cx="21" cy="14" r="4.5" fill="#FFFFFF" />
              </svg>
            </div>

            {/* Rotating Wheel SVG */}
            <svg
              viewBox="0 0 400 400"
              className="w-full h-full drop-shadow-lg"
              role="img"
              aria-label="Öğrenci isimleri çarkı"
            >
              {/* Outer Frame Ring */}
              <circle
                cx="200"
                cy="200"
                r="194"
                className="fill-slate-800 dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700"
                strokeWidth="4"
              />

              <g transform={`rotate(${rotation} 200 200)`}>
                {sliceCount === 1 ? (
                  <>
                    <circle
                      cx="200"
                      cy="200"
                      r="182"
                      fill={SLICE_PALETTE[0].bg}
                    />
                    <text
                      x="200"
                      y="108"
                      fill="#FFFFFF"
                      fontSize="22"
                      fontWeight="700"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {truncateName(students[0])}
                    </text>
                  </>
                ) : (
                  students.map((name, index) => {
                    const startAngle = index * sliceAngle;
                    const endAngle = (index + 1) * sliceAngle;
                    const midAngle = startAngle + sliceAngle / 2;
                    // Avoid adjacent identical colors even when total wraps
                    let colorIdx = index % SLICE_PALETTE.length;
                    if (
                      index === sliceCount - 1 &&
                      colorIdx === 0 &&
                      sliceCount > 1
                    ) {
                      colorIdx = 2;
                    }
                    const palette = SLICE_PALETTE[colorIdx];
                    const pathData = describeSector(
                      200,
                      200,
                      182,
                      startAngle,
                      endAngle
                    );

                    const pegPos = polarToCartesian(200, 200, 178, startAngle);

                    return (
                      <g key={`${name}-${index}`}>
                        <path
                          d={pathData}
                          fill={palette.bg}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <g transform={`rotate(${midAngle} 200 200)`}>
                          <text
                            x="200"
                            y="86"
                            fill={palette.text}
                            fontSize={getLabelFontSize(name.length)}
                            fontWeight="700"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            transform="rotate(-90 200 86)"
                            style={{
                              fontFamily: 'var(--font-display)',
                              letterSpacing: '0.01em',
                            }}
                          >
                            {truncateName(name)}
                          </text>
                        </g>
                        {/* Brass/white rim peg */}
                        <circle
                          cx={pegPos.x}
                          cy={pegPos.y}
                          r="3.5"
                          fill="#F8FAFC"
                          stroke="#0F172A"
                          strokeWidth="1.2"
                        />
                      </g>
                    );
                  })
                )}
              </g>

              {/* Center Decorative Ring */}
              <circle
                cx="200"
                cy="200"
                r="46"
                className="fill-white dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700"
                strokeWidth="4"
              />
            </svg>

            {/* Center Spin Hub Button */}
            <button
              type="button"
              onClick={handleSpin}
              disabled={isSpinning || sliceCount === 0}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[82px] h-[82px] sm:w-[104px] sm:h-[104px] rounded-full bg-slate-900 dark:bg-sky-500 hover:bg-slate-800 dark:hover:bg-sky-400 active:scale-95 text-white dark:text-slate-950 font-display font-extrabold text-[11px] sm:text-sm tracking-wide shadow-xl border-4 border-white dark:border-slate-900 flex flex-col items-center justify-center gap-0.5 sm:gap-1 transition-all duration-150 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500"
              aria-label="Çarkı Çevir"
            >
              <Sparkles
                className={`w-4 h-4 sm:w-5 sm:h-5 ${isSpinning ? 'animate-spin' : ''}`}
              />
              <span className="leading-tight text-center px-1">
                {isSpinning ? 'DÖNÜYOR' : 'ÇARKI ÇEVİR'}
              </span>
            </button>
          </>
        )}
      </div>

      {/* Bottom Wheel Controls (Touch-friendly for Mobile, Tablet & Smartboard) */}
      <div className="w-full pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
        <label className="inline-flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80 cursor-pointer select-none min-h-[48px]">
          <input
            type="checkbox"
            checked={eliminateOnSelect}
            onChange={(e) => onToggleEliminate(e.target.checked)}
            className="w-5 h-5 rounded accent-sky-600 cursor-pointer shrink-0"
          />
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
            <UserMinus className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
            <span>Çıkan Öğrenciyi Listeden Çıkar</span>
          </span>
        </label>

        <button
          type="button"
          onClick={onResetList}
          disabled={isSpinning || eliminatedCount === 0}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[48px] rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          <span>
            Listeyi Sıfırla{eliminatedCount > 0 ? ` (${eliminatedCount})` : ''}
          </span>
        </button>
      </div>
    </section>
  );
}
