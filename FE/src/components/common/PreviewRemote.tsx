// components/common/PreviewRemote.tsx
import React from 'react';
import { X, Image as ImageIcon } from 'lucide-react';

type Item = {
  id: string;
  label: string;
  onClick: () => void;
};

type PreviewRemoteProps = {
  title?: string;
  items: Item[];
  onClose?: () => void;
};

const PreviewRemote: React.FC<PreviewRemoteProps> = ({ title = '테마 체험', items, onClose }) => {
  return (
    <aside
      className="
        fixed right-6 bottom-10 z-[60]
        hidden md:flex
        flex-col gap-3
        rounded-2xl border border-amber-900/10 bg-white/90
        shadow-[0_10px_30px_rgba(0,0,0,0.12)]
        backdrop-blur
        p-4 w-[240px]
      "
      aria-label="테마 미리보기 리모컨"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-amber-900">
          <ImageIcon className="w-5 h-5" />
          <span className="font-semibold">{title}</span>
        </div>
        {onClose && (
          <button
            aria-label="닫기"
            className="p-1 rounded-md hover:bg-gray-100"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="h-px bg-amber-900/10" />

      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.id}>
            <button
              onClick={it.onClick}
              className="
                w-full text-left
                rounded-lg border border-amber-900/10 px-3 py-2
                hover:border-amber-500/40 hover:shadow
                transition
                text-sm text-amber-900
              "
            >
              {it.label} 체험
            </button>
          </li>
        ))}
      </ul>

      <p className="text-[11px] text-amber-900/60 mt-1">
        버튼을 누르면 예시 사진을 모달로 띄워드려요.
      </p>
    </aside>
  );
};

export default PreviewRemote;
