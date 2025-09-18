import React, { useState } from 'react';
import { HeroSection } from '../components/main/HeroSection';
import { ProgressStrip } from '../components/main/ProgressStrip';
import { WeeklyChecklist } from '../components/main/WeeklyChecklist';
import { TimelineMilestones } from '../components/main/TimelineMilestones';
import { BudgetSummaryMini } from '../components/main/BudgetSummaryMini';
import { VendorShortlist } from '../components/main/VendorShortlist';
import { PartnerConnection } from '../components/main/PartnerConnection';
import type {
  WeddingInfo,
  WeeklyAction,
  ProgressSummary,
  ChecklistItem,
  Milestone,
  BudgetSummary,
  Vendor,
} from '../types/main';

const MainDashboard: React.FC = () => {
  // 목 데이터
  const [weddingInfo] = useState<WeddingInfo>({
    dDay: 120,
    weddingDate: '2025-01-15',
    partnerName: '김예신',
  });

  const [weeklyActions] = useState<WeeklyAction[]>([
    {
      id: '1',
      title: '웨딩홀 투어 일정 잡기',
      description: '선택한 3곳의 웨딩홀 투어 예약하기',
      category: 'hall',
      priority: 'high',
      dueDate: '2024-09-20',
    },
    {
      id: '2',
      title: '예산 상한 입력',
      description: '각 카테고리별 예산 한도 설정하기',
      category: 'budget',
      priority: 'medium',
      dueDate: '2024-09-18',
    },
  ]);

  const [progressSummary] = useState<ProgressSummary>({
    overallProgress: 35,
    budgetUsed: 3200000,
    budgetTotal: 5000000,
    confirmedBookings: {
      hall: false,
      studio: true,
      dress: false,
      makeup: false,
    },
  });

  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([
    {
      id: '1',
      title: '웨딩홀 후보 3곳 리스트업',
      category: 'hall',
      isCompleted: true,
      isCustom: false,
      dueDate: '2024-09-15',
    },
    {
      id: '2',
      title: '스튜디오 촬영 예약',
      category: 'studio',
      isCompleted: false,
      isCustom: false,
      dueDate: '2024-09-22',
    },
    {
      id: '3',
      title: '드레스 스타일 결정',
      category: 'dress',
      isCompleted: false,
      isCustom: true,
      dueDate: '2024-09-25',
    },
  ]);

  const [milestones] = useState<Milestone[]>([
    {
      id: '1',
      title: '웨딩홀 계약',
      date: '2024-10-01',
      status: 'upcoming',
      category: 'hall',
    },
    {
      id: '2',
      title: '스튜디오 촬영',
      date: '2024-11-15',
      status: 'in-progress',
      category: 'studio',
    },
    {
      id: '3',
      title: '드레스 1차 피팅',
      date: '2024-12-01',
      status: 'upcoming',
      category: 'dress',
    },
    {
      id: '4',
      title: '메이크업 리허설',
      date: '2025-01-10',
      status: 'upcoming',
      category: 'makeup',
    },
  ]);

  const [budgetSummary] = useState<BudgetSummary>({
    categories: {
      hall: { used: 1500000, budget: 2000000 },
      studio: { used: 800000, budget: 1000000 },
      dress: { used: 600000, budget: 800000 },
      makeup: { used: 300000, budget: 400000 },
    },
    total: { used: 3200000, budget: 4200000 },
  });

  const [vendors] = useState<Vendor[]>([
    {
      id: '1',
      name: '로얄팰리스 웨딩홀',
      category: 'hall',
      image: '',
      rating: 4.8,
      priceRange: '300-500만원',
      location: '강남구',
      isFavorite: true,
    },
    {
      id: '2',
      name: '엘레강스 스튜디오',
      category: 'studio',
      image: '',
      rating: 4.6,
      priceRange: '80-120만원',
      location: '홍대',
      isFavorite: true,
    },
  ]);

  const [recommendedVendor] = useState<Vendor>({
    id: 'recommended',
    name: '프린세스 드레스',
    category: 'dress',
    image: '',
    rating: 4.9,
    priceRange: '150-250만원',
    location: '압구정',
    isFavorite: false,
  });

  const [isPartnerConnected] = useState(false);

  // 이벤트 핸들러들
  const handleActionClick = (action: WeeklyAction) => {
    console.log('Action clicked:', action);
    // 실제 구현에서는 해당 카테고리 페이지로 이동
  };

  const handleToggleComplete = (itemId: string) => {
    setChecklistItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, isCompleted: !item.isCompleted } : item,
      ),
    );
  };

  const handleEditItem = (item: ChecklistItem) => {
    console.log('Edit item:', item);
    // 실제 구현에서는 편집 모달 열기
  };

  const handleDeleteItem = (itemId: string) => {
    setChecklistItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleAddItem = () => {
    console.log('Add new item');
    // 실제 구현에서는 새 아이템 추가 모달 열기
  };

  const handleVendorClick = (vendor: Vendor) => {
    console.log('Vendor clicked:', vendor);
    // 실제 구현에서는 업체 상세 페이지로 이동
  };

  const handleToggleFavorite = (vendorId: string) => {
    console.log('Toggle favorite:', vendorId);
    // 실제 구현에서는 즐겨찾기 상태 토글
  };

  const handleInvitePartner = () => {
    console.log('Invite partner');
    // 실제 구현에서는 파트너 초대 모달 열기
  };

  const handleManagePermissions = () => {
    console.log('Manage permissions');
    // 실제 구현에서는 권한 관리 모달 열기
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 히어로 섹션 */}
      <HeroSection
        weddingInfo={weddingInfo}
        weeklyActions={weeklyActions}
        onActionClick={handleActionClick}
      />

      {/* 진행 요약 스트립 */}
      <ProgressStrip
        progress={progressSummary}
        onProgressClick={() => console.log('Progress clicked')}
        onBudgetClick={() => console.log('Budget clicked')}
        onBookingsClick={() => console.log('Bookings clicked')}
      />

      {/* 이번 주 체크리스트 */}
      <WeeklyChecklist
        items={checklistItems}
        onToggleComplete={handleToggleComplete}
        onEditItem={handleEditItem}
        onDeleteItem={handleDeleteItem}
        onAddItem={handleAddItem}
        onViewAll={() => console.log('View all checklist')}
      />

      {/* 타임라인 마일스톤 */}
      <TimelineMilestones
        milestones={milestones}
        onMilestoneClick={(milestone) =>
          console.log('Milestone clicked:', milestone)
        }
        onViewCalendar={() => console.log('View calendar')}
      />

      {/* 예산 요약 */}
      <BudgetSummaryMini
        budgetSummary={budgetSummary}
        onAdjustBudget={() => console.log('Adjust budget')}
        onCategoryClick={(category) =>
          console.log('Category clicked:', category)
        }
      />

      {/* 업체 보관함 */}
      <VendorShortlist
        vendors={vendors}
        recommendedVendor={recommendedVendor}
        onVendorClick={handleVendorClick}
        onViewAll={() => console.log('View all vendors')}
        onToggleFavorite={handleToggleFavorite}
        onRecommendedAction={() => console.log('Recommended action')}
      />

      {/* 파트너 연동 */}
      <PartnerConnection
        isConnected={isPartnerConnected}
        onInvitePartner={handleInvitePartner}
        onManagePermissions={handleManagePermissions}
      />
    </div>
  );
};

export default MainDashboard;
