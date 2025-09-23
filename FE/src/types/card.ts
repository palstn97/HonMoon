// 카드 관련 타입 정의

export interface RecommendedCardData {
  id: number
  bankName: string
  cardName: string
  cardImage: string
  discountRate: number
  category: string
  monthlyLimit: number
  annualFee: number
  benefits: string[]
  isRecommended: boolean
  matchScore: number // 사용자와의 매칭 점수 (0-100)
}

// 카드 아이템 Props 타입
export interface CardItemProps {
  card: RecommendedCardData
  onViewDetails: (card: RecommendedCardData) => void
  onAddToWallet: (cardId: number) => void
}

// 모달 Props 타입
export interface CardDetailModalProps {
  isOpen: boolean
  onClose: () => void
  card: RecommendedCardData | null
  onAddToWallet: (cardId: number) => void
}
