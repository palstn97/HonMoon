import React, { useState } from 'react';
import { CategorySelector } from './CategorySelector';
import { WeddingPlanView } from './WeddingPlanView';
import { useWeddingPlan } from '../../hooks/useWeddingPlan';
import { DEFAULT_RECOMMENDATIONS } from '../../types/wedding';

type PlannerStep = 'category-selection' | 'plan-view';

export const WeddingPlanner: React.FC = () => {
  const [currentStep, setCurrentStep] =
    useState<PlannerStep>('category-selection');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const { createPlan, getPlan } = useWeddingPlan();

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId],
    );
  };

  const handleNext = () => {
    selectedCategories.forEach((categoryId) => {
      const existingPlan = getPlan(categoryId);
      if (!existingPlan) {
        const defaultSteps = DEFAULT_RECOMMENDATIONS[categoryId] || [];
        createPlan(categoryId, defaultSteps);
      }
    });

    setCurrentStep('plan-view');
  };

  const handleBack = () => {
    setCurrentStep('category-selection');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentStep === 'category-selection' && (
        <CategorySelector
          selectedCategories={selectedCategories}
          onCategoryToggle={handleCategoryToggle}
          onNext={handleNext}
        />
      )}

      {currentStep === 'plan-view' && (
        <WeddingPlanView
          selectedCategories={selectedCategories}
          onBack={handleBack}
        />
      )}
    </div>
  );
};
