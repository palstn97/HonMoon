// src/components/card/JourneyEditable.tsx
import { useEffect, useRef, useState } from 'react';

export interface JourneyEditableProps {
  open: boolean;
  onClose: () => void;
  // 여정 객체의 핵심 필드들만 (체크리스트 X)
  initial: {
    title: string;
    subtitle?: string;
    badge?: string; // YYYY-MM-DD
    status?: 'upcoming' | 'in-progress' | 'completed' | 'cancelled';
    progress?: number; // 0~100
  };
  onSave: (data: {
    title: string;
    subtitle?: string;
    badge?: string;
    status?: 'upcoming' | 'in-progress' | 'completed' | 'cancelled';
    progress?: number;
  }) => void;
}

export default function JourneyEditable({
  open,
  onClose,
  initial,
  onSave,
}: JourneyEditableProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  // 애니메이션 상태
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(false);

  // 폼 상태
  const [title, setTitle] = useState(initial.title ?? '');
  const [subtitle, setSubtitle] = useState(initial.subtitle ?? '');
  const [badge, setBadge] = useState(initial.badge ?? '');
  const [status, setStatus] = useState<
    NonNullable<JourneyEditableProps['initial']['status']>
  >(initial.status ?? 'upcoming');
  const [progress, setProgress] = useState(initial.progress ?? 0);

  // initial 변경 시 동기화
  useEffect(() => {
    setTitle(initial.title ?? '');
    setSubtitle(initial.subtitle ?? '');
    setBadge(initial.badge ?? '');
    setStatus((initial.status as any) ?? 'upcoming');
    setProgress(initial.progress ?? 0);
  }, [initial]);

  // 등장/퇴장 애니메이션
  useEffect(() => {
    if (open) {
      setMounted(true);
      requestAnimationFrame(() => {
        void panelRef.current?.offsetHeight;
        requestAnimationFrame(() => setShow(true));
      });
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    } else {
      setShow(false);
      const t = setTimeout(() => setMounted(false), 220);
      return () => clearTimeout(t);
    }
  }, [open]);

  // ESC 닫기 + 오픈 시 포커스
  useEffect(() => {
    if (!mounted) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const id = setTimeout(() => firstInputRef.current?.focus(), 120);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(id);
    };
  }, [mounted, onClose]);

  if (!mounted) return null;

  const handleSave = () =>
    onSave({
      title,
      subtitle,
      badge,
      status,
      progress,
    });

  return (
    <div
      className={[
        'fixed inset-0 z-[1000] grid place-items-center',
        'transition-opacity duration-200',
        show ? 'opacity-100' : 'opacity-0',
      ].join(' ')}
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Backdrop */}
      <div
        className={[
          'absolute inset-0',
          'bg-black/30 backdrop-blur-[2px]',
          'transition-opacity duration-200',
          show ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={[
          'relative w-[92vw] max-w-lg rounded-2xl bg-white shadow-2xl',
          'transition-all duration-200 will-change-transform will-change-opacity',
          show
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-95 translate-y-1.5',
        ].join(' ')}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className="px-5 py-4 border-b border-slate-200/70">
          <h3 className="text-base font-semibold text-slate-900">여정 수정</h3>
        </div>

        {/* 바디 */}
        <div className="px-5 py-4 space-y-4">
          {/* 제목 */}
          <label className="block">
            <span className="block text-sm font-medium text-slate-700 mb-1">
              제목
            </span>
            <input
              ref={firstInputRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예) 본식 일정"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </label>

          {/* 설명 */}

          {/* 날짜 */}
          <label className="block">
            <span className="block text-sm font-medium text-slate-700 mb-1">
              날짜
            </span>
            <input
              type="date"
              value={badge ?? ''}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </label>

          {/* 상태 */}
          <label className="block">
            <span className="block text-sm font-medium text-slate-700 mb-1">
              상태
            </span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as typeof status)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="upcoming">예정</option>
              <option value="in-progress">진행중</option>
              <option value="completed">완료</option>
              <option value="cancelled">취소</option>
            </select>
          </label>

          {/* 진행률 */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="block text-sm font-medium text-slate-700">
                진행률
              </span>
              <span className="text-xs text-slate-500">{progress}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>
        </div>

        {/* 푸터 */}
        <div className="px-5 py-4 border-t border-slate-200/70 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-10 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50"
          >
            취소
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 h-10 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
}
