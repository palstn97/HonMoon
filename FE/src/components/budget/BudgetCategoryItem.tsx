// src/components/budget/BudgetCategoryItem.tsx
import React from 'react'
import type { BudgetCategoryItemProps } from '../../types/budget'

interface ExtendedBudgetCategoryItemProps extends BudgetCategoryItemProps {
  isEmpty?: boolean;
  onSetBudget?: () => void;
}

const BudgetCategoryItem: React.FC<ExtendedBudgetCategoryItemProps> = ({
  icon,
  title,
  used = 0,
  total = 0,
  percentage = 0,
  color,
  onEdit,
  onDelete,
  isEmpty = false,
  onSetBudget,
}) => {
  const getColorClasses = (color: 'red' | 'yellow' | 'green') => {
    const colorMap = {
      red: {
        bg: 'bg-red-50',
        icon: 'bg-red-100',
        text: 'text-red-600',
        progress: 'bg-red-500',
        border: 'border-red-200',
      },
      yellow: {
        bg: 'bg-yellow-50',
        icon: 'bg-yellow-100',
        text: 'text-yellow-600',
        progress: 'bg-yellow-500',
        border: 'border-yellow-200',
      },
      green: {
        bg: 'bg-green-50',
        icon: 'bg-green-100',
        text: 'text-green-600',
        progress: 'bg-green-500',
        border: 'border-green-200',
      },
    }
    return colorMap[color] || colorMap.yellow
  }

  const colorClasses = getColorClasses(color)

  // 예산이 없는 경우 (빈 상태)
  if (isEmpty) {
    return (
      <div className={`${colorClasses.bg} border-2 border-dashed ${colorClasses.border} rounded-2xl p-4 mb-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`${colorClasses.icon} w-8 h-8 rounded-full flex items-center justify-center`}>
              {icon}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500">예산을 등록해주세요</p>
            </div>
          </div>
          <button
            onClick={onSetBudget}
            className={`${colorClasses.text} bg-white px-4 py-2 rounded-lg border ${colorClasses.border} hover:bg-gray-50 font-medium transition-colors text-sm`}
          >
            예산 설정
          </button>
        </div>
      </div>
    )
  }

  // 기존 예산 표시 로직
  return (
    <div className={`${colorClasses.bg} rounded-2xl p-4 mb-4`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`${colorClasses.icon} w-8 h-8 rounded-full flex items-center justify-center`}>
            {icon}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-600">
              사용: ₩{used.toLocaleString()} / 예산: ₩{total.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`${colorClasses.text} font-bold text-lg`}>{percentage}%</span>
          <button onClick={onEdit} className="text-gray-400 hover:text-gray-600 p-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button onClick={onDelete} className="text-gray-400 hover:text-red-600 p-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <polyline
                points="3,6 5,6 21,6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${colorClasses.progress} h-2 rounded-full transition-all duration-300`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  )
}

export default BudgetCategoryItem