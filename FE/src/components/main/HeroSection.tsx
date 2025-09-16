// src/components/HeroSection.tsx (경로는 네 프로젝트에 맞게)
import React from 'react';
import { Calendar, CheckSquare, Settings } from 'lucide-react';
import { type WeddingInfo, type WeeklyAction } from '../../types/main'; // ★ 이 줄 수정

interface HeroSectionProps {
  weddingInfo: WeddingInfo;
  weeklyActions: WeeklyAction[];
  onActionClick: (action: WeeklyAction) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  weddingInfo,
  weeklyActions,
  onActionClick,
}) => {
  const formatDDay = (days: number) => {
    if (days > 0) return `D-${days}`;
    if (days === 0) return 'D-Day';
    return `D+${Math.abs(days)}`;
  };

  const getActionIcon = (category: WeeklyAction['category']) => {
    switch (category) {
      case 'hall':
        return '🏛️';
      case 'studio':
        return '📸';
      case 'dress':
        return '👗';
      case 'makeup':
        return '💄';
      case 'budget':
        return '💰';
      default:
        return '📋';
    }
  };

  const getActionColor = (priority: WeeklyAction['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500 hover:bg-red-600';
      case 'medium':
        return 'bg-pink-500 hover:bg-pink-600';
      case 'low':
        return 'bg-purple-500 hover:bg-purple-600';
      default:
        return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  return (
    <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* D-Day */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-sm">
            <Calendar className="w-5 h-5 text-pink-500" />
            <span className="text-2xl font-bold text-gray-800">
              {formatDDay(weddingInfo.dDay)}
            </span>
          </div>
          {weddingInfo.partnerName && (
            <p className="mt-2 text-gray-600">
              {weddingInfo.partnerName}님과의 결혼식까지
            </p>
          )}
        </div>

        {/* 이번 주 해야 할 일 */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            이번 주 해야 할 일
          </h2>
        </div>

        {/* 액션 버튼 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {weeklyActions.slice(0, 2).map((action) => (
            <button
              key={action.id}
              onClick={() => onActionClick(action)}
              className={`${getActionColor(
                action.priority,
              )} text-white rounded-2xl p-6 shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl active:scale-95`}
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">{getActionIcon(action.category)}</div>
                <div className="text-left">
                  <h3 className="font-semibold text-lg mb-1">{action.title}</h3>
                  <p className="text-sm opacity-90">{action.description}</p>
                  {action.dueDate && (
                    <p className="text-xs mt-2 opacity-75">
                      마감:{' '}
                      {new Date(action.dueDate).toLocaleDateString('ko-KR', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* 더 보기 */}
        {weeklyActions.length > 2 && (
          <div className="text-center mt-6">
            <button className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors">
              <CheckSquare className="w-4 h-4" />
              <span className="text-sm">
                +{weeklyActions.length - 2}개 더 보기
              </span>
            </button>
          </div>
        )}

        {/* 빈 상태 */}
        {weeklyActions.length === 0 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <CheckSquare className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              모든 일정이 완료되었어요!
            </h3>
            <p className="text-gray-600 mb-4">
              다음 주 준비사항을 확인해보세요.
            </p>
            <button className="inline-flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors">
              <Settings className="w-4 h-4" />
              계획 보기
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
