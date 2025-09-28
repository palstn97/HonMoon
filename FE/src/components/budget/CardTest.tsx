import { useState } from 'react';

const CardRecommend = () => {
  const [showCards, setShowCards] = useState(false); // 버튼 클릭 여부

  // ✅ 하드코딩된 mock 데이터
  const recommendedCards: string[] = [
    '신한카드 웨딩 & 신혼생활.ZIP - 스드메, 웨딩홀, 예물, 예복 등 제휴사 5% 청구 할인',
    '삼성카드 & Mileage Platinum (스카이패스) - 전 가맹점 1,000원당 1마일리지 적립, 고액 결제 유리',
    '현대카드 the Green - 여행·호텔·면세점 혜택, 신혼여행 특화',
    '백화점 웨딩 마일리지 제휴카드 - 혼수·가구·예물 구매 시 웨딩 마일리지 적립 및 할인',
    '하나카드 NEW 렌탈 플러스 - 혼수 가전·렌탈 결제 혜택, 생활 필수 업종 할인'
  ];

  const parseCardData = (cardString: string) => {
    const parts = cardString.split(' - ');
    return {
      name: parts[0] || cardString,
      benefit: parts[1] || ''
    };
  };

  const cardStyles = [
    {
      gradient: 'bg-gradient-to-br from-yellow-100 via-yellow-200 to-yellow-300',
      pattern:
        'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)',
      textColor: 'text-gray-800',
      tag: 'new',
      logo: 'Wedding'
    },
    {
      gradient: 'bg-gradient-to-br from-gray-300 to-gray-500',
      pattern:
        'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.2) 20%, transparent 20%)',
      textColor: 'text-white',
      tag: '추천',
      logo: 'SkyPass'
    },
    {
      gradient: 'bg-gradient-to-br from-gray-800 to-black',
      pattern: 'none',
      textColor: 'text-white',
      tag: 'hot',
      logo: 'Hyundai'
    },
    {
      gradient: 'bg-gradient-to-br from-blue-400 via-pink-300 to-pink-400',
      pattern: 'none',
      textColor: 'text-white',
      tag: 'new',
      logo: 'Dept Store'
    },
    {
      gradient: 'bg-gradient-to-br from-pink-200 via-pink-300 to-pink-400',
      pattern: 'none',
      textColor: 'text-white',
      tag: 'best',
      logo: 'Hana'
    }
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      {/* 카드 박스 */}
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg p-8">
        {/* 헤더 */}
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">추천 카드</h2>
          <p className="text-gray-600">결혼 준비에 맞는 카드를 추천해드립니다</p>
        </div>

        {/* 카드 추천 버튼 or 카드 목록 */}
        {!showCards ? (
          <div className="text-center">
            <button
              onClick={() => setShowCards(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow"
            >
              카드 추천 보기
            </button>
          </div>
        ) : (
          <>
            {/* 카드 목록 */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {recommendedCards.map((cardString, index) => {
                const cardData = parseCardData(cardString);
                const style = cardStyles[index % cardStyles.length];

                return (
                  <div key={index} className="flex flex-col">
                    <div
                      className={`
                        relative w-full aspect-[3/5] rounded-2xl p-4 shadow-lg hover:shadow-xl 
                        transition-all duration-300 cursor-pointer hover:scale-105
                        ${style.gradient}
                      `}
                    >
                      {style.pattern !== 'none' && (
                        <div
                          className="absolute inset-0 rounded-2xl opacity-30"
                          style={{ backgroundImage: style.pattern }}
                        />
                      )}
                      <div className="absolute top-3 right-3">
                        <span className="bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                          {style.tag}
                        </span>
                      </div>
                      <div className="absolute top-3 left-3">
                        <div
                          className={`text-xs font-bold ${style.textColor} opacity-80`}
                        >
                          Wedding Card
                        </div>
                      </div>
                      <div className="absolute bottom-3 left-4 right-4">
                        <div
                          className={`text-xs font-bold ${style.textColor} truncate`}
                        >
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

            {/* 닫기 버튼 */}
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowCards(false)}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                닫기
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CardRecommend;
