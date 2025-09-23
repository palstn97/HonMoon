import React from 'react';
import { Monitor } from 'lucide-react';

interface Item {
  id: string;
  label: string;
  onClick: () => void;
}
interface PreviewRemoteProps {
  title?: string;
  items: Item[];
}

export default function PreviewRemote({
  title = '프리뷰',
  items,
}: PreviewRemoteProps) {
  return (
    <>
      {/* 데스크톱: 오른쪽 중앙 플로팅 */}
      <div
        className="
          fixed right-4 top-1/2 hidden -translate-y-1/2
          z-[60] md:flex
          flex-col gap-2 rounded-2xl bg-white/90 p-3 shadow-lg ring-1 ring-black/5
          pointer-events-auto
        "
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="mb-1 flex items-center gap-2 text-sm font-medium text-amber-900">
          <Monitor className="h-4 w-4" />
          {title}
        </div>
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={it.onClick}
            className="rounded-lg border border-amber-700/20 px-3 py-1.5 text-sm text-amber-900 transition-colors hover:bg-amber-50"
          >
            {it.label}
          </button>
        ))}
      </div>

      {/* 모바일: 하단 고정 바 */}
      <div
        className="
          fixed inset-x-0 bottom-4 z-[60] md:hidden
          mx-auto flex max-w-[520px] items-center justify-center gap-2
          rounded-2xl bg-white/95 p-2 shadow-lg ring-1 ring-black/5
          pointer-events-auto
        "
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px))' }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={it.onClick}
            className="flex-1 rounded-xl border border-amber-700/20 px-3 py-2 text-sm text-amber-900 transition-colors hover:bg-amber-50"
          >
            {it.label}
          </button>
        ))}
      </div>
    </>
  );
}
