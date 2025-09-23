import React from 'react'
import type { CardDetailModalProps } from '../../types/card'

const CardDetailModal: React.FC<CardDetailModalProps> = ({
  isOpen,
  onClose,
  card,
  onAddToWallet,
}) => {
  if (!isOpen || !card) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[80vh] overflow-y-auto">
        {/* 헤더 */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">카드 상세정보</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* 카드 이미지 */}
        <div className="text-center mb-6">
          <div className="w-20 h-12 bg-gray-100 rounded-md flex items-center justify-center mx-auto mb-3">
            {card.cardImage ? (
              <img
                src={card.cardImage}
                alt={card.cardName}
                className="w-full h-full object-cover rounded-md"
              />
            ) : (
              <span className="text-3xl">💳</span>
            )}
          </div>
          <h4 className="font-bold text-lg text-gray-900">{card.cardName}</h4>
          <p className="text-gray-600">{card.bankName}</p>
        </div>

        {/* 상세 정보 */}
        <div className="space-y-4 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h5 className="font-semibold text-gray-900 mb-2">할인 혜택</h5>
            <p className="text-blue-600 font-medium">
              {card.category} {card.discountRate}% 할인
            </p>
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
                <span>
                  {card.annualFee === 0 ? '무료' : `₩${card.annualFee.toLocaleString()}`}
                </span>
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

        {/* 버튼 */}
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 font-medium"
          >
            닫기
          </button>
          <button
            onClick={() => {
              onAddToWallet(card.id)
              onClose()
            }}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium"
          >
            지갑에 추가
          </button>
        </div>
      </div>
    </div>
  )
}

export default CardDetailModal
