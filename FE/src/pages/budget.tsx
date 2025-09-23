import React, {useState, useEffect, useRef} from 'react';

import BudgetSetting from '../components/budget/BudgetSetting';
import BudgetCategory from '../components/budget/BedgetCategory';
import CardRecommend from '../components/budget/CardRecommend';

export default function Budget() {
  return (
    <div className="min-h-screen bg-theme-bg">
      <div className="container mx-auto px-4 py-8">
        <BudgetSetting />
        <BudgetCategory />
        <CardRecommend />
      </div>
    </div>
  );
}