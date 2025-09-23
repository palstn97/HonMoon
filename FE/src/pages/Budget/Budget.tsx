// src/pages/Budget/Budget.tsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import BudgetSetting from '../../components/budget/BudgetSetting';
import BudgetCategory from '../../components/budget/BudgetCategory';
import RecentExpenses from '../../components/budget/RecentExpenses';
import TodoList from '../../components/budget/TodoList'; // 추가
import CardBanner from '../../components/budget/CardBanner';

export default function Budget() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* 페이지 헤더 */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">예산 설정</h1>
          <p className="text-gray-600">예산 항목을 설정하고 관리하세요</p>
        </div>
        
        {/* 나머지는 기존 코드 그대로 */}
        <div className="mb-12">
          <BudgetSetting />
        </div>
        
        <div className="mb-12">
          <BudgetCategory />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <RecentExpenses />
          <TodoList />
        </div>
        
        <CardBanner onNavigate={() => navigate('/budget/card-recommend')} />
      </div>
    </div>
  );
}