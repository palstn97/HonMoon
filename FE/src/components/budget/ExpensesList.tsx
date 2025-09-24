import React, { useState, useEffect } from 'react'

// 타입 정의
interface ExpenseDetail {
  id: number
  name: string
  amount: number
  date: string
  vendor: string
}

interface ExpenseCategoryData {
  id: number
  category: string
  totalBudget: number
  usedAmount: number
  percentage: number
  color: string
  icon: string
  details: ExpenseDetail[]
}

interface ExpensesListProps {
  title?: string
  className?: string
  onCategoryClick?: (category: ExpenseCategoryData) => void
}

// 카테고리별 색상 및 아이콘 설정
const getCategoryConfig = (category: string) => {
  const configs = {
    '식비': { color: '#FCD34D', icon: '🍽️' },
    '교통/자동차': { color: '#60A5FA', icon: '🚗' },
    '주거/통신': { color: '#A78BFA', icon: '🏠' },
    '의료/건강': { color: '#34D399', icon: '⚕️' },
    '문화/여가': { color: '#F87171', icon: '🎭' },
    '기타': { color: '#9CA3AF', icon: '💳' },
    '웨딩홀': { color: '#FCD34D', icon: '🏛️' },
    '드레스': { color: '#F87171', icon: '👗' },
    '사진/영상': { color: '#60A5FA', icon: '📸' },
    '메이크업': { color: '#A78BFA', icon: '💄' },
    '플라워': { color: '#34D399', icon: '💐' },
  }
  return configs[category as keyof typeof configs] || { color: '#9CA3AF', icon: '📝' }
}

