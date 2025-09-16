import React, { useState, useEffect } from 'react';
import { type WeddingStep, type WeddingCategory, WEDDING_CATEGORIES } from '../../types/wedding';
import { StepCard } from './StepCard';
import { useWeddingPlan } from '../../hooks/useWeddingPlan';
import { Plus, ArrowLeft } from 'lucide-react';

interface WeddingPlanViewProps {
  selectedCategories: string[];
  onBack: () => void;
}

export const WeddingPlanView: React.FC<WeddingPlanViewProps> = ({
  selectedCategories,
  onBack
}) => {
  const { getPlan, updatePlan, getProgress, getTotalProgress } = useWeddingPlan();
  const [categorySteps, setCategorySteps] = useState<Record<string, WeddingStep[]>>({});
  const [activeCategory, setActiveCategory] = useState<string>(selectedCategories[0] || '');

  useEffect(() => {
    const initialSteps: Record<string, WeddingStep[]> = {};
    selectedCategories.forEach(categoryId => {
      const plan = getPlan(categoryId);
      initialSteps[categoryId] = plan ? plan.steps : [];
    });
    setCategorySteps(initialSteps);
  }, [selectedCategories, getPlan]);

  const getCategoryInfo = (categoryId: string): WeddingCategory | undefined => {
    return WEDDING_CATEGORIES.find(cat => cat.id === categoryId);
  };

  const handleAddStep = (categoryId: string) => {
    const newStep: WeddingStep = {
      id: `${categoryId}-${Date.now()}`,
      title: '새로운 단계',
      description: '단계 설명을 입력하세요',
      isCompleted: false,
      priority: 'medium'
    };

    const updatedSteps = [...(categorySteps[categoryId] || []), newStep];

    setCategorySteps(prev => ({
      ...prev,
      [categoryId]: updatedSteps
    }));

    updatePlan(categoryId, updatedSteps);
  };

  const handleEditStep = (categoryId: string, editedStep: WeddingStep) => {
    const updatedSteps = categorySteps[categoryId].map(step =>
      step.id === editedStep.id ? editedStep : step
    );

    setCategorySteps(prev => ({
      ...prev,
      [categoryId]: updatedSteps
    }));

    updatePlan(categoryId, updatedSteps);
  };

  const handleToggleComplete = (categoryId: string, stepId: string) => {
    const updatedSteps = categorySteps[categoryId].map(step =>
      step.id === stepId ? { ...step, isCompleted: !step.isCompleted } : step
    );

    setCategorySteps(prev => ({
      ...prev,
      [categoryId]: updatedSteps
    }));

    updatePlan(categoryId, updatedSteps);
  };

  const handleDeleteStep = (categoryId: string, stepId: string) => {
    const updatedSteps = categorySteps[categoryId].filter(step => step.id !== stepId);

    setCategorySteps(prev => ({
      ...prev,
      [categoryId]: updatedSteps
    }));

    updatePlan(categoryId, updatedSteps);
  };

  const getCategoryProgress = (categoryId: string) => {
    return getProgress(categoryId);
  };

  const getOverallProgress = () => {
    return getTotalProgress(selectedCategories);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          카테고리 선택으로 돌아가기
        </button>

        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">웨딩 준비 계획</h1>
          <div className="text-sm text-gray-600 mt-1">
            전체 진행률: {getOverallProgress()}%
          </div>
        </div>

        <div className="w-32"></div>
      </div>

      <div className="flex gap-6">
        <div className="w-64 bg-white rounded-lg shadow-sm border p-4">
          <h3 className="font-semibold text-gray-800 mb-4">준비 카테고리</h3>
          <div className="space-y-2">
            {selectedCategories.map(categoryId => {
              const category = getCategoryInfo(categoryId);
              const progress = getCategoryProgress(categoryId);

              return (
                <button
                  key={categoryId}
                  onClick={() => setActiveCategory(categoryId)}
                  className={`
                    w-full text-left p-3 rounded-lg transition-colors
                    ${activeCategory === categoryId
                      ? 'bg-pink-100 border-pink-300 text-pink-700'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                    }
                  `}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{category?.icon}</span>
                    <span className="font-medium text-sm">{category?.name}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-pink-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{progress}% 완료</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1">
          {activeCategory && (
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <span className="text-2xl">{getCategoryInfo(activeCategory)?.icon}</span>
                    {getCategoryInfo(activeCategory)?.name}
                  </h2>
                  <p className="text-gray-600 text-sm mt-1">
                    {getCategoryInfo(activeCategory)?.description}
                  </p>
                </div>
                <button
                  onClick={() => handleAddStep(activeCategory)}
                  className="flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  단계 추가
                </button>
              </div>

              <div className="space-y-4">
                {(categorySteps[activeCategory] || []).map(step => (
                  <StepCard
                    key={step.id}
                    step={step}
                    onEdit={(editedStep) => handleEditStep(activeCategory, editedStep)}
                    onToggleComplete={(stepId) => handleToggleComplete(activeCategory, stepId)}
                    onDelete={(stepId) => handleDeleteStep(activeCategory, stepId)}
                  />
                ))}

                {(!categorySteps[activeCategory] || categorySteps[activeCategory].length === 0) && (
                  <div className="text-center py-8 text-gray-500">
                    <p>아직 준비 단계가 없습니다.</p>
                    <p className="text-sm mt-2">첫 번째 단계를 추가해보세요!</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};