import React from 'react';

// DB에서 받아올 카드 데이터 타입 정의
interface UserCardData {
  id: number;
  bankName: string;
  cardName: string;
  cardImage?: string;
  monthlySpent: number;
  expiryDate: string;
  cardType: 'credit' | 'debit' | 'check';
  isActive: boolean;
  addedDate: string;
}

// 카드 아이템 Props 타입
interface CardItemProps {
  card: UserCardData;
  onCardClick?: (card: UserCardData) => void;
}

// 메인 컴포넌트 Props 타입
interface CardListsProps {
  cards?: UserCardData[];
  title?: string;
  showAddButton?: boolean;
  maxItems?: number;
  onAddCard?: () => void;
  onCardClick?: (card: UserCardData) => void;
  className?: string;
}

const CardItem: React.FC<CardItemProps> = ({ card, onCardClick }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getMonth() + 1}월 지출`;
  };

  return (
    <div 
      className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors cursor-pointer"
      onClick={() => onCardClick?.(card)}
    >
      {/* 카드 이미지 */}
      <div className="w-16 h-10 bg-gray-100 rounded-md flex items-center justify-center overflow-hidden flex-shrink-0">
        {card.cardImage ? (
          <img src={card.cardImage} alt={card.cardName} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 rounded-md flex items-center justify-center">
            <span className="text-white text-xs font-bold">{card.bankName.slice(0, 2)}</span>
          </div>
        )}
      </div>

      {/* 카드 정보 */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 text-base mb-1">{card.cardName}</h3>
        <p className="text-sm text-gray-500">{formatDate(card.addedDate)}</p>
      </div>

      {/* 지출 금액 */}
      <div className="text-right flex-shrink-0">
        <p className="font-bold text-lg text-blue-600">₩{card.monthlySpent.toLocaleString()}</p>
      </div>
    </div>
  );
};

const CardLists: React.FC<CardListsProps> = ({
  cards = [],
  title = "내 결제 카드",
  showAddButton = false,
  maxItems = 10,
  onAddCard,
  onCardClick,
  className = ""
}) => {
  const [loading, setLoading] = React.useState(true);
  const [cardData, setCardData] = React.useState<UserCardData[]>([]);

  // DB에서 카드 데이터 로드 또는 props로 받은 데이터 사용
  React.useEffect(() => {
    const fetchCards = async () => {
      if (cards.length > 0) {
        setCardData(cards.slice(0, maxItems));
        setLoading(false);
      } else {
        try {
          // TODO: 실제 API 엔드포인트로 교체
          // const response = await fetch('/api/user/cards');
          // const data = await response.json();
          // setCardData(data.slice(0, maxItems));
          
          // 임시 데이터 (API 연결 전까지)
          setTimeout(() => {
            const mockData: UserCardData[] = [
              {
                id: 1,
                bankName: '신한카드',
                cardName: '신한카드 Love',
                monthlySpent: 0,
                expiryDate: '12/26',
                cardType: 'credit',
                isActive: true,
                addedDate: '2024-09-15'
              },
              {
                id: 2,
                bankName: 'KB국민',
                cardName: 'KB국민 nori 체크카드',
                monthlySpent: 34700,
                expiryDate: '08/27',
                cardType: 'debit',
                isActive: true,
                addedDate: '2024-09-10'
              },
              {
                id: 3,
                bankName: '삼성카드',
                cardName: '삼성카드 2 V2',
                monthlySpent: 0,
                expiryDate: '03/28',
                cardType: 'credit',
                isActive: true,
                addedDate: '2024-09-05'
              }
            ];
            setCardData(mockData.slice(0, maxItems));
            setLoading(false);
          }, 500);
        } catch (error) {
          console.error('카드 데이터 로드 실패:', error);
          setCardData([]);
          setLoading(false);
        }
      }
    };

    if (cardData.length === 0) {
      fetchCards();
    }
  }, [maxItems]);

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-100 ${className}`}>
      {/* 헤더 */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          {showAddButton && (
            <button
              onClick={onAddCard}
              className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
            >
              + 카드 추가
            </button>
          )}
        </div>
      </div>

      {/* 카드 목록 */}
      <div className="divide-y divide-gray-100">
        {loading ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          </div>
        ) : cardData.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="mb-2">등록된 카드가 없습니다.</p>
            {showAddButton && (
              <button
                onClick={onAddCard}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                첫 카드를 추가해보세요
              </button>
            )}
          </div>
        ) : (
          cardData.map((card) => (
            <CardItem
              key={card.id}
              card={card}
              onCardClick={onCardClick}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CardLists;