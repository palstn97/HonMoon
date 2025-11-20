// src/pages/Budget/Budget.tsx
import { useNavigate } from 'react-router-dom';
import CardBanner from '../../components/budget/CardBanner';
import BudgetManager from '../../components/budget/budgetManager';
import Expense from '../../components/budget/Expense';

export default function Budget() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50" >
      <div className="w-full max-w-4xl mx-auto space-y-8">

        <div>
        {/* 카드 배너 */}
        <CardBanner
          onNavigate={() => {navigate('/budget/card-recommend');}}
        />
        </div>

        <div>
          {/* 예산 설정하기 */}
          <BudgetManager />
        </div>
        
        <div>
          {/* 지출 내역 보기 */}
          <Expense />
        </div>
      </div>
    </div>
  );
}
