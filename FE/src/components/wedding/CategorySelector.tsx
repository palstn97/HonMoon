import React from 'react';
import { type WeddingCategory, WEDDING_CATEGORIES } from '../../types/wedding';

interface CategorySelectorProps {
  selectedCategories: string[];
  onCategoryToggle: (categoryId: string) => void;
  onNext: () => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategories,
  onCategoryToggle,
  onNext,
}) => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          웨딩 준비 카테고리를 선택하세요
        </h2>
        <p className="text-gray-600">
          준비하고 싶은 웨딩 카테고리를 선택하시면 맞춤형 준비 단계를
          제공해드릴게요
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {WEDDING_CATEGORIES.map((category: WeddingCategory) => (
          <div
            key={category.id}
            onClick={() => onCategoryToggle(category.id)}
            className={`
              cursor-pointer p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md
              ${
                selectedCategories.includes(category.id)
                  ? 'border-pink-500 bg-pink-50 text-pink-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }
            `}
          >
            <div className="text-center">
              <div className="text-3xl mb-2">{category.icon}</div>
              <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
              <p className="text-xs text-gray-500">{category.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <div className="mb-4">
          <span className="text-sm text-gray-600">
            선택된 카테고리: {selectedCategories.length}개
          </span>
        </div>
        <button
          onClick={onNext}
          disabled={selectedCategories.length === 0}
          className={`
            px-6 py-3 rounded-lg font-semibold transition-all duration-200
            ${
              selectedCategories.length > 0
                ? 'bg-pink-500 text-white hover:bg-pink-600 cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          다음 단계로
        </button>
      </div>
    </div>
  );
};
