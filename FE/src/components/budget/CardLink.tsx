import React, { useState, useEffect } from 'react';
import { linkCard } from '../../api/cardApi';
import { Plus, CreditCard, Wifi } from 'lucide-react';

interface LinkedCard {
  cardNo: string;
  cvc: number;
  cardIssuerName: string;
  cardName: string;
  id?: string;
}

const CardLink = () => {
  const [linkedCards, setLinkedCards] = useState<LinkedCard[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // 새 카드 추가 폼 상태
  const [newCard, setNewCard] = useState({
    cardNo: '',
    cvc: '',
    cardIssuerName: '',
    cardName: ''
  });

  // 임시 연동된 카드들 (실제로는 GET API로 받아와야 함)
  useEffect(() => {
    // 초기 연동된 카드들 시뮬레이션
    setLinkedCards([
      {
        cardNo: "1234-5678-****-****",
        cvc: 123,
        cardIssuerName: "KB국민카드",
        cardName: "KB국민 리브 Next 카드",
        id: "1"
      }
    ]);
  }, []);

  // 카드 번호 마스킹
  const maskCardNumber = (cardNo: string) => {
    if (cardNo.length >= 16) {
      return cardNo.substring(0, 4) + '-' + cardNo.substring(4, 8) + '-****-****';
    }
    return cardNo;
  };

  // 카드 회사별 색상 및 스타일
  const getCardStyle = (issuer: string) => {
    const issuerLower = issuer.toLowerCase();
    
    if (issuerLower.includes('kb') || issuerLower.includes('국민')) {
      return {
        gradient: 'bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500',
        textColor: 'text-white',
        logo: 'KB'
      };
    } else if (issuerLower.includes('신한')) {
      return {
        gradient: 'bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800',
        textColor: 'text-white',
        logo: 'SHINHAN'
      };
    } else if (issuerLower.includes('삼성')) {
      return {
        gradient: 'bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600',
        textColor: 'text-white',
        logo: 'SAMSUNG'
      };
    } else if (issuerLower.includes('현대')) {
      return {
        gradient: 'bg-gradient-to-br from-gray-700 via-gray-800 to-black',
        textColor: 'text-white',
        logo: 'HYUNDAI'
      };
    } else {
      return {
        gradient: 'bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800',
        textColor: 'text-white',
        logo: 'CARD'
      };
    }
  };

  // 카드 추가 핸들러
  const handleAddCard = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const cardData = {
        cardNo: newCard.cardNo,
        cvc: parseInt(newCard.cvc),
        cardIssuerName: newCard.cardIssuerName,
        cardName: newCard.cardName
      };

      await linkCard(cardData);
      
      // 성공 시 카드 목록에 추가
      const maskedCard = {
        ...cardData,
        cardNo: maskCardNumber(cardData.cardNo),
        id: Date.now().toString()
      };
      
      setLinkedCards(prev => [...prev, maskedCard]);
      setNewCard({ cardNo: '', cvc: '', cardIssuerName: '', cardName: '' });
      setShowAddForm(false);
      setIsLoading(false);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : '카드 연동에 실패했습니다');
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">연동된 카드</h2>
          <p className="text-gray-600">등록된 카드를 관리하세요</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          카드 추가
        </button>
      </div>

      {/* 에러 메시지 */}
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {/* 카드 목록 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {linkedCards.map((card) => {
          const style = getCardStyle(card.cardIssuerName);
          
          return (
            <div key={card.id} className="relative">
              {/* 실제 카드 디자인 */}
              <div className={`
                w-full h-56 rounded-2xl p-6 shadow-xl transform transition-all duration-300 hover:scale-105
                ${style.gradient}
                relative overflow-hidden
              `}>
                {/* 배경 패턴 */}
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12"></div>
                </div>

                {/* 카드 발급사 로고 */}
                <div className="absolute top-4 left-4">
                  <div className={`text-sm font-bold ${style.textColor} opacity-90`}>
                    {style.logo}
                  </div>
                </div>

                {/* 무선 결제 아이콘 */}
                <div className="absolute top-4 right-4">
                  <Wifi className={`w-6 h-6 ${style.textColor} opacity-70`} />
                </div>

                {/* 칩 */}
                <div className="absolute top-16 left-6">
                  <div className="w-12 h-9 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg opacity-90"></div>
                </div>

                {/* 카드 번호 */}
                <div className="absolute top-32 left-6">
                  <div className={`text-lg font-mono tracking-wider ${style.textColor}`}>
                    {card.cardNo}
                  </div>
                </div>

                {/* 카드명 및 유효기간 */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className={`text-sm font-semibold ${style.textColor} mb-1 truncate`}>
                    {card.cardName}
                  </div>
                  <div className="flex justify-between items-center">
                    <div className={`text-xs ${style.textColor} opacity-80`}>
                      VALID THRU 12/28
                    </div>
                    <div className={`text-xs ${style.textColor} opacity-80`}>
                      {card.cardIssuerName}
                    </div>
                  </div>
                </div>

                {/* 홀로그램 효과 */}
                <div className="absolute bottom-4 right-6 w-8 h-8 bg-gradient-to-br from-silver to-gray-300 rounded opacity-60"></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 카드 추가 폼 */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">새 카드 추가</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  카드 번호
                </label>
                <input
                  type="text"
                  placeholder="1234567812345678"
                  value={newCard.cardNo}
                  onChange={(e) => setNewCard(prev => ({ ...prev, cardNo: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CVC
                </label>
                <input
                  type="text"
                  placeholder="123"
                  value={newCard.cvc}
                  onChange={(e) => setNewCard(prev => ({ ...prev, cvc: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  카드 발급사
                </label>
                <input
                  type="text"
                  placeholder="KB국민카드"
                  value={newCard.cardIssuerName}
                  onChange={(e) => setNewCard(prev => ({ ...prev, cardIssuerName: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  카드명
                </label>
                <input
                  type="text"
                  placeholder="KB국민 리브 Next 카드"
                  value={newCard.cardName}
                  onChange={(e) => setNewCard(prev => ({ ...prev, cardName: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={handleAddCard}
                  disabled={isLoading}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {isLoading ? '추가 중...' : '카드 추가'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CardLink;