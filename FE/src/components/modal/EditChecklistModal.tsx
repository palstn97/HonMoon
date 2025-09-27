import { useEffect, useState } from 'react';

type Status = 'pending' | 'in-progress' | 'completed';

interface Props {
  open: boolean;
  onClose: () => void;
  initial: {
    badge: string;
    status: Status;
    progress: number;
  };
  onSave: (meta: { badge: string; status: Status; progress: number }) => void;
}

function normalizeToDateInput(v: string): string {
  if (!v) return todayLocal();
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  if (/^\d{4}-\d{2}$/.test(v)) return `${v}-01`;
  return todayLocal();
}

function todayLocal(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function EditChecklistModal({
  open,
  onClose,
  initial,
  onSave,
}: Props) {
  const [badge, setBadge] = useState(normalizeToDateInput(initial.badge));
  const [status, setStatus] = useState<Status>(initial.status);
  const [progress, setProgress] = useState<number>(initial.progress);

  useEffect(() => {
    setBadge(normalizeToDateInput(initial.badge));
    setStatus(initial.status);
    setProgress(initial.progress);
  }, [initial]);

  const handleSave = () => {
    onSave({ badge, status, progress });
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSave();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
      onKeyDown={handleKeyDown}
    >
      {/* 배경 */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* 모달 */}
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">체크리스트 편집</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          {/* 날짜 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              날짜
            </label>
            <input
              type="date"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
            />
          </div>

          {/* 상태 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              상태
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  value: 'pending',
                  label: '예정',
                  color: 'bg-gray-100 text-gray-700 border-gray-200',
                },
                {
                  value: 'in-progress',
                  label: '진행중',
                  color: 'bg-blue-100 text-blue-700 border-blue-200',
                },
                {
                  value: 'completed',
                  label: '완료',
                  color: 'bg-green-100 text-green-700 border-green-200',
                },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setStatus(option.value as Status)}
                  className={`
                    px-3 py-2 rounded-lg text-sm font-medium border transition-all
                    ${
                      status === option.value
                        ? option.color + ' ring-2 ring-opacity-20'
                        : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                    }
                  `}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* 진행률 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              진행률
            </label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">
                  {progress}%
                </span>
                <div className="flex gap-2">
                  {[0, 25, 50, 75, 100].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setProgress(value)}
                      className={`
                        px-2 py-1 rounded text-xs font-medium transition-all
                        ${
                          progress === value
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }
                      `}
                    >
                      {value}%
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>
        </div>

        {/* 버튼 */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-all"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all"
          >
            저장
          </button>
        </div>

        {/* 키보드 단축키 안내 */}
        <div className="mt-3 text-center">
          <p className="text-xs text-gray-400">ESC: 취소 • ⌘+Enter: 저장</p>
        </div>
      </div>

      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #2563eb;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #2563eb;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
}
