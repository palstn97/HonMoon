import { useState } from 'react';
import { Plus, CreditCard, Check, AlertCircle, Wifi } from 'lucide-react';

type ViewState = 'empty' | 'form' | 'list';

interface LinkedCardResponse {
  id: number;
  cardNo: string;
  cvc: number;
  cardIssuerName: string;
  cardName: string;
}

// 🔹 카드 등록 모달
const CardFormModal = ({
  onClose,
  onSubmit,
  cardData,
  setCardData,
  isLoading,
  error,
  success,
}: any) => {
  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 16);
    return cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
  };
  const formatCVC = (value: string) => value.replace(/\D/g, '').slice(0, 3);

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
        >
          ×
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CreditCard className="w-7 h-7 text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">카드 연동</h2>
          <p className="text-gray-600 text-sm">
            새로운 카드를 등록하여 편리하게 관리하세요
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
            <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
            <p className="text-green-700 text-sm">
              카드가 성공적으로 연동되었습니다!
            </p>
          </div>
        )}

        {/* 입력 폼 */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              카드 번호
            </label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardData.cardNo}
              onChange={(e) =>
                setCardData((prev: any) => ({
                  ...prev,
                  cardNo: formatCardNumber(e.target.value),
                }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-base font-mono"
              maxLength={19}
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              CVC
            </label>
            <input
              type="text"
              placeholder="123"
              value={cardData.cvc}
              onChange={(e) =>
                setCardData((prev: any) => ({
                  ...prev,
                  cvc: formatCVC(e.target.value),
                }))
              }
              className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-base font-mono"
              maxLength={3}
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              카드 발급사
            </label>
            <input
              type="text"
              placeholder="KB국민카드"
              value={cardData.cardIssuerName}
              onChange={(e) =>
                setCardData((prev: any) => ({
                  ...prev,
                  cardIssuerName: e.target.value,
                }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              카드명
            </label>
            <input
              type="text"
              placeholder="KB국민 리브 Next 카드"
              value={cardData.cardName}
              onChange={(e) =>
                setCardData((prev: any) => ({
                  ...prev,
                  cardName: e.target.value,
                }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            />
          </div>

          <button
            onClick={onSubmit}
            disabled={isLoading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
              !isLoading ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300'
            }`}
          >
            {isLoading ? '연동 중...' : '카드 연동하기'}
          </button>
        </div>
      </div>
    </div>
  );
};

const CardLinkManager = () => {
  const [viewState, setViewState] = useState<ViewState>('empty');
  const [linkedCards, setLinkedCards] = useState<LinkedCardResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [cardData, setCardData] = useState({
    cardNo: '',
    cvc: '',
    cardIssuerName: '',
    cardName: '',
  });

  const maskCardNumber = (cardNo: string) => {
    const only = cardNo.replace(/\D/g, '');
    if (only.length >= 16) {
      return `${only.slice(0, 4)}-${only.slice(4, 8)}-****-****`;
    }
    return cardNo;
  };

  const getCardStyle = (issuer: string) => {
    const issuerLower = issuer.toLowerCase();
    if (issuerLower.includes('kb') || issuerLower.includes('국민')) {
      return {
        gradient:
          'bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500',
        textColor: 'text-white',
        logo: 'KB',
      };
    } else if (issuerLower.includes('신한')) {
      return {
        gradient: 'bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800',
        textColor: 'text-white',
        logo: 'SHINHAN',
      };
    } else if (issuerLower.includes('삼성')) {
      return {
        gradient:
          'bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600',
        textColor: 'text-white',
        logo: 'SAMSUNG',
      };
    } else if (issuerLower.includes('현대')) {
      return {
        gradient: 'bg-gradient-to-br from-gray-700 via-gray-800 to-black',
        textColor: 'text-white',
        logo: 'HYUNDAI',
      };
    } else {
      return {
        gradient: 'bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800',
        textColor: 'text-white',
        logo: 'CARD',
      };
    }
  };

  const isFormValid = () =>
    cardData.cardNo.replace(/\s/g, '').length === 16 &&
    cardData.cvc.length === 3 &&
    cardData.cardIssuerName.trim() !== '' &&
    cardData.cardName.trim() !== '';

  const handleSubmit = async () => {
    if (!isFormValid()) {
      setError('모든 필드를 올바르게 입력해주세요.');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const fakeCard: LinkedCardResponse = {
        id: Date.now(),
        cardNo: maskCardNumber(cardData.cardNo.replace(/\s/g, '')),
        cvc: parseInt(cardData.cvc, 10),
        cardIssuerName: cardData.cardIssuerName.trim(),
        cardName: cardData.cardName.trim(),
      };

      setLinkedCards([fakeCard]);
      setSuccess(true);
      setTimeout(() => {
        setViewState('list');
        setSuccess(false);
        setCardData({
          cardNo: '',
          cvc: '',
          cardIssuerName: '',
          cardName: '',
        });
      }, 1500);
    } catch (err) {
      console.error('카드 등록 에러:', err);
      setError('카드 등록에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderEmptyState = () => (
    <div className="text-center py-12">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CreditCard className="w-8 h-8 text-blue-600" />
      </div>
      <h2 className="text-xl font-bold text-gray-900 mb-3">
        연동된 카드가 없습니다
      </h2>
      <p className="text-gray-600 mb-8 text-sm px-4">
        카드를 연동하여 지출 내역을 자동으로 관리하고
        <br />
        예산을 효율적으로 계획해보세요
      </p>
      <button
        onClick={() => setViewState('form')}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2 mx-auto"
      >
        <Plus className="w-4 h-4" />
        첫 번째 카드 연동하기
      </button>
    </div>
  );

  const renderCardList = () => (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">연동된 카드</h2>
          <p className="text-gray-600 text-sm">등록된 카드를 관리하세요</p>
        </div>
        <button
          onClick={() => setViewState('form')}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-fit"
        >
          <Plus className="w-4 h-4" />
          카드 추가
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {linkedCards.map((card) => {
          const style = getCardStyle(card.cardIssuerName);
          return (
            <div key={String(card.id ?? card.cardNo)} className="relative">
              <div
                className={`
                w-full h-48 rounded-2xl p-4 shadow-lg transform transition-all duration-300 hover:scale-105
                ${style.gradient} relative overflow-hidden
              `}
              >
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12" />
                </div>

                <div className="absolute top-3 left-4">
                  <div
                    className={`text-xs font-bold ${style.textColor} opacity-90`}
                  >
                    {style.logo}
                  </div>
                </div>

                <div className="absolute top-3 right-4">
                  <Wifi
                    className={`w-5 h-5 ${style.textColor} opacity-70`}
                  />
                </div>

                <div className="absolute top-12 left-4">
                  <div className="w-10 h-7 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-md opacity-90" />
                </div>

                <div className="absolute top-24 left-4">
                  <div
                    className={`text-sm font-mono tracking-wider ${style.textColor}`}
                  >
                    {card.cardNo}
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div
                    className={`text-xs font-semibold ${style.textColor} mb-1 truncate`}
                  >
                    {card.cardName}
                  </div>
                  <div className="flex justify-between items-center">
                    <div
                      className={`text-xs ${style.textColor} opacity-80`}
                    >
                      VALID THRU 12/28
                    </div>
                    <div
                      className={`text-xs ${style.textColor} opacity-80 truncate ml-2`}
                    >
                      {card.cardIssuerName}
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-3 right-4 w-6 h-6 bg-gradient-to-br from-gray-300 to-gray-400 rounded opacity-60" />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );

  return (
    <div style={{ maxWidth: '1142px', margin: '0 auto', padding: '0 24px' }}>
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-6">
          {viewState === 'empty' && renderEmptyState()}
          {viewState === 'list' && renderCardList()}
        </div>

        {viewState === 'form' && (
          <CardFormModal
            onClose={() =>
              setViewState(linkedCards.length > 0 ? 'list' : 'empty')
            }
            onSubmit={handleSubmit}
            cardData={cardData}
            setCardData={setCardData}
            isLoading={isLoading}
            error={error}
            success={success}
          />
        )}
      </div>
    </div>
  );
};

export default CardLinkManager;
