import { useState, useEffect } from 'react';
import type { WeddingStep, WeddingPlan } from '../types/wedding';

const STORAGE_KEY = 'wedding-plans';

export const useWeddingPlan = () => {
  const [weddingPlans, setWeddingPlans] = useState<Record<string, WeddingPlan>>({});

  useEffect(() => {
    const savedPlans = localStorage.getItem(STORAGE_KEY);
    if (savedPlans) {
      try {
        setWeddingPlans(JSON.parse(savedPlans));
      } catch (error) {
        console.error('Failed to parse wedding plans from localStorage:', error);
      }
    }
  }, []);

  const savePlans = (plans: Record<string, WeddingPlan>) => {
    setWeddingPlans(plans);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
  };

  const createPlan = (categoryId: string, steps: WeddingStep[]): WeddingPlan => {
    const plan: WeddingPlan = {
      categoryId,
      steps,
      isCustomized: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedPlans = {
      ...weddingPlans,
      [categoryId]: plan
    };

    savePlans(updatedPlans);
    return plan;
  };

  const updatePlan = (categoryId: string, steps: WeddingStep[]) => {
    const existingPlan = weddingPlans[categoryId];
    if (!existingPlan) return;

    const updatedPlan: WeddingPlan = {
      ...existingPlan,
      steps,
      isCustomized: true,
      updatedAt: new Date().toISOString()
    };

    const updatedPlans = {
      ...weddingPlans,
      [categoryId]: updatedPlan
    };

    savePlans(updatedPlans);
  };

  const deletePlan = (categoryId: string) => {
    const updatedPlans = { ...weddingPlans };
    delete updatedPlans[categoryId];
    savePlans(updatedPlans);
  };

  const getPlan = (categoryId: string): WeddingPlan | undefined => {
    return weddingPlans[categoryId];
  };

  const getAllPlans = (): WeddingPlan[] => {
    return Object.values(weddingPlans);
  };

  const getProgress = (categoryId: string): number => {
    const plan = weddingPlans[categoryId];
    if (!plan || plan.steps.length === 0) return 0;

    const completedSteps = plan.steps.filter(step => step.isCompleted).length;
    return Math.round((completedSteps / plan.steps.length) * 100);
  };

  const getTotalProgress = (categoryIds: string[]): number => {
    const allSteps = categoryIds.flatMap(categoryId => {
      const plan = weddingPlans[categoryId];
      return plan ? plan.steps : [];
    });

    if (allSteps.length === 0) return 0;

    const completedSteps = allSteps.filter(step => step.isCompleted).length;
    return Math.round((completedSteps / allSteps.length) * 100);
  };

  const exportPlans = (): string => {
    return JSON.stringify(weddingPlans, null, 2);
  };

  const importPlans = (jsonString: string): boolean => {
    try {
      const importedPlans = JSON.parse(jsonString);
      savePlans(importedPlans);
      return true;
    } catch (error) {
      console.error('Failed to import wedding plans:', error);
      return false;
    }
  };

  return {
    weddingPlans,
    createPlan,
    updatePlan,
    deletePlan,
    getPlan,
    getAllPlans,
    getProgress,
    getTotalProgress,
    exportPlans,
    importPlans
  };
};