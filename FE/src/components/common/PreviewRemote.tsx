// components/common/PreviewRemote.tsx
import { Monitor } from 'lucide-react';
import clsx from 'clsx';

interface Item {
  id: string;
  label: string;
  onClick: () => void;
}
interface PreviewRemoteProps {
  title?: string;
  items: Item[];
  className?: string; // 바깥(고정 위치) 인셋/오프셋
  panelClassName?: string; // 내부 카드 패널 커스터마이즈
}

export default function PreviewRemote({
  title = '프리뷰',
  items,
  className,
  panelClassName,
}: PreviewRemoteProps) {
  return (
    <>
      {/* 데스크톱: 오른쪽 중앙 플로팅 */}
      <div
        className={clsx(
          'fixed right-4 top-1/2 hidden -translate-y-1/2 z-[60] md:flex',
          'flex-col gap-2 rounded-2xl bg-white/90 p-3 shadow-lg ring-1 ring-black/5',
          'pointer-events-auto',
          className,
        )}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div
          className={clsx(
            'mb-1 flex items-center gap-2 text-sm font-medium text-amber-900',
            panelClassName,
          )}
        >
          <Monitor className="h-4 w-4" />
          {title}
        </div>
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={it.onClick}
            className={clsx(
              'rounded-lg border px-3 py-1.5 text-sm text-amber-900 transition-all',
              'border-amber-700/20 hover:bg-amber-50 hover:shadow-sm',
              'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70',
              'active:scale-[0.99]',
              panelClassName,
            )}
          >
            {it.label}
          </button>
        ))}
      </div>

      {/* 모바일: 하단 고정 바 */}
      <div
        className={clsx(
          'fixed inset-x-0 bottom-4 z-[60] md:hidden mx-auto',
          'flex max-w-[520px] items-center justify-center gap-2 rounded-2xl pointer-events-auto',
          className,
        )}
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px))' }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={it.onClick}
            className={clsx(
              'flex-1 rounded-xl border shadow-lg bg-white/95 px-3 py-2 text-sm text-amber-900 transition-all',
              'border-amber-700/20 hover:bg-amber-50 hover:shadow-sm',
              'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70',
              'active:scale-[0.99]',
              panelClassName,
            )}
          >
            {it.label}
          </button>
        ))}
      </div>
    </>
  );
}
