import React from 'react';

// DB에서 받아올 카드 데이터 타입 정의
interface RecommendedCardData {
  id: number;
  bankName: string;
  cardName: string;
  cardImage: string;
  discountRate: number;
  category: string;
  monthlyLimit: number;
  annualFee: number;
  benefits: string[];
  isRecommended: boolean;
  matchScore: number; // 사용자와의 매칭 점수 (0-100)
}

// 카드 아이템 Props 타입
interface CardItemProps {
  card: RecommendedCardData;
  onViewDetails: (card: RecommendedCardData) => void;
  onAddToWallet: (cardId: number) => void;
}

// 모달 Props 타입
interface CardDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  card: RecommendedCardData | null;
  onAddToWallet: (cardId: number) => void;
}

const CardItem: React.FC<CardItemProps> = ({ card, onViewDetails, onAddToWallet }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getScoreText = (score: number) => {
    if (score >= 80) return '매우 추천';
    if (score >= 60) return '추천';
    return '보통';
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-10 bg-gray-100 rounded-md flex items-center justify-center overflow-hidden">
            {card.cardImage ? (
              <img src={card.cardImage} alt={card.cardName} className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl">💳</span>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{card.cardName}</h3>
            <p className="text-sm text-gray-600">{card.bankName}</p>
            <p className="text-sm text-blue-600">{card.category} {card.discountRate}% 할인</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {card.isRecommended && (
            <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full font-medium">
              추천
            </span>
          )}
          <div className={`${getScoreColor(card.matchScore)} text-xs px-2 py-1 rounded-full font-medium`}>
            {getScoreText(card.matchScore)}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
          <span>매칭 점수</span>
          <span className="font-medium">{card.matchScore}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              card.matchScore >= 80 ? 'bg-green-500' : 
              card.matchScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${card.matchScore}%` }}
          />
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">월 한도액</span>
          <span className="font-medium">₩{card.monthlyLimit.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">연회비</span>
          <span className="font-medium">
            {card.annualFee === 0 ? '무료' : `₩${card.annualFee.toLocaleString()}`}
          </span>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">주요 혜택</p>
        <div className="flex flex-wrap gap-1">
          {card.benefits.slice(0, 3).map((benefit, index) => (
            <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
              {benefit}
            </span>
          ))}
          {card.benefits.length > 3 && (
            <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
              +{card.benefits.length - 3}개 더
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onViewDetails(card)}
          className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 font-medium"
        >
          자세히 보기
        </button>
        <button
          onClick={() => onAddToWallet(card.id)}
          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium"
        >
          지갑에 추가
        </button>
      </div>
    </div>
  );
};

const CardDetailModal: React.FC<CardDetailModalProps> = ({ isOpen, onClose, card, onAddToWallet }) => {
  if (!isOpen || !card) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">카드 상세정보</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="text-center mb-6">
          <div className="w-20 h-12 bg-gray-100 rounded-md flex items-center justify-center mx-auto mb-3">
            {card.cardImage ? (
              <img src={card.cardImage} alt={card.cardName} className="w-full h-full object-cover rounded-md" />
            ) : (
              <span className="text-3xl">💳</span>
            )}
          </div>
          <h4 className="font-bold text-lg text-gray-900">{card.cardName}</h4>
          <p className="text-gray-600">{card.bankName}</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h5 className="font-semibold text-gray-900 mb-2">할인 혜택</h5>
            <p className="text-blue-600 font-medium">{card.category} {card.discountRate}% 할인</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h5 className="font-semibold text-gray-900 mb-2">카드 정보</h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">월 한도액</span>
                <span>₩{card.monthlyLimit.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">연회비</span>
                <span>{card.annualFee === 0 ? '무료' : `₩${card.annualFee.toLocaleString()}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">매칭 점수</span>
                <span className="font-medium">{card.matchScore}%</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h5 className="font-semibold text-gray-900 mb-2">모든 혜택</h5>
            <div className="space-y-1">
              {card.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  <span className="text-sm text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 font-medium"
          >
            닫기
          </button>
          <button
            onClick={() => {
              onAddToWallet(card.id);
              onClose();
            }}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium"
          >
            지갑에 추가
        </button>
        </div>
      </div>
    </div>
  );
};

const CardRecommend: React.FC = () => {
  const [cards, setCards] = React.useState<RecommendedCardData[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [selectedCard, setSelectedCard] = React.useState<RecommendedCardData | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState<boolean>(false);
  const [filterCategory, setFilterCategory] = React.useState<string>('all');

  // DB에서 추천 카드 데이터 로드
  React.useEffect(() => {
    const fetchRecommendedCards = async () => {
      try {
        // TODO: 실제 API 엔드포인트로 교체
        // const response = await fetch('/api/recommended-cards');
        // const data = await response.json();
        // setCards(data);
        
        // 임시 데이터 (API 연결 전까지)
        setTimeout(() => {
          const mockData: RecommendedCardData[] = [
            {
              id: 1,
              bankName: '신한카드',
              cardName: '신한 웨딩 카드',
              cardImage: '',
              discountRate: 10,
              category: '웨딩홀/스튜디오',
              monthlyLimit: 500000,
              annualFee: 0,
              benefits: ['웨딩홀 10% 할인', '스튜디오 촬영 15% 할인', '드레스 대여 5% 할인', '메이크업 10% 할인', '혼수 쇼핑몰 3% 적립'],
              isRecommended: true,
              matchScore: 95
            },
            {
              id: 2,
              bankName: '국민카드',
              cardName: 'KB 마이웨딩 카드',
              cardImage: '',
              discountRate: 8,
              category: '웨딩 전반',
              monthlyLimit: 300000,
              annualFee: 10000,
              benefits: ['웨딩홀 8% 할인', '허니문 항공료 5% 할인', '웨딩 카 무료 대여', '플라워 10% 할인'],
              isRecommended: true,
              matchScore: 87
            },
            {
              id: 3,
              bankName: '우리카드',
              cardName: '우리 로맨틱 카드',
              cardImage: '',
              discountRate: 12,
              category: '스튜디오/드레스',
              monthlyLimit: 400000,
              annualFee: 15000,
              benefits: ['스튜디오 12% 할인', '드레스 대여 10% 할인', '웨딩 소품 5% 할인'],
              isRecommended: false,
              matchScore: 72
            },
            {
              id: 4,
              bankName: 'BC카드',
              cardName: 'BC 브라이덜 카드',
              cardImage: '',
              discountRate: 6,
              category: '전체',
              monthlyLimit: 200000,
              annualFee: 5000,
              benefits: ['웨딩홀 6% 할인', '메이크업 8% 할인', '허니문 3% 적립', '웨딩 케이크 10% 할인'],
              isRecommended: false,
              matchScore: 65
            }
          ];
          setCards(mockData);
          setLoading(false);
        }, 500);
      } catch (error) {
        console.error('추천 카드 데이터 로드 실패:', error);
        setCards([]);
        setLoading(false);
      }
    };

    fetchRecommendedCards();
  }, []);

  const handleViewDetails = (card: RecommendedCardData) => {
    setSelectedCard(card);
    setIsModalOpen(true);
  };

  const handleAddToWallet = async (cardId: number) => {
    try {
      // TODO: 실제 API 엔드포인트로 교체
      // await fetch('/api/user/wallet/cards', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ cardId })
      // });
      
      // 임시: 성공 메시지
      alert('카드가 지갑에 추가되었습니다!');
    } catch (error) {
      console.error('카드 추가 실패:', error);
      alert('카드 추가에 실패했습니다.');
    }
  };

  const filteredCards = filterCategory === 'all' 
    ? cards 
    : cards.filter(card => card.category.includes(filterCategory));

  const categories = ['all', '웨딩홀', '스튜디오', '드레스', '메이크업'];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">제휴카드 추천</h1>
              <p className="text-gray-600">당신의 예산 계획에 맞는 최적의 카드를 찾아보세요</p>
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilterCategory(category)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  filterCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category === 'all' ? '전체' : category}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredCards.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <p className="text-gray-500">추천할 수 있는 카드가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCards
              .sort((a, b) => b.matchScore - a.matchScore) // 매칭 점수 높은 순으로 정렬
              .map((card) => (
                <CardItem
                  key={card.id}
                  card={card}
                  onViewDetails={handleViewDetails}
                  onAddToWallet={handleAddToWallet}
                />
              ))}
          </div>
        )}
      </div>

      <CardDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        card={selectedCard}
        onAddToWallet={handleAddToWallet}
      />
    </div>
  );
};

export default CardRecommend;