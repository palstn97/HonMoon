// FE/src/components/card/JourneyForm.tsx
import { useMemo, useState } from 'react';
import { X, Plus, Check } from 'lucide-react';
import type { Journey } from '../../store/useJourneyStore';

type JourneyFormData = Omit<Journey, 'id' | 'createdAt' | 'updatedAt'>;

interface JourneyFormProps {
  onSubmit: (data: JourneyFormData) => void;
  onCancel: () => void;
  initialData?: JourneyFormData | null;
}

// 'YYYY.MM.DD HH:mm' -> 'YYYY-MM-DDTHH:mm' (input[type=datetime-local] value)
function toDatetimeLocal(badge: string | undefined): string {
  if (!badge) return '';
  // 허용: 'YYYY.MM.DD HH:mm' 또는 'YYYY.MM' 같은 예전 값
  const mFull = badge.match(/^(\d{4})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2})$/);
  if (mFull) return `${mFull[1]}-${mFull[2]}-${mFull[3]}T${mFull[4]}:${mFull[5]}`;
  const mMonth = badge.match(/^(\d{4})\.(\d{2})$/);
  if (mMonth) return `${mMonth[1]}-${mMonth[2]}-01T00:00`;
  return '';
}

// 'YYYY-MM-DDTHH:mm' -> 'YYYY.MM.DD HH:mm'
function toBadgeFormat(dtLocal: string): string {
  // dtLocal 예: '2024-03-15T14:30'
  if (!dtLocal) return '';
  const [date, time] = dtLocal.split('T');
  if (!date || !time) return '';
  const [y, m, d] = date.split('-');
  const [hh, mm] = time.split(':');
  return `${y}.${m}.${d} ${hh}:${mm}`;
}

const JourneyForm = ({
  onSubmit,
  onCancel,
  initialData = null,
}: JourneyFormProps) => {
  const [formData, setFormData] = useState<JourneyFormData>({
    title: initialData?.title || '',
    subtitle: initialData?.subtitle || '',
    badge: initialData?.badge || '', // 저장은 'YYYY.MM.DD HH:mm' 또는 '언제든'
    theme: initialData?.theme || 'yellow',
    items: initialData?.items || [],
    status: initialData?.status || 'upcoming',
    progress: initialData?.progress || 0,
  });

  const [newItem, setNewItem] = useState<string>('');

  // datetime-local input value 만들기
  const datetimeLocalValue = useMemo(
    () => toDatetimeLocal(formData.badge),
    [formData.badge]
  );

  const handleDatetimeChange = (val: string) => {
    if (!val) {
      setFormData((p) => ({ ...p, badge: '' }));
      return;
    }
    setFormData((p) => ({ ...p, badge: toBadgeFormat(val) }));
  };

  const setAnytime = () => setFormData((p) => ({ ...p, badge: '언제든' }));

  const handleAddItem = () => {
    if (!newItem.trim()) return;
    setFormData((p) => ({
      ...p,
      items: [...p.items, { label: newItem.trim(), completed: false }],
    }));
    setNewItem('');
  };

  const handleRemoveItem = (index: number) => {
    setFormData((p) => ({
      ...p,
      items: p.items.filter((_, i) => i !== index),
    }));
  };

  const handleToggleItem = (index: number) => {
    setFormData((p) => {
      const items = [...p.items];
      items[index] = { ...items[index], completed: !items[index].completed };
      return { ...p, items };
    });
  };

  const handleSubmit = () => {
    if (!formData.title.trim()) return;
    const badge =
      formData.badge && formData.badge.trim() ? formData.badge.trim() : '언제든';
    onSubmit({ ...formData, badge });
  };

  const themeColors: Record<JourneyFormData['theme'], string> = {
    yellow: '#fefce8',
    orange: '#fff7ed',
    green: '#f0fdf4',
    blue: '#eff6ff',
  };

  const statusOptions = [
    { value: 'upcoming', label: '예정' },
    { value: 'in-progress', label: '진행 중' },
    { value: 'completed', label: '완료' },
    { value: 'cancelled', label: '취소' },
  ] as const;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {initialData ? '여정 수정' : '새 여정 추가'}
          </h2>
          <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="space-y-6">
          {/* 기본 정보 */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                제목 *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="여정 제목을 입력하세요"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                설명
              </label>
              <textarea
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="여정에 대한 설명을 입력하세요"
                rows={3}
              />
            </div>

            {/* ✅ 날짜/시간 선택 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  날짜/시간 선택
                </label>
                <button
                  type="button"
                  onClick={setAnytime}
                  className="text-xs text-gray-600 underline hover:text-gray-800"
                >
                  ‘언제든’으로 설정
                </button>
              </div>
              <input
                type="datetime-local"
                value={datetimeLocalValue}
                onChange={(e) => handleDatetimeChange(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="mt-1 text-xs text-gray-500">
                저장되는 배지 값:{' '}
                <b>{formData.badge || '미설정 → 저장 시 “언제든”'}</b>
              </p>
            </div>
          </div>

          {/* 상태 및 진행률 */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                상태
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as JourneyFormData['status'],
                  })
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {formData.status === 'in-progress' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  진행률: {formData.progress}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.progress}
                  onChange={(e) =>
                    setFormData({ ...formData, progress: parseInt(e.target.value, 10) })
                  }
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* 테마 색상 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              테마 색상
            </label>
            <div className="flex gap-3">
              {(['yellow', 'orange', 'green', 'blue'] as const).map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setFormData({ ...formData, theme: color })}
                  className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center transition-all ${
                    formData.theme === color
                      ? 'border-gray-800 scale-110'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: themeColors[color] }}
                >
                  {formData.theme === color && <Check className="w-4 h-4 text-gray-800" />}
                </button>
              ))}
            </div>
            <div className="flex gap-3 mt-1 text-xs text-gray-500">
              <span className="w-10 text-center">노랑</span>
              <span className="w-10 text-center">주황</span>
              <span className="w-10 text-center">초록</span>
              <span className="w-10 text-center">파랑</span>
            </div>
          </div>

          {/* 체크리스트 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              체크리스트 항목
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddItem();
                  }
                }}
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="새 항목 추가"
              />
              <button
                type="button"
                onClick={handleAddItem}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {formData.items.length > 0 && (
              <div className="space-y-2 max-h-40 overflow-y-auto border border-gray-200 rounded-lg p-3">
                {formData.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                    <button
                      type="button"
                      onClick={() => handleToggleItem(index)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        item.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {item.completed && <Check className="w-3 h-3 text-white" />}
                    </button>
                    <span className={`flex-1 text-sm ${item.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                      {item.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(index)}
                      className="p-1 hover:bg-red-100 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 버튼 */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              취소
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              {initialData ? '수정 완료' : '여정 추가'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JourneyForm;
