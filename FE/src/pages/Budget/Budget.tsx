// src/pages/Budget/Budget.tsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import BudgetSetting from '../../components/budget/BudgetSetting';
import BudgetCategory from '../../components/budget/BedgetCategory';
import CardBanner from '../../components/budget/CardBanner';

export default function Budget() {
  const navigate = useNavigate();

  const handleNavigateToCardRecommend = () => {
    navigate('/budget/card-recommend');
  };

  return (
    <div className="p-6">
      <BudgetSetting />
      <BudgetCategory />
      <CardBanner onNavigate={handleNavigateToCardRecommend} />
    </div>
  );
}