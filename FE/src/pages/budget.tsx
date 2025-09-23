// // src/pages/budget.tsx
// import React, {useState, useEffect, useRef} from 'react';

// import BudgetSetting from '../components/budget/BudgetSetting';
// import BudgetCategory from '../components/budget/BedgetCategory';
// import CardRecommend from '../components/budget/CardRecommend';

// export default function Budget() {
//   return (
//     <div className="absolute inset-0 bg-theme-bg overflow-auto">
//       <div className="pt-36 p-6">
//         <BudgetSetting />
//         <BudgetCategory />
//         <CardRecommend />
//       </div>
//     </div>
//   );
// }

// src/pages/budget.tsx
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