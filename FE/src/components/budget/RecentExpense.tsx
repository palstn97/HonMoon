import React, { useState, useEffect } from 'react';
import { getTransactions } from '../../api/cardApi';
import { Car, Home, Utensils, MoreHorizontal } from 'lucide-react';

const RecentExpense = () => {
  const [transactions, setTransactions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 컴포넌트 마운트 시 거래 내역 데이터 로드
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getTransactions();
        setTransactions(data);
        setIsLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : '거래 내역을 불러오는데 실패했습니다');
        setIsLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // 거래 내역 문자열 파싱
  const parseTransaction = (transactionString: string): { datetime: string; merchant: string; amount: string } => {
    // "2024-09-27 14:30 - 스타벅스 강남점 - 5,500원" 형태
    const parts = transactionString.split(' - ');
    if (parts.length >= 3) {
      return {
        datetime: parts[0],
        merchant: parts[1],
        amount: parts[2]
      };
    }
    return {
      datetime: '',
      merchant: transactionString,
      amount: '0원'
    };
  };

  // 카테고리별 분류 및 통계
  const categorizeTransactions = () => {
    interface CategoryData {
      icon: React.ComponentType<{ className?: string }>;
      color: string;
      transactions: { datetime: string; merchant: string; amount: string }[];
      total: number;
    }

    const categories: Record<string, CategoryData> = {
      식비: { icon: Utensils, color: 'bg-yellow-100 text-yellow-600', transactions: [], total: 0 },
      교통: { icon: Car, color: 'bg-blue-100 text-blue-600', transactions: [], total: 0 },
      주거: { icon: Home, color: 'bg-blue-100 text-blue-600', transactions: [], total: 0 },
      기타: { icon: MoreHorizontal, color: 'bg-gray-100 text-gray-600', transactions: [], total: 0 }
    };

    transactions.forEach(transaction => {
      const parsed = parseTransaction(transaction);
      const merchant = parsed.merchant.toLowerCase();
      const amount = parseInt(parsed.amount.replace(/[^0-9]/g, '')) || 0;

      if (merchant.includes('스타벅스') || merchant.includes('맥도날드') || merchant.includes('gs25') || merchant.includes('편의점')) {
        categories.식비.transactions.push(parsed);
        categories.식비.total += amount;
      } else if (merchant.includes('지하철') || merchant.includes('버스') || merchant.includes('택시')) {
        categories.교통.transactions.push(parsed);
        categories.교통.total += amount;
      } else if (merchant.includes('아파트') || merchant.includes('관리비') || merchant.includes('전기') || merchant.includes('가스')) {
        categories.주거.transactions.push(parsed);
        categories.주거.total += amount;
      } else {
        categories.기타.transactions.push(parsed);
        categories.기타.total += amount;
      }
    });

    return categories;
  };

  // 총 지출 계산
  const calculateTotal = () => {
    return transactions.reduce((total, transaction) => {
      const parsed = parseTransaction(transaction);
      const amount = parseInt(parsed.amount.replace(/[^0-9]/g, '')) || 0;
      return total + amount;
    }, 0);
  };

  // 비율 계산
  const calculatePercentage = (amount: number, total: number) => {
    return total > 0 ? ((amount / total) * 100).toFixed(1) : '0.0';
  };

  // 숫자 포맷팅
  const formatAmount = (amount: number) => {
    return amount.toLocaleString() + '원';
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">거래 내역을 불러오는 중...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-500">에러: {error}</div>
      </div>
    );
  }

  const categories = categorizeTransactions();
  const totalAmount = calculateTotal();
  const sortedCategories = Object.entries(categories)
    .filter(([_, data]) => data.total > 0)
    .sort(([_, a], [__, b]) => b.total - a.total);

  return (
    <div className="w-full max-w-md mx-auto bg-white">
      {/* 헤더 */}
      <div className="flex items-center justify-between p-4 border-b">
        <button className="p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold">소비분석</h1>
        <div className="w-6 h-6"></div>
      </div>

      {/* 메인 컨텐츠 */}
      <div className="p-6">
        {/* 인사말 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-blue-600 mb-1">식비에서</h2>
          <h2 className="text-xl font-bold text-gray-900">가장 많이 썼어요!</h2>
        </div>

        {/* 카테고리 아이콘들 */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            {/* 중앙 식비 아이콘 (가장 큰 원) */}
            <div className="w-24 h-24 bg-yellow-200 rounded-full flex items-center justify-center relative z-10">
              <Utensils className="w-8 h-8 text-yellow-600" />
            </div>
            
            {/* 주변 아이콘들 */}
            <div className="absolute -top-2 -right-8 w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
              <Home className="w-6 h-6 text-blue-600" />
            </div>
            <div className="absolute -bottom-2 -right-8 w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
              <Car className="w-6 h-6 text-blue-600" />
            </div>
            <div className="absolute top-6 -left-8 w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
              <MoreHorizontal className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>

        {/* 카테고리별 지출 내역 */}
        <div className="space-y-4">
          {sortedCategories.map(([categoryName, data]) => {
            const IconComponent = data.icon;
            const percentage = calculatePercentage(data.total, totalAmount);
            const prevAmount = Math.floor(data.total * 1.2); // 가상의 지난달 데이터

            return (
              <div key={categoryName} className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${data.color}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{categoryName}</div>
                    <div className="text-sm text-gray-500">{percentage}%</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{formatAmount(data.total)}</div>
                  <div className="text-sm text-gray-500">지난달 {formatAmount(prevAmount)}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 하단 메시지 */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            카드별 예산 설정하고<br />
            알림 받아보세요
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecentExpense;