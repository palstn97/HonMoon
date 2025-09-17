import React, { useState } from 'react';
import { Check, Calendar, Edit3, MoreHorizontal, Plus, ChevronRight } from 'lucide-react';
import { type ChecklistItem } from '../../types/main';

interface WeeklyChecklistProps {
  items: ChecklistItem[];
  onToggleComplete: (itemId: string) => void;
  onEditItem: (item: ChecklistItem) => void;
  onDeleteItem: (itemId: string) => void;
  onAddItem: () => void;
  onViewAll: () => void;
}

export const WeeklyChecklist: React.FC<WeeklyChecklistProps> = ({
  items,
  onToggleComplete,
  onEditItem,
  onDeleteItem,
  onAddItem,
  onViewAll
}) => {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const getCategoryIcon = (category: ChecklistItem['category']) => {
    switch (category) {
      case 'hall':
        return '🏛️';
      case 'studio':
        return '📸';
      case 'dress':
        return '👗';
      case 'makeup':
        return '💄';
      default:
        return '📋';
    }
  };

  const getCategoryColor = (category: ChecklistItem['category']) => {
    switch (category) {
      case 'hall':
        return 'bg-purple-100 text-purple-700';
      case 'studio':
        return 'bg-blue-100 text-blue-700';
      case 'dress':
        return 'bg-pink-100 text-pink-700';
      case 'makeup':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  // 최대 5개까지만 표시
  const displayItems = items.slice(0, 5);
  const hasMoreItems = items.length > 5;

  return (
    <section className="bg-white px-6 py-8">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            이번 주 체크리스트
          </h2>
          <button
            onClick={onAddItem}
            className="inline-flex items-center gap-2 text-sm text-pink-600 hover:text-pink-700 font-medium"
          >
            <Plus className="w-4 h-4" />
            할 일 추가
          </button>
        </div>

        {/* 체크리스트 아이템들 */}
        <div className="space-y-3">
          {displayItems.map((item) => (
            <div
              key={item.id}
              className={`
                relative p-4 rounded-xl border transition-all duration-200
                ${item.isCompleted
                  ? 'bg-gray-50 border-gray-200'
                  : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
                }
              `}
            >
              <div className="flex items-center gap-3">
                {/* 체크박스 */}
                <button
                  onClick={() => onToggleComplete(item.id)}
                  className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200
                    ${item.isCompleted
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-gray-300 hover:border-green-400'
                    }
                  `}
                >
                  {item.isCompleted && <Check className="w-4 h-4" />}
                </button>

                {/* 카테고리 아이콘 */}
                <div className="text-lg">
                  {getCategoryIcon(item.category)}
                </div>

                {/* 컨텐츠 */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`
                      font-medium
                      ${item.isCompleted
                        ? 'text-gray-500 line-through'
                        : 'text-gray-900'
                      }
                    `}>
                      {item.title}
                    </h3>

                    {/* 카테고리 뱃지 */}
                    <span className={`
                      px-2 py-1 text-xs font-medium rounded-full
                      ${getCategoryColor(item.category)}
                    `}>
                      {item.category}
                    </span>

                    {/* 커스텀 뱃지 */}
                    {item.isCustom && (
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-700">
                        직접 추가
                      </span>
                    )}
                  </div>

                  {/* 마감일 */}
                  {item.dueDate && (
                    <div className={`
                      flex items-center gap-1 text-sm
                      ${isOverdue(item.dueDate) && !item.isCompleted
                        ? 'text-red-600'
                        : 'text-gray-500'
                      }
                    `}>
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(item.dueDate).toLocaleDateString('ko-KR', {
                          month: 'short',
                          day: 'numeric'
                        })}
                        {isOverdue(item.dueDate) && !item.isCompleted && ' (지연)'}
                      </span>
                    </div>
                  )}
                </div>

                {/* 메뉴 버튼 */}
                <div className="relative">
                  <button
                    onClick={() => setOpenMenuId(openMenuId === item.id ? null : item.id)}
                    className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <MoreHorizontal className="w-5 h-5" />
                  </button>

                  {/* 드롭다운 메뉴 */}
                  {openMenuId === item.id && (
                    <div className="absolute right-0 top-8 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                      <button
                        onClick={() => {
                          onEditItem(item);
                          setOpenMenuId(null);
                        }}
                        className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                      >
                        <Edit3 className="w-4 h-4" />
                        수정
                      </button>
                      <button
                        onClick={() => {
                          onDeleteItem(item.id);
                          setOpenMenuId(null);
                        }}
                        className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        삭제
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 더 보기 버튼 */}
        {hasMoreItems && (
          <div className="mt-4 text-center">
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              <span>+{items.length - 5}개 더 보기</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 빈 상태 */}
        {items.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Check className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              이번 주 할 일이 없어요
            </h3>
            <p className="text-gray-600 mb-4">
              새로운 할 일을 추가하거나 카테고리를 설정해보세요.
            </p>
            <button
              onClick={onAddItem}
              className="inline-flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              첫 번째 할 일 추가하기
            </button>
          </div>
        )}
      </div>

      {/* 메뉴 클릭 시 배경 클릭으로 닫기 */}
      {openMenuId && (
        <div
          className="fixed inset-0 z-5"
          onClick={() => setOpenMenuId(null)}
        />
      )}
    </section>
  );
};