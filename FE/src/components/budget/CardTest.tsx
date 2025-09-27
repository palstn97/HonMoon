import { useState, useEffect } from 'react';
import { getRecommendedCards } from '../../api/cardApi';

const CardRecommend = () => {
  // 임시 상태 관리 (실제 프로젝트에서는 zustand store 사용)
  const [recommendedCards, setRecommendedCards] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 컴포넌트 마운트 시 카드 추천 데이터 로드
  useEffect(() => {
    const fetchRecommendedCards = async () => {
      try {
        setIsLoading(true);
        setError(null);
        // 실제 API 호출
        const data = await getRecommendedCards();
        setRecommendedCards(data);
        setIsLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : '카드 추천을 불러오는데 실패했습니다');
        setIsLoading(false);
      }
    };

    fetchRecommendedCards();
  }, []);

  // 문자열 파싱 함수 (카드명과 혜택 분리)
  const parseCardData = (cardString: string) => {
    const parts = cardString.split(' - ');
    return {
      name: parts[0] || cardString,
      benefit: parts[1] || ''
    };
  };

  // 카드별 스타일 정의
  const cardStyles = [
    {
      gradient: 'bg-gradient-to-br from-yellow-100 via-yellow-200 to-yellow-300',
      pattern: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)',
      textColor: 'text-gray-800',
      tag: 'new',
      logo: 'SELECT ALL'
    },
    {
      gradient: 'bg-gradient-to-br from-gray-300 to-gray-500',
      pattern: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.2) 20%, transparent 20%)',
      textColor: 'text-white',
      tag: 'new',
      logo: 'SELECT ON'
    },
    {
      gradient: 'bg-gradient-to-br from-gray-800 to-black',
      pattern: 'none',
      textColor: 'text-white',
      tag: 'new',
      logo: 'STARBUCKS'
    },
    {
      gradient: 'bg-gradient-to-br from-blue-400 via-pink-300 to-pink-400',
      pattern: 'none',
      textColor: 'text-white',
      tag: 'hot',
      logo: 'monimo'
    },
    {
      gradient: 'bg-gradient-to-br from-pink-200 via-pink-300 to-pink-400',
      pattern: 'none',
      textColor: 'text-white',
      tag: '개시력',
      logo: 'taptap'
    }
  ];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">카드 추천을 불러오는 중...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-500">에러: {error}</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      {/* 헤더 */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">추천 카드</h2>
        <p className="text-gray-600">당신에게 맞는 카드를 추천해드립니다</p>
      </div>

      {/* 카드 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {recommendedCards.map((cardString, index) => {
          const cardData = parseCardData(cardString);
          const style = cardStyles[index % cardStyles.length];
          
          return (
            <div key={index} className="flex flex-col">
              {/* 카드 */}
              <div className={`
                relative w-full aspect-[3/5] rounded-2xl p-4 shadow-lg hover:shadow-xl 
                transition-all duration-300 cursor-pointer hover:scale-105
                ${style.gradient}
              `}>
                {/* 배경 패턴 */}
                {style.pattern !== 'none' && (
                  <div 
                    className="absolute inset-0 rounded-2xl opacity-30"
                    style={{ backgroundImage: style.pattern }}
                  />
                )}

                {/* 태그 */}
                <div className="absolute top-3 right-3">
                  <span className="bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {style.tag}
                  </span>
                </div>

                {/* 카드 회사 로고 */}
                <div className="absolute top-3 left-3">
                  <div className={`text-xs font-bold ${style.textColor} opacity-80`}>
                    Samsung Card
                  </div>
                </div>

                {/* 칩 */}
                <div className="absolute top-12 left-4">
                  <div className="w-8 h-6 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-sm opacity-90"></div>
                </div>

                {/* 카드 중앙 로고/패턴 */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {index === 0 && (
                    <div className="text-4xl font-bold text-gray-700 opacity-20">
                      SELECT<br/>ALL
                    </div>
                  )}
                  {index === 1 && (
                    <div className="text-2xl font-bold text-white opacity-30">
                      SELECT<br/>ON
                    </div>
                  )}
                  {index === 2 && (
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">★</span>
                      </div>
                    </div>
                  )}
                  {index === 3 && (
                    <div className="text-white text-lg font-bold opacity-40">
                      monimo
                    </div>
                  )}
                  {index === 4 && (
                    <div className="text-white text-lg font-bold opacity-40">
                      taptap
                    </div>
                  )}
                </div>

                {/* 카드번호 영역 */}
                <div className="absolute bottom-8 left-4">
                  <div className={`text-xs ${style.textColor} opacity-60 font-mono`}>
                    •••• •••• •••• ••••
                  </div>
                </div>

                {/* 카드명 */}
                <div className="absolute bottom-3 left-4 right-4">
                  <div className={`text-xs font-bold ${style.textColor} truncate`}>
                    {style.logo}
                  </div>
                </div>
              </div>

              {/* 카드 정보 */}
              <div className="mt-3">
                <h4 className="font-bold text-gray-900 text-sm mb-1 line-clamp-2">
                  {cardData.name}
                </h4>
                {cardData.benefit && (
                  <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
                    {cardData.benefit}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 더보기 버튼 */}
      {recommendedCards.length > 0 && (
        <div className="text-center mt-8">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            더 많은 카드 보기
          </button>
        </div>
      )}
    </div>
  );
};

export default CardRecommend;