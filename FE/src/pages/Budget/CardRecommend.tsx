import React from 'react'
import type { RecommendedCardData } from '../../types/card'
import CardItem from '../../components/budget/CardItem'
import CardDetailModal from '../../components/budget/CardDetailModal'
import ExpensesList from '../../components/budget/ExpensesList'

const CardRecommend: React.FC = () => {
  const [cards, setCards] = React.useState<RecommendedCardData[]>([])
  const [loading, setLoading] = React.useState<boolean>(true)
  const [selectedCard, setSelectedCard] = React.useState<RecommendedCardData | null>(null)
  const [isModalOpen, setIsModalOpen] = React.useState<boolean>(false)
  const [filterCategory, setFilterCategory] = React.useState<string>('all')

  React.useEffect(() => {
    const fetchRecommendedCards = async () => {
      try {
        // TODO: 실제 API로 교체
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
              benefits: ['웨딩홀 10% 할인', '스튜디오 촬영 15% 할인', '드레스 대여 5% 할인'],
              isRecommended: true,
              matchScore: 95,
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
              benefits: ['웨딩홀 8% 할인', '허니문 항공료 5% 할인'],
              isRecommended: true,
              matchScore: 87,
            },
          ]
          setCards(mockData)
          setLoading(false)
        }, 500)
      } catch (error) {
        console.error('추천 카드 데이터 로드 실패:', error)
        setCards([])
        setLoading(false)
      }
    }

    fetchRecommendedCards()
  }, [])

  const handleViewDetails = (card: RecommendedCardData) => {
    setSelectedCard(card)
    setIsModalOpen(true)
  }

  const handleAddToWallet = async (cardId: number) => {
    alert(`카드(${cardId})가 지갑에 추가되었습니다!`)
  }

  const filteredCards =
    filterCategory === 'all' ? cards : cards.filter((card) => card.category.includes(filterCategory))

  const categories = ['all', '웨딩홀', '스튜디오', '드레스', '메이크업']

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <ExpensesList 
          title="카드별 지출 분포"
          onCategoryClick={(category) => {
            console.log('선택된 카테고리:', category)
            // 선택된 카테고리에 맞는 카드 필터링 등
          }}
        />
        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <h1 className="text-2xl font-bold text-gray-900">제휴카드 추천</h1>
          <p className="text-gray-600">당신의 예산 계획에 맞는 최적의 카드를 찾아보세요</p>

          {/* 카테고리 필터 */}
          <div className="flex gap-2 mt-4">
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



        {/* 카드 목록 */}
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
              .sort((a, b) => b.matchScore - a.matchScore)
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


      {/* 상세 모달 */}
      <CardDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        card={selectedCard}
        onAddToWallet={handleAddToWallet}
      />
    </div>
  )
}

export default CardRecommend
