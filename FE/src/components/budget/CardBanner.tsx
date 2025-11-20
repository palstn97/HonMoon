import React from 'react';

// 배너 Props 타입 정의
interface CardBannerProps {
  onNavigate?: () => void; // 카드 추천 페이지로 이동하는 함수 (필수)
}

const CardBanner: React.FC<CardBannerProps> = ({ onNavigate }) => {
  const [currentSlide, setCurrentSlide] = React.useState(0);

  // 배너 데이터 (여러 슬라이드가 필요한 경우)
  const bannerData = [
    {
      title: '내가 선택한 생활비에',
      subtitle: '매달 10% 할인',
      description: '선택이 곧 혜택',
      cardName: '삼성 ID SELECT ALL 카드',
      discount: '10%',
    },
    {
      title: '웨딩 준비에 필요한',
      subtitle: '모든 혜택을 한번에',
      description: '웨딩 전용 혜택',
      cardName: '웨딩 스페셜 카드',
      discount: '15%',
    },
    {
      title: '허니문 여행까지',
      subtitle: '완벽한 혜택 제공',
      description: '여행 & 쇼핑 혜택',
      cardName: '트래블 리워드 카드',
      discount: '12%',
    },
  ];

  // 자동 슬라이드
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerData.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [bannerData.length]);

  const currentBanner = bannerData[currentSlide];

  const handleBannerClick = () => {
    if (onNavigate) {
      onNavigate();
    } else {
      console.log(
        'CardRecommend 페이지로 이동하려면 onNavigate prop을 전달해주세요',
      );
    }
  };

  return (
    <div style={{ maxWidth: '1142px', margin: '0 auto', padding: '0 24px' }}>
      <div
        onClick={handleBannerClick}
        className="relative w-full h-64 bg-gradient-to-br from-purple-500 via-purple-600 to-blue-500 rounded-2xl overflow-hidden cursor-pointer group transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl"
      >
        {/* 배경 패턴 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-8 right-8 w-32 h-32 bg-white rounded-full opacity-20"></div>
          <div className="absolute top-16 right-16 w-24 h-24 bg-white rounded-full opacity-15"></div>
          <div className="absolute bottom-8 right-12 w-40 h-40 bg-white rounded-full opacity-10"></div>
        </div>

        {/* WiFi 아이콘 */}
        <div className="absolute top-6 right-20">
          <div className="relative">
            <svg
              width="60"
              height="48"
              viewBox="0 0 60 48"
              fill="none"
              className="opacity-30"
            >
              <path
                d="M30 12C37.18 12 43.92 14.64 49.2 19.2L52.8 15.6C46.32 10.32 38.52 7.2 30 7.2C21.48 7.2 13.68 10.32 7.2 15.6L10.8 19.2C16.08 14.64 22.82 12 30 12Z"
                fill="white"
              />
              <path
                d="M30 20.4C34.44 20.4 38.64 22.08 41.76 25.2L45.36 21.6C41.16 17.4 35.88 15 30 15C24.12 15 18.84 17.4 14.64 21.6L18.24 25.2C21.36 22.08 25.56 20.4 30 20.4Z"
                fill="white"
              />
              <path
                d="M30 28.8C32.04 28.8 33.96 29.52 35.4 30.96L39 27.36C36.48 24.84 33.36 23.4 30 23.4C26.64 23.4 23.52 24.84 21 27.36L24.6 30.96C26.04 29.52 27.96 28.8 30 28.8Z"
                fill="white"
              />
              <circle cx="30" cy="36" r="4.8" fill="white" />
            </svg>
          </div>
        </div>

        {/* 메인 콘텐츠 */}
        <div className="relative z-10 h-full flex items-center">
          <div className="flex justify-between items-center w-full px-8">
            {/* 왼쪽 텍스트 영역 */}
            <div className="text-white">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 leading-tight">
                {currentBanner.title}
              </h2>
              <h3 className="text-xl md:text-2xl font-bold mb-4 leading-tight">
                {currentBanner.subtitle}
              </h3>
              <div className="space-y-1">
                <p className="text-sm opacity-90">{currentBanner.description}</p>
                <p className="text-sm font-medium">{currentBanner.cardName}</p>
              </div>
            </div>

            {/* 오른쪽 카드 및 할인 영역 */}
            <div className="relative flex-shrink-0">
              {/* 백그라운드 카드 */}
              <div className="relative">
                <div className="absolute top-4 left-4 w-48 h-30 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg opacity-80 transform rotate-12"></div>

                <div className="relative w-48 h-30 bg-white rounded-lg shadow-lg overflow-hidden transform -rotate-6">
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-8">
                      <div className="w-8 h-6 bg-gray-300 rounded"></div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500">SELECT ALL</div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="w-32 h-2 bg-gray-200 rounded"></div>
                      <div className="w-24 h-2 bg-gray-200 rounded"></div>
                      <div className="w-28 h-2 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 right-0 w-12 h-8 bg-gray-400 rounded-tl-lg"></div>
                </div>
              </div>

              {/* 할인 태그 */}
              <div className="absolute -top-2 -right-6 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-lg shadow-lg transform rotate-12">
                {currentBanner.discount}
              </div>

              {/* 가방 아이콘 */}
              <div className="absolute -bottom-8 -left-8">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-lg shadow-lg">
                  <div className="w-full h-full flex items-center justify-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M19 7H16V6C16 4.34 14.66 3 13 3H11C9.34 3 8 4.34 8 6V7H5C4.45 7 4 7.45 4 8V19C4 20.1 4.9 21 6 21H18C19.1 21 20 20.1 20 19V8C20 7.45 19.55 7 19 7ZM10 6C10 5.45 10.45 5 11 5H13C13.55 5 14 5.45 14 6V7H10V6ZM18 19H6V9H8V10C8 10.55 8.45 11 9 11C9.55 11 10 10.55 10 10V9H14V10C14 10.55 14.45 11 15 11C15.55 11 16 10.55 16 10V9H18V19Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 슬라이드 인디케이터 */}
        <div className="absolute bottom-4 left-8 flex space-x-2">
          {bannerData.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentSlide(index);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white' : 'bg-white/40'
              }`}
            />
          ))}
        </div>

        {/* 호버 시 화살표 */}
        <div className="absolute right-6 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="text-white"
          >
            <path
              d="M8 5L15 12L8 19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default CardBanner;
