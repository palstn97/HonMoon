// FE/src/components/card/JourneyForm.tsx
import { useState } from 'react';
import { X, Plus, Check } from 'lucide-react';

// 타입 정의
interface JourneyItem {
  label: string;
  completed: boolean;
}

interface JourneyData {
  title: string;
  subtitle: string;
  badge: string;
  theme: 'yellow' | 'orange' | 'green' | 'blue';
  items: JourneyItem[];
  status: 'completed' | 'in-progress' | 'upcoming' | 'cancelled';
  progress: number;
}

interface JourneyFormProps {
  onSubmit: (data: JourneyData) => void;
  onCancel: () => void;
  initialData?: JourneyData | null;
}

const JourneyForm = ({
  onSubmit,
  onCancel,
  initialData = null,
}: JourneyFormProps) => {
  const [formData, setFormData] = useState<JourneyData>({
    title: initialData?.title || '',
    subtitle: initialData?.subtitle || '',
    badge: initialData?.badge || '',
    theme: initialData?.theme || 'yellow',
    items: initialData?.items || [],
    status: initialData?.status || 'upcoming',
    progress: initialData?.progress || 0,
  });

  const [newItem, setNewItem] = useState<string>('');

  const handleAddItem = () => {
    if (newItem.trim()) {
      setFormData({
        ...formData,
        items: [...formData.items, { label: newItem.trim(), completed: false }],
      });
      setNewItem('');
    }
  };

  const handleRemoveItem = (index: number) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index),
    });
  };

  const handleToggleItem = (index: number) => {
    const updatedItems = [...formData.items];
    updatedItems[index].completed = !updatedItems[index].completed;
    setFormData({ ...formData, items: updatedItems });
  };

  const handleSubmit = () => {
    if (formData.title.trim()) {
      onSubmit(formData);
    }
  };

  const themeColors: Record<JourneyData['theme'], string> = {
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {initialData ? '여정 수정' : '새 여정 추가'}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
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
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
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
                onChange={(e) =>
                  setFormData({ ...formData, subtitle: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="여정에 대한 설명을 입력하세요"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                날짜/배지
              </label>
              <input
                type="text"
                value={formData.badge}
                onChange={(e) =>
                  setFormData({ ...formData, badge: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="2024년 3월 또는 진행중 등"
              />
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
                    status: e.target.value as JourneyData['status'],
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
                    setFormData({
                      ...formData,
                      progress: parseInt(e.target.value),
                    })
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
                  style={{
                    backgroundColor: themeColors[color],
                  }}
                >
                  {formData.theme === color && (
                    <Check className="w-4 h-4 text-gray-800" />
                  )}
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

          {/* 체크리스트 항목 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              체크리스트 항목
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                onKeyPress={(e) =>
                  e.key === 'Enter' && (e.preventDefault(), handleAddItem())
                }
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
                  <div
                    key={index}
                    className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleItem(index)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        item.completed
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {item.completed && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </button>
                    <span
                      className={`flex-1 text-sm ${
                        item.completed
                          ? 'line-through text-gray-500'
                          : 'text-gray-900'
                      }`}
                    >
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