const ExpensesList: React.FC<ExpensesListProps> = ({
  title = '소비분석',
  className = '',
  onCategoryClick
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategoryData | null>(null)
  const [expenseData, setExpenseData] = useState<ExpenseCategoryData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchExpenseData = async () => {
      try {
        // TODO: 실제 API 호출로 교체
        setTimeout(() => {
          const mockData: ExpenseCategoryData[] = [
            {
              id: 1,
              category: '식비',
              totalBudget: 600000,
              usedAmount: 260000,
              percentage: 40.8,
              ...getCategoryConfig('식비'),
              details: [
                { id: 1, name: '레스토랑', amount: 150000, date: '2024-01-15', vendor: '이탈리안 레스토랑' },
                { id: 2, name: '배달음식', amount: 110000, date: '2024-01-20', vendor: '각종 배달업체' }
              ]
            },
            {
              id: 2,
              category: '교통/자동차',
              totalBudget: 350000,
              usedAmount: 112090,
              percentage: 17.6,
              ...getCategoryConfig('교통/자동차'),
              details: [
                { id: 3, name: '주유비', amount: 80000, date: '2024-01-18', vendor: 'GS칼텍스' },
                { id: 4, name: '대중교통', amount: 32090, date: '2024-01-25', vendor: '지하철/버스' }
              ]
            },
            {
              id: 3,
              category: '주거/통신',
              totalBudget: 200000,
              usedAmount: 47000,
              percentage: 7.4,
              ...getCategoryConfig('주거/통신'),
              details: [
                { id: 5, name: '통신비', amount: 47000, date: '2024-01-01', vendor: 'SKT' }
              ]
            },
            {
              id: 4,
              category: '기타',
              totalBudget: 300000,
              usedAmount: 46900,
              percentage: 7.4,
              ...getCategoryConfig('기타'),
              details: [
                { id: 6, name: '온라인쇼핑', amount: 46900, date: '2024-01-22', vendor: '쿠팡' }
              ]
            }
          ]
          setExpenseData(mockData)
          setLoading(false)
        }, 500)
      } catch (error) {
        console.error('지출 데이터 로드 실패:', error)
        setExpenseData([])
        setLoading(false)
      }
    }

    fetchExpenseData()
  }, [])

  const handleCategoryClick = (category: ExpenseCategoryData) => {
    setSelectedCategory(selectedCategory?.id === category.id ? null : category)
    onCategoryClick?.(category)
  }

  const totalUsed = expenseData.reduce((sum, item) => sum + item.usedAmount, 0)
  const totalBudget = expenseData.reduce((sum, item) => sum + item.totalBudget, 0)

  if (loading) {
    return (
      <div className={`bg-white rounded-lg shadow-sm border border-gray-100 p-6 ${className}`}>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-100 ${className}`}>
      {/* 헤더 */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <button className="text-gray-600 hover:text-gray-800">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        </div>
        <div className="mb-2">
          <p className="text-gray-700 font-medium">식비에서</p>
          <p className="text-gray-700 font-medium">가장 많이 썼어요!</p>
        </div>
      </div>

      <div className="p-6">
        {/* 카테고리 아이콘 원형 배치 */}
        <div className="relative h-48 mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* 중앙 아이콘 (가장 많이 사용한 카테고리) */}
            {expenseData.length > 0 && (
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg cursor-pointer transition-transform hover:scale-110"
                style={{ backgroundColor: expenseData[0].color }}
                onClick={() => handleCategoryClick(expenseData[0])}
              >
                {expenseData[0].icon}
              </div>
            )}
          </div>

          {/* 주변 카테고리들 원형 배치 */}
          {expenseData.slice(1).map((category, index) => {
            const angle = (index * (360 / (expenseData.length - 1))) * (Math.PI / 180)
            const radius = 80
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius
            
            return (
              <div
                key={category.id}
                className="absolute w-12 h-12 rounded-full flex items-center justify-center text-lg shadow-md cursor-pointer transition-transform hover:scale-110"
                style={{
                  backgroundColor: category.color,
                  left: `calc(50% + ${x}px - 24px)`,
                  top: `calc(50% + ${y}px - 24px)`,
                }}
                onClick={() => handleCategoryClick(category)}
              >
                {category.icon}
              </div>
            )
          })}
        </div>

        {/* 카테고리별 지출 리스트 */}
        <div className="space-y-4">
          {expenseData
            .sort((a, b) => b.usedAmount - a.usedAmount)
            .map((category) => {
              const isSelected = selectedCategory?.id === category.id
              const remainingAmount = category.totalBudget - category.usedAmount
              
              return (
                <div
                  key={category.id}
                  onClick={() => handleCategoryClick(category)}
                  className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all ${
                    isSelected ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                      style={{ backgroundColor: category.color }}
                    >
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{category.category}</h3>
                      <p className="text-sm text-gray-500">{category.percentage}%</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900">
                      {category.usedAmount.toLocaleString()}원
                    </div>
                    <div className="text-sm text-gray-500">
                      지난달 {remainingAmount >= 0 ? remainingAmount.toLocaleString() : 0}원
                    </div>
                  </div>
                </div>
              )
            })}
        </div>

        {/* 그 외 10개 항목 (접을 수 있는 섹션) */}
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-lg">
                ⋯
              </div>
              <div>
                <h3 className="font-medium text-gray-900">그 외 10개</h3>
                <p className="text-sm text-gray-500">26.8%</p>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-gray-900">171,054원</div>
            </div>
          </div>
        </div>

        {/* 선택된 카테고리 상세 정보 */}
        {selectedCategory && (
          <div className="mt-6 p-4 border border-blue-200 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-3">
              {selectedCategory.icon} {selectedCategory.category} 상세 내역
            </h4>
            <div className="space-y-2">
              {selectedCategory.details.map((detail) => (
                <div key={detail.id} className="flex justify-between items-center p-2 bg-white rounded">
                  <div>
                    <p className="font-medium text-sm">{detail.name}</p>
                    <p className="text-xs text-gray-500">{detail.vendor} • {detail.date}</p>
                  </div>
                  <div className="font-medium text-sm">
                    {detail.amount.toLocaleString()}원
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 요약 통계 */}
        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-xl font-bold text-blue-600">
                {Math.round((totalUsed / totalBudget) * 100)}%
              </div>
              <div className="text-sm text-gray-600">전체 사용률</div>
            </div>
            <div>
              <div className="text-xl font-bold text-green-600">
                {(totalBudget - totalUsed).toLocaleString()}원
              </div>
              <div className="text-sm text-gray-600">잔여 예산</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExpensesList