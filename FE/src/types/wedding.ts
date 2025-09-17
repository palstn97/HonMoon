
export type WeddingCategoryId =
  | 'venue' | 'dress' | 'photography' | 'makeup' | 'flowers'
  | 'invitation' | 'catering' | 'music' | 'honeymoon' | 'documents';

export interface WeddingCategory {
  id: WeddingCategoryId;
  name: string;
  icon: string;
  description: string;
}

export interface WeddingCategory {
  id: WeddingCategoryId;
  name: string;
  icon: string;
  description: string;
}

export interface WeddingStep {
  id: string;
  title: string;
  description: string;
  dueDate?: string;
  isCompleted: boolean;
  priority: 'high' | 'medium' | 'low';
  estimatedDuration?: number; // in days
}

export interface WeddingPlan {
  categoryId: string;
  steps: WeddingStep[];
  isCustomized: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WeddingRecommendation {
  categoryId: string;
  defaultSteps: WeddingStep[];
  description: string;
}

export const WEDDING_CATEGORIES: WeddingCategory[] = [
  {
    id: 'venue',
    name: '웨딩홀/장소',
    icon: '🏛️',
    description: '결혼식 장소 선택 및 예약'
  },
  {
    id: 'dress',
    name: '드레스/정장',
    icon: '👗',
    description: '신부 드레스 및 신랑 정장 준비'
  },
  {
    id: 'photography',
    name: '웨딩촬영',
    icon: '📸',
    description: '스냅 촬영 및 영상 촬영'
  },
  {
    id: 'makeup',
    name: '메이크업/헤어',
    icon: '💄',
    description: '결혼식 당일 메이크업 및 헤어스타일링'
  },
  {
    id: 'flowers',
    name: '플라워/부케',
    icon: '💐',
    description: '웨딩부케 및 장식용 꽃 준비'
  },
  {
    id: 'invitation',
    name: '청첩장',
    icon: '💌',
    description: '청첩장 디자인 및 발송'
  },
  {
    id: 'catering',
    name: '음식/케이터링',
    icon: '🍽️',
    description: '결혼식 음식 및 케이터링 서비스'
  },
  {
    id: 'music',
    name: '음악/사회',
    icon: '🎵',
    description: '결혼식 음악 및 사회자 섭외'
  },
  {
    id: 'honeymoon',
    name: '신혼여행',
    icon: '✈️',
    description: '신혼여행 계획 및 예약'
  },
  {
    id: 'documents',
    name: '서류준비',
    icon: '📋',
    description: '혼인신고 및 필요 서류 준비'
  }
];

export const DEFAULT_RECOMMENDATIONS: Record<string, WeddingStep[]> = {
  venue: [
    {
      id: 'venue-1',
      title: '예산 및 컨셉 정하기',
      description: '결혼식 예산과 원하는 컨셉을 미리 정해두세요',
      isCompleted: false,
      priority: 'high',
      estimatedDuration: 7
    },
    {
      id: 'venue-2',
      title: '웨딩홀 후보지 리스트업',
      description: '지역, 규모, 스타일을 고려해 5-10곳 정도 선정하세요',
      isCompleted: false,
      priority: 'high',
      estimatedDuration: 14
    },
    {
      id: 'venue-3',
      title: '웨딩홀 현장 방문',
      description: '실제 방문하여 시설과 서비스를 확인하세요',
      isCompleted: false,
      priority: 'medium',
      estimatedDuration: 21
    },
    {
      id: 'venue-4',
      title: '계약 및 예약',
      description: '최종 선택한 웨딩홀과 계약을 체결하세요',
      isCompleted: false,
      priority: 'high',
      estimatedDuration: 3
    }
  ],
  dress: [
    {
      id: 'dress-1',
      title: '드레스 스타일 결정',
      description: '본인에게 어울리는 드레스 스타일을 정하세요',
      isCompleted: false,
      priority: 'medium',
      estimatedDuration: 7
    },
    {
      id: 'dress-2',
      title: '드레스샵 방문 및 시착',
      description: '여러 드레스샵을 방문해 시착해보세요',
      isCompleted: false,
      priority: 'medium',
      estimatedDuration: 30
    },
    {
      id: 'dress-3',
      title: '드레스 수선 및 피팅',
      description: '선택한 드레스의 수선 작업을 진행하세요',
      isCompleted: false,
      priority: 'medium',
      estimatedDuration: 14
    }
  ],
  photography: [
    {
      id: 'photo-1',
      title: '촬영 스타일 및 컨셉 결정',
      description: '원하는 촬영 스타일과 컨셉을 정하세요',
      isCompleted: false,
      priority: 'medium',
      estimatedDuration: 7
    },
    {
      id: 'photo-2',
      title: '스튜디오/작가 선정',
      description: '포트폴리오를 보고 마음에 드는 작가를 선정하세요',
      isCompleted: false,
      priority: 'medium',
      estimatedDuration: 14
    },
    {
      id: 'photo-3',
      title: '촬영 일정 및 장소 협의',
      description: '촬영 날짜와 장소를 정하고 예약하세요',
      isCompleted: false,
      priority: 'medium',
      estimatedDuration: 7
    }
  ]
};