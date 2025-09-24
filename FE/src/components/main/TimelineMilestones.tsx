import React from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
  ChevronRight,
} from 'lucide-react';
import { type Milestone } from '../../types/main';

interface TimelineMilestonesProps {
  milestones: Milestone[];
  onMilestoneClick: (milestone: Milestone) => void;
  onViewCalendar: () => void;
}

export const TimelineMilestones: React.FC<TimelineMilestonesProps> = ({
  milestones,
  onMilestoneClick,
  onViewCalendar,
}) => {
  const getStatusIcon = (status: Milestone['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return (
          <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
        );
    }
  };

  const getStatusColor = (status: Milestone['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-200';
      case 'in-progress':
        return 'bg-blue-50 border-blue-200';
      case 'overdue':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getCategoryIcon = (category: Milestone['category']) => {
    switch (category) {
      case 'hall':
        return '🏛️';
      case 'studio':
        return '📸';
      case 'dress':
        return '👗';
      case 'makeup':
        return '💄';
      case 'ceremony':
        return '💒';
      default:
        return '📅';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusText = (status: Milestone['status']) => {
    switch (status) {
      case 'completed':
        return '완료';
      case 'in-progress':
        return '진행중';
      case 'overdue':
        return '지연';
      default:
        return '예정';
    }
  };

  return (
    <section className="bg-white px-6 py-8 border-t border-gray-100">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            타임라인 (마일스톤)
          </h2>
          <button
            onClick={onViewCalendar}
            className="inline-flex items-center gap-2 text-sm text-pink-600 hover:text-pink-700 font-medium"
          >
            <Calendar className="w-4 h-4" />
            달력 보기
          </button>
        </div>

        {/* 타임라인 */}
        <div className="relative">
          {/* 연결선 */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

          {/* 마일스톤 아이템들 */}
          <div className="space-y-4">
            {milestones.map((milestone) => (
              <button
                key={milestone.id}
                onClick={() => onMilestoneClick(milestone)}
                className={`
                  relative flex items-center gap-4 w-full text-left p-4 rounded-xl border transition-all duration-200
                  ${getStatusColor(milestone.status)}
                  hover:shadow-sm hover:scale-[1.01]
                `}
              >
                {/* 상태 아이콘 */}
                <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-white rounded-full border-2 border-current">
                  {getStatusIcon(milestone.status)}
                </div>

                {/* 컨텐츠 */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">
                      {getCategoryIcon(milestone.category)}
                    </span>
                    <h3 className="font-semibold text-gray-900">
                      {milestone.title}
                    </h3>
                    <span
                      className={`
                      px-2 py-1 text-xs font-medium rounded-full
                      ${
                        milestone.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : milestone.status === 'in-progress'
                          ? 'bg-blue-100 text-blue-700'
                          : milestone.status === 'overdue'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-gray-100 text-gray-700'
                      }
                    `}
                    >
                      {getStatusText(milestone.status)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(milestone.date)}</span>
                  </div>
                </div>

                {/* 화살표 */}
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            ))}
          </div>
        </div>

        {/* 빈 상태 */}
        {milestones.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Calendar className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              아직 마일스톤이 없어요
            </h3>
            <p className="text-gray-600 mb-4">
              웨딩 준비 계획을 세우면 자동으로 마일스톤이 생성됩니다.
            </p>
            <button
              onClick={onViewCalendar}
              className="inline-flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors"
            >
              <Calendar className="w-4 h-4" />
              계획 세우기
            </button>
          </div>
        )}

        {/* 진행 상황 요약 */}
        {milestones.length > 0 && (
          <div className="mt-6 p-4 bg-gray-50 rounded-xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-green-600">
                  {milestones.filter((m) => m.status === 'completed').length}
                </div>
                <div className="text-sm text-gray-600">완료</div>
              </div>
              <div>
                <div className="text-lg font-bold text-blue-600">
                  {milestones.filter((m) => m.status === 'in-progress').length}
                </div>
                <div className="text-sm text-gray-600">진행중</div>
              </div>
              <div>
                <div className="text-lg font-bold text-red-600">
                  {milestones.filter((m) => m.status === 'overdue').length}
                </div>
                <div className="text-sm text-gray-600">지연</div>
              </div>
              <div>
                <div className="text-lg font-bold text-gray-600">
                  {milestones.filter((m) => m.status === 'upcoming').length}
                </div>
                <div className="text-sm text-gray-600">예정</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
