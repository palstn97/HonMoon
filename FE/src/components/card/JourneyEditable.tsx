// src/components/card/JourneyEditable.tsx
import { useState } from 'react';
import clsx from 'clsx';

type Status = 'pending' | 'in-progress' | 'completed';

export interface JourneyEditableProps {
  id: number;
  title: string;
  subtitle: string;
  badge: string;    // YYYY-MM
  status: Status;
  progress: number; // 0~100
  theme?: 'yellow' | 'orange' | 'blue' | 'green';
  onSave: (data: { id: number; title: string; badge: string; status: Status; progress: number }) => void;
  onDelete: (id: number) => void;
}

export default function JourneyEditable({
  id, title, subtitle, badge, status, progress, theme = 'blue', onSave, onDelete,
}: JourneyEditableProps) {
  const [editTitle, setEditTitle] = useState(title);
  const [editBadge, setEditBadge] = useState(badge);
  const [editStatus, setEditStatus] = useState<Status>(status);
  const [editProgress, setEditProgress] = useState(progress);

  const themeBg: Record<string, string> = {
    yellow: 'from-yellow-50 to-yellow-100 border-yellow-200',
    orange: 'from-orange-50 to-orange-100 border-orange-200',
    blue:   'from-blue-50 to-blue-100 border-blue-200',
    green:  'from-green-50 to-green-100 border-green-200',
  };

  return (
    <div className={clsx(
      'rounded-2xl border p-5 shadow-sm bg-gradient-to-br',
      themeBg[theme],
    )}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <input
            className="w-full bg-transparent font-bold text-lg outline-none"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="month"
            value={editBadge}
            onChange={(e) => setEditBadge(e.target.value)}
            className="border rounded-full px-3 py-1 text-sm bg-white"
          />
          <select
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value as Status)}
            className="border rounded-full px-3 py-1 text-sm bg-white"
          >
            <option value="pending">예정</option>
            <option value="in-progress">진행중</option>
            <option value="completed">완료</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Progress</span>
          <span>{editProgress}%</span>
        </div>
        <div className="h-2 rounded bg-gray-200 overflow-hidden">
          <div
            className="h-full bg-gray-700"
            style={{ width: `${editProgress}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={editProgress}
          onChange={(e) => setEditProgress(Number(e.target.value))}
          className="w-full mt-2"
        />
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={() => onDelete(id)}
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 hover:bg-red-100"
        >
          삭제
        </button>
        <button
          onClick={() => onSave({ id, title: editTitle, badge: editBadge, status: editStatus, progress: editProgress })}
          className="rounded-lg bg-gray-900 text-white px-3 py-1.5 text-sm hover:opacity-90"
        >
          저장
        </button>
      </div>
    </div>
  );
}
