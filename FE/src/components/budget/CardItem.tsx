import React from 'react'
import type { CardItemProps } from '../../types/card'

const CardItem: React.FC<CardItemProps> = ({ card, onViewDetails, onAddToWallet }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getScoreText = (score: number) => {
    if (score >= 80) return '매우 추천'
    if (score >= 60) return '추천'
    return '보통'
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      {/* 카드 상단 */}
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
            <p className="text-sm text-blue-600">
              {card.category} {card.discountRate}% 할인
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {card.isRecommended && (
            <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full font-medium">추천</span>
          )}
          <div
            className={`${getScoreColor(card.matchScore)} text-xs px-2 py-1 rounded-full font-medium`}
          >
            {getScoreText(card.matchScore)}
          </div>
        </div>
      </div>

      {/* 매칭 점수 */}
      <div className="mb-4">
        <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
          <span>매칭 점수</span>
          <span className="font-medium">{card.matchScore}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              card.matchScore >= 80
                ? 'bg-green-500'
                : card.matchScore >= 60
                ? 'bg-yellow-500'
                : 'bg-red-500'
            }`}
            style={{ width: `${card.matchScore}%` }}
          />
        </div>
      </div>

      {/* 카드 정보 */}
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

      {/* 혜택 */}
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

      {/* 버튼 */}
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
  )
}

export default CardItem
