// src/components/card/JourneySimple.tsx
import clsx from 'clsx';
import { X, Pencil, Trash2, Check, Plus } from 'lucide-react';
import { useState, useEffect } from 'react';

interface JourneySimpleProps {
  title?: string;
  subtitle?: string;
  badge?: string | Date;
  items?: Array<{ label: string; completed: boolean }>;
  theme?: 'yellow' | 'orange' | 'green' | 'blue';
  index?: number;
  status?: 'completed' | 'in-progress' | 'upcoming' | 'cancelled';
  progress?: number;
  onDelete?: () => void;
  onEdit?: () => void;
  actionLayout?: 'row' | 'stack';

  // 선택: 부모에 변경을 알려주고 싶을 때만 넘겨도 됨
  onUpdateDescription?: (next: string) => void;
  onChangeItem?: (
    itemIndex: number,
    next: { label: string; completed: boolean },
  ) => void;
  onDeleteItem?: (itemIndex: number) => void;
  onAddItem?: (label: string) => void;
}

/* 날짜 포맷/디데이 */
function formatKoreanDate(dateInput: string | Date): string {
  if (!dateInput) return '날짜 미정';
  const date: Date =
    typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (isNaN(date.getTime())) {
    return typeof dateInput === 'string' ? dateInput : '날짜 미정';
  }
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours < 12 ? '오전' : '오후';
  const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  return `${year}년 ${month}월 ${day}일 ${period} ${displayHours}시 ${minutes
    .toString()
    .padStart(2, '0')}분`;
}
function calculateDDay(dateInput: string | Date): string | null {
  if (!dateInput) return null;
  const targetDate: Date =
    typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (isNaN(targetDate.getTime())) return null;
  const today = new Date();
  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const targetStart = new Date(
    targetDate.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate(),
  );
  const diff = Math.ceil(
    (targetStart.getTime() - todayStart.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (diff === 0) return 'D-Day';
  if (diff > 0) return `D-${diff}`;
  return `D+${Math.abs(diff)}`;
}

export default function JourneySimple(
  {
    title = '제목 없음',
    subtitle = '설명 없음',
    badge = '날짜 미정',
    items = [],
    theme = 'yellow',
    index = 0,
    status = 'upcoming',
    progress,
    onDelete,
    onEdit,
    actionLayout = 'stack',
    onUpdateDescription,
    onChangeItem,
    onDeleteItem,
    onAddItem,
  }: JourneySimpleProps = {} as JourneySimpleProps,
) {
  // --- 진행률 계산 ---
  const computedProgress =
    typeof progress === 'number'
      ? Math.max(0, Math.min(100, progress))
      : items.length
      ? Math.round(
          (items.filter((i) => i.completed).length / items.length) * 100,
        )
      : 0;

  const T = {
    yellow: {
      ring: 'ring-amber-200/60',
      grad: 'from-amber-50 to-yellow-50',
      indexBg: 'bg-amber-400',
      title: 'text-slate-900',
      chipOn: 'border-amber-200 bg-amber-50 text-amber-800',
      chipOff: 'border-amber-100 bg-white text-slate-500',
      bar: 'from-amber-500 to-orange-400',
      dotOn: 'bg-emerald-500',
      dotOff: 'bg-amber-200',
    },
    orange: {
      ring: 'ring-orange-200/60',
      grad: 'from-orange-50 to-amber-50',
      indexBg: 'bg-orange-400',
      title: 'text-orange-900',
      chipOn: 'border-orange-200 bg-orange-50 text-orange-800',
      chipOff: 'border-orange-100 bg-white text-slate-500',
      bar: 'from-orange-500 to-amber-400',
      dotOn: 'bg-orange-500',
      dotOff: 'bg-orange-200',
    },
    green: {
      ring: 'ring-emerald-200/60',
      grad: 'from-emerald-50 to-green-50',
      indexBg: 'bg-emerald-400',
      title: 'text-emerald-900',
      chipOn: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      chipOff: 'border-emerald-100 bg-white text-slate-500',
      bar: 'from-emerald-500 to-green-500',
      dotOn: 'bg-emerald-500',
      dotOff: 'bg-emerald-200',
    },
    blue: {
      ring: 'ring-blue-200/60',
      grad: 'from-blue-50 to-sky-50',
      title: 'text-blue-900',
      chipOn: 'border-blue-200 bg-blue-50 text-blue-800',
      chipOff: 'border-blue-100 bg-white text-slate-500',
      bar: 'from-blue-500 to-sky-500',
      dotOn: 'bg-blue-500',
      dotOff: 'bg-blue-200',
    },
  }[theme];

  const statusTone = {
    completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'in-progress': 'bg-amber-50 text-amber-700 border-amber-200',
    upcoming: 'bg-slate-50 text-slate-600 border-slate-200',
    cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
  }[status];

  const railW = actionLayout === 'stack' ? 'w-12' : 'w-24';
  const padR = actionLayout === 'stack' ? 'pr-20 md:pr-22' : 'pr-32 md:pr-34';

  const formattedDate = formatKoreanDate(badge);
  const dDay = calculateDDay(badge);

  // ====== 인라인 편집용 로컬 상태 ======
  // 상세설명(박스 안에서 바로 편집)
  const [isEditingDesc, setIsEditingDesc] = useState(false);
  const [desc, setDesc] = useState(subtitle ?? '');
  useEffect(() => {
    if (!isEditingDesc) setDesc(subtitle ?? '');
  }, [subtitle, isEditingDesc]);

  // 체크리스트(부모 콜백 없어도 동작)
  const [localItems, setLocalItems] = useState(items);
  useEffect(() => {
    setLocalItems(items);
  }, [items]);

  // 체크 토글
  const toggleCompleted = (idx: number) => {
    setLocalItems((prev) => {
      const next = prev.map((it, i) =>
        i === idx ? { ...it, completed: !it.completed } : it,
      );
      const t = next[idx];
      onChangeItem?.(idx, { label: t.label, completed: t.completed });
      return next;
    });
  };
  // 삭제
  const deleteItem = (idx: number) => {
    setLocalItems((prev) => prev.filter((_, i) => i !== idx));
    onDeleteItem?.(idx);
  };
  // 추가
  const [newItemDraft, setNewItemDraft] = useState('');
  const addItem = () => {
    const v = newItemDraft.trim();
    if (!v) return;
    setLocalItems((prev) => [...prev, { label: v, completed: false }]);
    onAddItem?.(v);
    setNewItemDraft('');
  };

  // 상세설명 저장
  const saveDescription = () => {
    onUpdateDescription?.(desc);
    setIsEditingDesc(false);
  };

  return (
    <section
      className={clsx(
        'relative w-full max-w-[1142px] overflow-hidden rounded-2xl bg-gradient-to-br',
        T.grad,
        'shadow-sm ring-1',
        T.ring,
        'mb-4 md:mb-5',
      )}
      aria-label={`${index + 1}단계: ${title}`}
    >
      {/* 좌측 가이드/인덱스 */}
      <div className="absolute left-10 top-6 bottom-6 border-l-2 border-dashed border-slate-200/80" />
      <div
        className={clsx(
          'absolute left-6 top-6 grid h-10 w-10 place-items-center rounded-full text-white font-bold shadow',
          T.indexBg,
        )}
        aria-hidden
      >
        {index + 1}
      </div>

      {/* 우측 액션 레일 */}
      {(onEdit || onDelete) && (
        <div
          className={clsx(
            'absolute right-0 ',
            actionLayout === 'stack'
              ? `inset-y-0 flex items-center justify-center ${railW}`
              : `top-0 h-12 flex items-center justify-end pr-3 ${railW}`,
            'after:content-[""] after:absolute after:left-0 after:top-3 after:bottom-3 after:w-px after:bg-slate-200/60',
            'pl-2 md:pl-3',
          )}
        >
          <div
            className={clsx(
              actionLayout === 'stack'
                ? 'flex flex-col items-center gap-2'
                : 'flex flex-row items-center gap-3',
            )}
          >
            {onEdit && (
              <button
                onClick={onEdit}
                aria-label="수정"
                title="수정"
                className="inline-flex h-9 w-9 items-center justify-center text-amber-600/70 hover:text-amber-600 hover:scale-105 active:scale-95 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/40 cursor-pointer"
              >
                <Pencil className="h-5 w-5 drop-shadow-sm" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                aria-label="삭제"
                title="삭제"
                className="inline-flex h-9 w-9 items-center justify-center text-rose-600/70 hover:text-rose-600 hover:scale-105 active:scale-95 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/40 cursor-pointer"
              >
                <X className="h-5 w-5 drop-shadow-sm" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* 본문 */}
      <div className={clsx('p-6 pl-20', padR)}>
        {/* 헤더 */}
        <div className="flex flex-wrap items-center gap-y-2">
          <h2 className={clsx('text-xl font-semibold leading-6', T.title)}>
            {title}
          </h2>

          {/* 제목 옆 칩들 */}
          <div className="ml-3 md:ml-4 flex items-center gap-2">
            {dDay && (
              <span
                className={clsx(
                  'rounded-full border px-3 py-1 text-sm font-bold shadow-sm',
                  dDay === 'D-Day'
                    ? 'bg-rose-500 text-white border-rose-600'
                    : dDay.startsWith('D-')
                    ? 'bg-amber-500 text-white border-amber-600'
                    : 'bg-slate-500 text-white border-slate-600',
                )}
              >
                {dDay}
              </span>
            )}
            <span
              className={clsx(
                'rounded-full border px-3 py-1 text-xs font-semibold',
                statusTone,
              )}
            >
              {status === 'completed'
                ? '완료'
                : status === 'in-progress'
                ? '진행 중'
                : status === 'cancelled'
                ? '취소'
                : '예정'}
            </span>
          </div>

          {/* 우측 날짜 */}
          <div className="ml-auto flex shrink-0 items-center gap-2 pl-4 md:pl-5">
            <span className="rounded-full border px-4 py-1.5 text-sm font-bold shadow-sm bg-white text-slate-700 border-slate-300">
              {formattedDate}
            </span>
          </div>
        </div>

        {/* 2열 */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 왼쪽: 상세 설명 (박스 내부에서 바로 편집) */}
          <div className="space-y-3">
            <div className="bg-white/40 rounded-lg p-4 border border-white/60">
              <div className="mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <h4 className="text-sm font-medium text-slate-700">
                  상세 설명
                </h4>
                <div className="ml-auto">
                  {!isEditingDesc ? (
                    <button
                      type="button"
                      onClick={() => setIsEditingDesc(true)}
                      className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-600 hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      수정
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={saveDescription}
                        className="rounded-md bg-amber-500 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-600 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="h-3.5 w-3.5" />
                        저장
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDesc(subtitle ?? '');
                          setIsEditingDesc(false);
                        }}
                        className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        취소
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {!isEditingDesc ? (
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              ) : (
                <textarea
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  rows={4}
                  className="w-full resize-none rounded-md border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  placeholder="상세 설명을 입력하세요"
                />
              )}
            </div>
          </div>

          {/* 오른쪽: 체크리스트 (수정 아이콘 제거, 체크/삭제만) */}
          <div className="space-y-3">
            <div className="bg-white/40 rounded-lg p-4 border border-white/60">
              <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                체크리스트
                <span className="ml-auto text-xs text-slate-500">
                  {localItems.filter((i) => i.completed).length}/
                  {localItems.length}
                </span>
              </h4>

              <ul className="space-y-2">
                {localItems.map((it, i) => (
                  <li
                    key={i}
                    className={clsx(
                      'group flex items-center gap-2 rounded-md border px-2.5 py-2',
                      it.completed ? T.chipOn : T.chipOff,
                    )}
                  >
                    {/* 체크박스 (진짜 input) */}
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={it.completed}
                        onChange={() => toggleCompleted(i)}
                        className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-400 cursor-pointer"
                      />
                      <span
                        className={clsx(
                          'text-xs',
                          it.completed && 'line-through opacity-70',
                        )}
                      >
                        {it.label}
                      </span>
                    </label>

                    {/* 삭제 버튼만 남김 */}
                    <button
                      type="button"
                      title="항목 삭제"
                      className="ml-auto p-1 hover:scale-105 active:scale-95 transition text-rose-600/80 hover:text-rose-600 cursor-pointer"
                      onClick={() => deleteItem(i)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>

              {/* 새 항목 추가 */}
              <div className="mt-3 flex items-center gap-2">
                <input
                  value={newItemDraft}
                  onChange={(e) => setNewItemDraft(e.target.value)}
                  className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                  placeholder="새 체크리스트 항목"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') addItem();
                  }}
                />
                <button
                  type="button"
                  onClick={addItem}
                  className="inline-flex items-center gap-1 rounded-md bg-amber-500 px-3 py-2 text-xs font-semibold text-white hover:bg-amber-600 cursor-pointer"
                  title="항목 추가"
                >
                  <Plus className="h-4 w-4" />
                  추가
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 진행률 */}
        {(status === 'in-progress' || computedProgress > 0) && (
          <div className="mt-6 max-w-[560px]">
            <div className="mb-2 flex items-center justify-between text-[11px] text-slate-500">
              <span>Progress</span>
              <span className="font-medium text-slate-700">
                {computedProgress}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-200/70">
              <div
                className={clsx('h-2 rounded-full bg-gradient-to-r', T.bar)}
                style={{ width: `${computedProgress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
