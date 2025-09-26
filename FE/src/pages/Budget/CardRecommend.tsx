// src/pages/CardRecommendation/CardRecommendation.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CardItem from '../../components/budget/CardItem';
import CardDetailModal from '../../components/budget/CardDetailModal';
import { useCardStore } from '../../store/cardSotre'; // 함수이므로 import
import type { RecommendedCard } from '../../types/card'; // 타입이므로 import type

export default function CardRecommendation() {
  const navigate = useNavigate();
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedCard, setSelectedCard] = useState<RecommendedCard | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
  // Budget.tsx와 완전히 동일한 패턴
  const { loading, recommendations, actions } = useCardStore();

  // Budget.tsx와 동일한 초기화 로직
  useEffect(() => {
    const initializeCardData = async () => {
      if (!isInitialized) {
        try {
          await actions.initialize();
          setIsInitialized(true);
        } catch (error) {
          console.error('카드 데이터 초기화 실패:', error);
        }
      }
    };

    initializeCardData();
  }, [isInitialized, actions]);

  // Budget.tsx와 동일한 재시도 로직
  const handleRetry = async () => {
    setIsInitialized(false);
    actions.clearError();
    try {
      await actions.initialize();
      setIsInitialized(true);
    } catch (error) {
      console.error('재시도 실패:', error);
    }
  };

  // 카드 상세보기
  const handleViewDetails = (card: RecommendedCard) => {
    setSelectedCard(card);
    setIsDetailModalOpen(true);
  };

  // 지갑에 카드 추가
  const handleAddToWallet = async (cardId: string) => {
    try {
      await actions.addToWallet(cardId);
      // 성공 피드백 (토스트 메시지 등)
      alert('카드가 지갑에 추가되었습니다!');
    } catch (error) {
      console.error('카드 추가 실패:', error);
    }
  };

  // Budget.tsx와 동일한 로딩 처리
  if (loading.isLoading && !isInitialized) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
              <p className="text-gray-600">카드 추천 데이터를 불러오는 중...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Budget.tsx와 동일한 에러 처리
  if (loading.error && !isInitialized) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="text-red-400 text-2xl mb-4">⚠️</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">데이터 로드 실패</h3>
              <p className="text-gray-600 mb-4">{loading.error}</p>
              <button
                onClick={handleRetry}
                className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 font-medium transition-colors"
              >
                다시 시도
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* 페이지 헤더 - Budget.tsx와 동일한 구조 */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/budget')}
                className="text-gray-600 hover:text-gray-800 transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">카드 추천</h1>
                <p className="text-gray-600">당신에게 맞는 최적의 카드를 찾아보세요</p>
              </div>
            </div>
            
            {/* Budget.tsx와 동일한 새로고침 버튼 */}
            <button
              onClick={handleRetry}
              disabled={loading.isLoading}
              className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                className={loading.isLoading ? 'animate-spin' : ''}
              >
                <path 
                  d="M23 4v6h-6M1 20v-6h6m5 2a8 8 0 0 1-7-4 8 8 0 0 1 14-8" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
              새로고침
            </button>
          </div>
          
          {/* Budget.tsx와 동일한 부분 에러 알림 */}
          {loading.error && isInitialized && (
            <div className="mt-4 bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-orange-500">
                  <path 
                    d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" 
                    stroke="currentColor" 
                    strokeWidth="2"
                  />
                  <line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2"/>
                  <line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span className="text-orange-700 text-sm font-medium">
                  일부 데이터를 불러오는데 문제가 있습니다: {loading.error}
                </span>
                <button
                  onClick={() => actions.clearError()}
                  className="text-orange-700 hover:text-orange-800 ml-auto"
                >
                  ✕
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 추천 카드 목록 */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6">추천 카드</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((card) => (
              <CardItem
                key={card.id}
                card={card}
                onViewDetails={handleViewDetails}
                onAddToWallet={handleAddToWallet}
              />
            ))}
          </div>

          {/* 빈 상태 처리 */}
          {recommendations.length === 0 && isInitialized && (
            <div className="text-center py-12 text-gray-500">
              <p className="mb-4">현재 추천할 수 있는 카드가 없습니다.</p>
              <button
                onClick={handleRetry}
                className="text-purple-600 hover:text-purple-700 font-medium"
              >
                다시 확인해보세요
              </button>
            </div>
          )}
        </div>

        {/* 카드 상세 모달 */}
        <CardDetailModal
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedCard(null);
          }}
          card={selectedCard}
          onAddToWallet={handleAddToWallet}
        />
      </div>
    </div>
  );
}