import React from 'react'
import { CreditCard } from 'lucide-react'
import BaseModal from '../common/BaseModal'
import type { CardDetailModalProps } from '../../types/card'

const CardDetailModal: React.FC<CardDetailModalProps> = ({
  isOpen,
  onClose,
  card,
  onAddToWallet,
}) => {
  if (!card) return null

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      titleId="card-detail-title"
      descId="card-detail-desc"
      className="max-w-md"
    >
      {/* Header */}
      <div className="mb-6 flex flex-col items-center text-center">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white">
          <CreditCard className="h-5 w-5" />
        </div>
        <h2 id="card-detail-title" className="text-lg font-semibold text-slate-900">
          카드 상세정보
        </h2>
        <p id="card-detail-desc" className="mt-1 text-sm text-slate-500">
          {card.cardName} 혜택 및 정보
        </p>
      </div>

      {/* 카드 이미지 */}
      <div className="text-center mb-6">
        <div className="w-20 h-12 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center mx-auto mb-3">
          {card.cardImage ? (
            <img
              src={card.cardImage}
              alt={card.cardName}
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            <span className="text-3xl">💳</span>
          )}
        </div>
        <h4 className="font-bold text-lg text-slate-900">{card.cardName}</h4>
        <p className="text-slate-500">{card.bankName}</p>
      </div>

      {/* 상세 정보 */}
      <div className="space-y-4 mb-6">
        <div className="bg-rose-50/60 border border-rose-200 p-4 rounded-xl">
          <h5 className="font-semibold text-slate-900 mb-2">할인 혜택</h5>
          <p className="text-rose-600 font-medium">
            {card.category} {card.discountRate}% 할인
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
          <h5 className="font-semibold text-slate-900 mb-2">카드 정보</h5>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">월 한도액</span>
              <span className="text-slate-900">₩{card.monthlyLimit.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">연회비</span>
              <span className="text-slate-900">
                {card.annualFee === 0 ? '무료' : `₩${card.annualFee.toLocaleString()}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">매칭 점수</span>
              <span className="font-medium text-slate-900">{card.matchScore}%</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
          <h5 className="font-semibold text-slate-900 mb-2">모든 혜택</h5>
          <div className="space-y-1">
            {card.benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                <span className="text-sm text-slate-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 버튼 */}
      <div className="flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 border border-slate-300 bg-white text-slate-700 px-4 py-3 rounded-xl hover:bg-slate-50 font-medium transition-all focus:outline-none focus:ring-2 focus:ring-slate-300"
        >
          닫기
        </button>
        <button
          onClick={() => {
            onAddToWallet(card.id)
            onClose()
          }}
          className="flex-1 bg-slate-900 text-white px-4 py-3 rounded-xl hover:bg-black font-medium transition-all focus:outline-none focus:ring-2 focus:ring-slate-300"
        >
          지갑에 추가
        </button>
      </div>
    </BaseModal>
  )
}

export default CardDetailModal
