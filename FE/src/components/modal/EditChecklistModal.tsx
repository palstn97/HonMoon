import { useEffect, useState } from 'react';

type Status = 'pending' | 'in-progress' | 'completed';

interface Props {
  open: boolean;
  onClose: () => void;
  initial: {
    // ⬅️ YYYY-MM-DD 로 사용
    badge: string;
    status: Status;
    progress: number;
  };
  onSave: (meta: { badge: string; status: Status; progress: number }) => void;
}

// 'YYYY-MM' 이 들어와도 안전하게 'YYYY-MM-01' 로 보정
function normalizeToDateInput(v: string): string {
  if (!v) return todayLocal();
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  if (/^\d{4}-\d{2}$/.test(v)) return `${v}-01`;
  // 기타 형식은 브라우저가 못 읽을 수 있으므로 오늘로 대체
  return todayLocal();
}

function todayLocal(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function EditChecklistModal({ open, onClose, initial, onSave }: Props) {
  const [badge, setBadge] = useState(normalizeToDateInput(initial.badge));
  const [status, setStatus] = useState<Status>(initial.status);
  const [progress, setProgress] = useState<number>(initial.progress);

  useEffect(() => {
    setBadge(normalizeToDateInput(initial.badge));
    setStatus(initial.status);
    setProgress(initial.progress);
  }, [initial]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center">
      {/* dimmed background */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* modal */}
      <div className="relative w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
        <h3 className="mb-4 text-lg font-bold">체크리스트 편집</h3>

        <div className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">날짜</span>
            {/* ⬇️ month → date 로 변경 */}
            <input
              type="date"
              className="w-full rounded-lg border px-3 py-2"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">상태</span>
            <select
              className="w-full rounded-lg border px-3 py-2"
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
            >
              <option value="pending">예정</option>
              <option value="in-progress">진행중</option>
              <option value="completed">완료</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-700">진행률: {progress}%</span>
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full"
            />
          </label>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            취소
          </button>
          <button
            onClick={() => onSave({ badge, status, progress })}
            className="rounded-lg bg-gray-900 px-3 py-1.5 text-sm text-white hover:opacity-90"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
}
