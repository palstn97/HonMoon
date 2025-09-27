import React, { useState } from 'react';
import { linkCard } from '../../api/cardApi';
import { CreditCard, Check, AlertCircle } from 'lucide-react';

const CardLinkForm = () => {
  const [cardData, setCardData] = useState({
    cardNo: '',
    cvc: '',
    cardIssuerName: '',
    cardName: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // 입력값 변경 핸들러
  const handleInputChange = (field: string, value: string) => {
    setCardData(prev => ({
      ...prev,
      [field]: value
    }));
    // 입력 시 에러/성공 상태 초기화
    setError(null);
    setSuccess(false);
  };

  // 카드 번호 포맷팅 (16자리, 4자리씩 구분)
  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    const limited = cleaned.substring(0, 16);
    return limited.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  // CVC 포맷팅 (숫자만, 3자리)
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

  // 카드 연동 제출
  const handleSubmit = async () => {
    if (!isFormValid()) {
      setError('모든 필드를 올바르게 입력해주세요.');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      
      const submitData = {
        cardNo: cardData.cardNo.replace(/\s/g, ''), // 공백 제거
        cvc: parseInt(cardData.cvc),
        cardIssuerName: cardData.cardIssuerName.trim(),
        cardName: cardData.cardName.trim()
      };

      await linkCard(submitData);
      
      setSuccess(true);
      // 성공 시 폼 초기화
      setCardData({
        cardNo: '',
        cvc: '',
        cardIssuerName: '',
        cardName: ''
      });
      
    } catch (err) {
      setError(err instanceof Error ? err.message : '카드 연동에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6">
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
        {/* 카드 번호 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            카드 번호
          </label>
          <input
            type="text"
            placeholder="1234 5678 9012 3456"
            value={cardData.cardNo}
            onChange={(e) => handleInputChange('cardNo', formatCardNumber(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-mono"
            maxLength={19} // 16자리 + 3개 공백
          />
          <p className="text-xs text-gray-500 mt-1">16자리 숫자를 입력하세요</p>
        </div>

        {/* CVC */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            CVC
          </label>
          <input
            type="text"
            placeholder="123"
            value={cardData.cvc}
            onChange={(e) => handleInputChange('cvc', formatCVC(e.target.value))}
            className="w-24 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-mono"
            maxLength={3}
          />
          <p className="text-xs text-gray-500 mt-1">카드 뒷면 3자리 숫자</p>
        </div>

        {/* 카드 발급사 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            카드 발급사
          </label>
          <input
            type="text"
            placeholder="KB국민카드"
            value={cardData.cardIssuerName}
            onChange={(e) => handleInputChange('cardIssuerName', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* 카드명 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            카드명
          </label>
          <input
            type="text"
            placeholder="KB국민 리브 Next 카드"
            value={cardData.cardName}
            onChange={(e) => handleInputChange('cardName', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* 제출 버튼 */}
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

      {/* 안내 문구 */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600 text-center">
          입력하신 카드 정보는 안전하게 암호화되어 저장됩니다.
        </p>
      </div>
    </div>
  );
};

export default CardLinkForm;