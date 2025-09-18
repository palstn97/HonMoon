// FE/src/pages/Home.tsx
import React, { useState } from 'react';
import {
  Plus,
  ChevronDown,
  ChevronUp,
  User,
  MapPin,
  Edit3,
  X,
} from 'lucide-react';
import JourneySimple from '../components/card/JourneySimple';
import JourneyForm from '../components/card/JourneyForm';

// 타입 정의
interface JourneyItem {
  label: string;
  completed: boolean;
}

interface Journey {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  theme: 'yellow' | 'orange' | 'green' | 'blue';
  items: JourneyItem[];
  status: 'completed' | 'in-progress' | 'upcoming' | 'cancelled';
  progress: number;
}

interface Stats {
  totalJourneys: number;
  completedJourneys: number;
  inProgressJourneys: number;
  upcomingJourneys: number;
  totalItems: number;
  completedItems: number;
}

const Home: React.FC = () => {
  const [journeys, setJourneys] = useState<Journey[]>([]);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const visibleCount = 3;

  const handleAddJourney = (journeyData: Omit<Journey, 'id'>) => {
    if (editingIndex !== null) {
      // 수정 모드
      const updatedJourneys = [...journeys];
      updatedJourneys[editingIndex] = {
        ...journeyData,
        id: journeys[editingIndex].id,
      };
      setJourneys(updatedJourneys);
      setEditingIndex(null);
    } else {
      // 추가 모드
      setJourneys([...journeys, { ...journeyData, id: Date.now() }]);
    }
    setShowForm(false);
  };

  const handleEditJourney = (index: number) => {
    setEditingIndex(index);
    setShowForm(true);
  };

  const handleDeleteJourney = (index: number) => {
    if (window.confirm('정말로 이 여정을 삭제하시겠습니까?')) {
      setJourneys(journeys.filter((_, i) => i !== index));
    }
  };

  const displayedJourneys = isExpanded
    ? journeys
    : journeys.slice(0, visibleCount);

  const getStats = (): Stats => {
    const totalItems = journeys.reduce(
      (acc, journey) => acc + journey.items.length,
      0,
    );
    const completedItems = journeys.reduce(
      (acc, journey) =>
        acc + journey.items.filter((item) => item.completed).length,
      0,
    );

    return {
      totalJourneys: journeys.length,
      completedJourneys: journeys.filter((j) => j.status === 'completed')
        .length,
      inProgressJourneys: journeys.filter((j) => j.status === 'in-progress')
        .length,
      upcomingJourneys: journeys.filter((j) => j.status === 'upcoming').length,
      totalItems,
      completedItems,
    };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">온</span>
            </div>
            <span className="font-medium">온픈</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">데모 사용자</span>
            <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* 메인 컨텐츠 */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 환영 메시지 */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">✨</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            안녕하세요, 데모 사용자님! 👋
          </h1>
          <p className="text-gray-600 mb-4">
            나만의 여정을 계획하고 관리해보세요. 목표를 설정하고 단계별로 달성해
            나가세요.
          </p>
          {journeys.length === 0 ? (
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              <Plus className="w-4 h-4" />첫 번째 여정 시작하기
            </button>
          ) : (
            <button className="text-blue-500 hover:underline text-sm">
              데모 모드 • 모든 기능을 자유롭게 체험해보세요!
            </button>
          )}
        </div>

        {/* 통계 대시보드 */}
        {journeys.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
              <div className="text-2xl font-bold text-blue-600">
                {stats.totalJourneys}
              </div>
              <div className="text-sm text-gray-600">총 여정</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
              <div className="text-2xl font-bold text-green-600">
                {stats.completedJourneys}
              </div>
              <div className="text-sm text-gray-600">완료</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
              <div className="text-2xl font-bold text-orange-600">
                {stats.inProgressJourneys}
              </div>
              <div className="text-sm text-gray-600">진행 중</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
              <div className="text-2xl font-bold text-gray-600">
                {stats.upcomingJourneys}
              </div>
              <div className="text-sm text-gray-600">예정</div>
            </div>
          </div>
        )}

        {/* 여정 목록 */}
        {journeys.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  나의 여정 목록
                </h2>
                <p className="text-sm text-gray-600">
                  {journeys.length}개의 여정을 관리하고 있습니다
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  여정 추가
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">
                    {displayedJourneys.length}
                  </span>
                  <span className="text-sm text-gray-500">
                    / {journeys.length}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {displayedJourneys.map((journey, index) => (
                <div key={journey.id} className="relative group">
                  <JourneySimple
                    title={journey.title}
                    subtitle={journey.subtitle}
                    badge={journey.badge}
                    items={journey.items}
                    theme={journey.theme}
                    index={index}
                    status={journey.status}
                    progress={journey.progress}
                  />
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <button
                      onClick={() => handleEditJourney(index)}
                      className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 shadow-sm"
                    >
                      <Edit3 className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDeleteJourney(index)}
                      className="p-2 bg-white border border-red-300 rounded-lg hover:bg-red-50 shadow-sm"
                    >
                      <X className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 더보기/접기 버튼 */}
            {journeys.length > visibleCount && (
              <div className="text-center mb-12">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {isExpanded ? (
                    <>
                      <span>접기</span>
                      <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>
                        더 보기 ({journeys.length - visibleCount}개 더)
                      </span>
                      <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}

            {/* 하단 통계 */}
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-gray-900">
                  {stats.completedJourneys}
                </div>
                <div className="text-sm text-gray-600">완료된 여정</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600">
                  {stats.inProgressJourneys}
                </div>
                <div className="text-sm text-gray-600">진행 중</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">
                  {stats.completedItems}
                </div>
                <div className="text-sm text-gray-600">완료된 할일</div>
              </div>
            </div>
          </>
        )}

        {/* 빈 상태 */}
        {journeys.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              아직 여정이 없습니다
            </h3>
            <p className="text-gray-600 mb-6">
              첫 번째 여정을 만들어 목표 달성을 시작해보세요!
            </p>
          </div>
        )}
      </div>

      {/* 여정 입력/수정 폼 */}
      {showForm && (
        <JourneyForm
          onSubmit={handleAddJourney}
          onCancel={() => {
            setShowForm(false);
            setEditingIndex(null);
          }}
          initialData={editingIndex !== null ? journeys[editingIndex] : null}
        />
      )}
    </div>
  );
};

export default Home;
