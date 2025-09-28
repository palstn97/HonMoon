// src/pages/Budget/CardRecommend.tsx
import CardTest from '../../components/budget/CardTest'
import CardLink from '../../components/budget/CardLink'
import Expense from '../../components/budget/Expense'

export default function CardRecommend() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div 
        className="w-full max-w-4xl mx-auto space-y-8">
            <div>
                {/* 카드 연동 */}
                <CardLink />
            </div>

            <div>
                {/* 지출 내역 */}
                <Expense />
            </div>

            <div>
                {/* 카드 추천 */}
                <CardTest />
            </div>
      </div>
    </div>
  )
}
