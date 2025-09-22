// src/pages/budget.tsx
import React, {useState, useEffect, useRef} from 'react';

import BudgetSetting from '../components/budget/BudgetSetting';
import BudgetCategory from '../components/budget/BedgetCategory';
import CardRecommend from '../components/budget/CardRecommend';

export default function Budget() {
  return (
    <div className="p-6">
      <BudgetSetting />
      <BudgetCategory />
      <CardRecommend />
    
    </div>

  );
}