// JourneySimple.tsx
import clsx from 'clsx';
import { X } from 'lucide-react';

interface JourneySimpleProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  items?: Array<{ label: string; completed: boolean }>;
  theme?: 'yellow' | 'orange' | 'green' | 'blue';
  index?: number;
  status?: 'completed' | 'in-progress' | 'upcoming' | 'cancelled';
  progress?: number; // 없으면 items 기준으로 계산
  onDelete?: () => void;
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
  }: JourneySimpleProps = {} as JourneySimpleProps,
) {
  // 진행률: 전달값 우선, 없으면 items로 계산
  const computedProgress =
    typeof progress === 'number'
      ? Math.max(0, Math.min(100, progress))
      : items.length
      ? Math.round(
          (items.filter((i) => i.completed).length / items.length) * 100,
        )
      : 0;

  // 테마별 스타일 토큰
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
      indexBg: 'bg-blue-500',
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

  return (
    <section
      className={clsx(
        // 카드
        'relative w-full max-w-[1142px] overflow-hidden rounded-2xl bg-gradient-to-br',
        T.grad,
        'shadow-sm ring-1',
        T.ring,
        'transition-all duration-300 hover:shadow-md ',
        'mb-4 md:mb-5',
      )}
      aria-label={`${index + 1}단계: ${title}`}
    >
      {onDelete && (
        <button
          onClick={onDelete}
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-700"
          aria-label="여정 삭제"
          title="삭제"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      {/* 좌측 타임라인 가이드 */}
      <div className="absolute left-10 top-6 bottom-6 border-l-2 border-dashed border-slate-200/80" />
      {/* 단계 인덱스 배지 */}
      <div
        className={clsx(
          'absolute left-6 top-6 grid h-10 w-10 place-items-center rounded-full text-white font-bold shadow',
          T.indexBg,
        )}
        aria-hidden
      >
        {index + 1}
      </div>

      {/* 본문 */}
      <div className="p-6 pl-20">
        {/* 헤더: 제목/날짜/상태 */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className={clsx('text-lg font-semibold leading-6', T.title)}>
              {title}
            </h3>
            <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="rounded-full border px-3 py-1 text-xs font-medium text-slate-600 bg-white/70">
              🗓️ {badge}
            </span>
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
        </div>

        {/* 태그(체크리스트) */}
        {items.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {items.map((it, i) => (
              <span
                key={i}
                className={clsx(
                  'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs',
                  it.completed ? T.chipOn : T.chipOff,
                )}
              >
                <span
                  className={clsx(
                    'h-2 w-2 rounded-full',
                    it.completed ? T.dotOn : T.dotOff,
                  )}
                />
                <span
                  className={clsx(it.completed && 'line-through opacity-70')}
                >
                  {it.label}
                </span>
              </span>
            ))}
          </div>
        )}

        {/* 진행률 */}
        {(status === 'in-progress' || computedProgress > 0) && (
          <div className="mt-5">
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
