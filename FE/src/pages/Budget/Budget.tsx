// src/pages/Budget/Budget.tsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import BudgetSetting from '../../components/budget/BudgetSetting';
import BudgetCategory from '../../components/budget/BedgetCategory';
import RecentExpenses from '../../components/budget/RecentExpenses';
import TodoList from '../../components/budget/TodoList'; // 추가
import CardBanner from '../../components/budget/CardBanner';

export default function Budget() {
  const navigate = useNavigate();

  const handleNavigateToCardRecommend = () => {
    navigate('/budget/card-recommend');
  };

  return (
    <div className="p-6 space-y-6">
      <BudgetSetting />
      <BudgetCategory />
      
      {/* RecentExpenses와 TodoList를 가로로 배치 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentExpenses />
        <TodoList />
      </div>
      
      <CardBanner onNavigate={handleNavigateToCardRecommend} />
    </div>
  );
}