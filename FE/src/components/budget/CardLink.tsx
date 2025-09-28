import { useState } from 'react';
import { Plus, CreditCard, Check, AlertCircle, Wifi, ArrowLeft } from 'lucide-react';
import { linkCard } from '../../api/cardApi'; // ✅ API 불러오기 (경로는 프로젝트 구조 맞게 조정)

interface LinkedCard {
  cardNo: string;
  cvc: number;
  cardIssuerName: string;
  cardName: string;
  id?: string;
}

type ViewState = 'empty' | 'form' | 'list';

const CardLinkManager = () => {
  const [viewState, setViewState] = useState<ViewState>('empty');
  const [linkedCards, setLinkedCards] = useState<LinkedCard[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // 카드 등록 폼 상태
  const [cardData, setCardData] = useState({
    cardNo: '',
    cvc: '',
    cardIssuerName: '',
    cardName: ''
  });

  // 카드 번호 마스킹
  const maskCardNumber = (cardNo: string) => {
    if (cardNo.length >= 16) {
      return cardNo.substring(0, 4) + '-' + cardNo.substring(4, 8) + '-****-****';
    }
    return cardNo;
  };

  // 카드 회사별 스타일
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

  // 입력값 변경 핸들러
  const handleInputChange = (field: string, value: string) => {
    setCardData(prev => ({
      ...prev,
      [field]: value
    }));
    setError(null);
    setSuccess(false);
  };

  // 카드 번호 포맷팅
  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    const limited = cleaned.substring(0, 16);
    return limited.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  // CVC 포맷팅
  const formatCVC = (value: string) => {
    return value.replace(/\D/g, '').substring(0, 3);
  };

  // 폼 유효성 검사
  const isFormValid = () => {
    return (
      cardData.cardNo.replace(/\s/g, '').length === 16 &&
      cardData.cvc.length === 3 &&
      cardData.cardIssuerName.trim() !== '' &&
      cardData.cardName.trim() !== ''
    );
  };

  // 카드 등록 제출 (✅ API 연결 버전)
  const handleSubmit = async () => {
    if (!isFormValid()) {
      setError('모든 필드를 올바르게 입력해주세요.');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      // ✅ 실제 API 호출
      const result = await linkCard({
        cardNo: cardData.cardNo.replace(/\s/g, ''),
        cvc: parseInt(cardData.cvc),
        cardIssuerName: cardData.cardIssuerName.trim(),
        cardName: cardData.cardName.trim(),
      });

      console.log('카드 연동 응답:', result); // 응답 확인용

      const newCard: LinkedCard = {
        cardNo: maskCardNumber(cardData.cardNo.replace(/\s/g, '')),
        cvc: parseInt(cardData.cvc),
        cardIssuerName: cardData.cardIssuerName.trim(),
        cardName: cardData.cardName.trim(),
        id: Date.now().toString()
      };

      setLinkedCards(prev => [...prev, newCard]);
      setSuccess(true);

      // 2초 후 카드 목록으로 이동
      setTimeout(() => {
        setViewState('list');
        setSuccess(false);
        setCardData({ cardNo: '', cvc: '', cardIssuerName: '', cardName: '' });
      }, 2000);

    } catch (err) {
      console.error('카드 연동 에러:', err);
      setError('카드 연동에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  // 1. 초기 빈 상태
  const renderEmptyState = () => (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CreditCard className="w-10 h-10 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">연동된 카드가 없습니다</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          카드를 연동하여 지출 내역을 자동으로 관리하고<br />
          예산을 효율적으로 계획해보세요
        </p>
        <button
          onClick={() => setViewState('form')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors flex items-center gap-3 mx-auto"
        >
          <Plus className="w-5 h-5" />
          첫 번째 카드 연동하기
        </button>
      </div>
    </div>
  );

  // 2. 카드 등록 폼
  const renderCardForm = () => (
    <div className="w-full max-w-lg mx-auto p-6">
      {/* 뒤로가기 버튼 */}
      <button
        onClick={() => setViewState('empty')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        뒤로가기
      </button>

      {/* 헤더 */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CreditCard className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">카드 연동</h2>
        <p className="text-gray-600">새로운 카드를 등록하여 편리하게 관리하세요</p>
      </div>

      {/* 상태 메시지 */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
          <p className="text-green-700">카드가 성공적으로 연동되었습니다!</p>
        </div>
      )}

      {/* 카드 정보 입력 폼 */}
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">카드 번호</label>
          <input
            type="text"
            placeholder="1234 5678 9012 3456"
            value={cardData.cardNo}
            onChange={(e) => handleInputChange('cardNo', formatCardNumber(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-mono"
            maxLength={19}
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">16자리 숫자를 입력하세요</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">CVC</label>
          <input
            type="text"
            placeholder="123"
            value={cardData.cvc}
            onChange={(e) => handleInputChange('cvc', formatCVC(e.target.value))}
            className="w-24 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-mono"
            maxLength={3}
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">카드 뒷면 3자리 숫자</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">카드 발급사</label>
          <input
            type="text"
            placeholder="KB국민카드"
            value={cardData.cardIssuerName}
            onChange={(e) => handleInputChange('cardIssuerName', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">카드명</label>
          <input
            type="text"
            placeholder="KB국민 리브 Next 카드"
            value={cardData.cardName}
            onChange={(e) => handleInputChange('cardName', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={!isFormValid() || isLoading}
          className={`
            w-full py-4 rounded-lg font-semibold text-white transition-all duration-200
            ${isFormValid() && !isLoading
              ? 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg' 
              : 'bg-gray-300 cursor-not-allowed'
            }
          `}
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              연동 중...
            </div>
          ) : (
            '카드 연동하기'
          )}
        </button>
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600 text-center">
          입력하신 카드 정보는 안전하게 암호화되어 저장됩니다.
        </p>
      </div>
    </div>
  );

  // 3. 카드 목록
  const renderCardList = () => (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">연동된 카드</h2>
          <p className="text-gray-600">등록된 카드를 관리하세요</p>
        </div>
        <button
          onClick={() => setViewState('form')}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          카드 추가
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {linkedCards.map((card) => {
          const style = getCardStyle(card.cardIssuerName);
          
          return (
            <div key={card.id} className="relative">
              <div className={`
                w-full h-56 rounded-2xl p-6 shadow-xl transform transition-all duration-300 hover:scale-105
                ${style.gradient} relative overflow-hidden
              `}>
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12"></div>
                </div>

                <div className="absolute top-4 left-4">
                  <div className={`text-sm font-bold ${style.textColor} opacity-90`}>
                    {style.logo}
                  </div>
                </div>

                <div className="absolute top-4 right-4">
                  <Wifi className={`w-6 h-6 ${style.textColor} opacity-70`} />
                </div>

                <div className="absolute top-16 left-6">
                  <div className="w-12 h-9 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg opacity-90"></div>
                </div>

                <div className="absolute top-32 left-6">
                  <div className={`text-lg font-mono tracking-wider ${style.textColor}`}>
                    {card.cardNo}
                  </div>
                </div>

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

                <div className="absolute bottom-4 right-6 w-8 h-8 bg-gradient-to-br from-gray-300 to-gray-400 rounded opacity-60"></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  // 상태에 따른 렌더링
  switch (viewState) {
    case 'empty':
      return renderEmptyState();
    case 'form':
      return renderCardForm();
    case 'list':
      return renderCardList();
    default:
      return renderEmptyState();
  }
};

export default CardLinkManager;
