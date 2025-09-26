// src/api/cardApi.ts
import axiosInstance from './axiosInstance';
import type { CardRequest, RecommendedCard, TransactionItem } from '../types/card';

// 카드 이름에서 은행명과 카드명 분리하는 함수
const parseCardName = (fullCardName: string): { bankName: string, cleanCardName: string } => {
  // 일반적인 카드명 패턴들
  const patterns = [
    { regex: /^(삼성|삼성카드)\s?(.+)/, bank: '삼성카드' },
    { regex: /^(KB|KB국민|국민)\s?(.+)/, bank: 'KB국민카드' },
    { regex: /^(신한|신한카드)\s?(.+)/, bank: '신한카드' },
    { regex: /^(현대|현대카드)\s?(.+)/, bank: '현대카드' },
    { regex: /^(롯데|롯데카드)\s?(.+)/, bank: '롯데카드' },
    { regex: /^(우리|우리카드)\s?(.+)/, bank: '우리카드' },
    { regex: /^(하나|하나카드)\s?(.+)/, bank: '하나카드' },
    { regex: /^(NH|농협)\s?(.+)/, bank: 'NH농협카드' }
  ];

  for (const pattern of patterns) {
    const match = fullCardName.match(pattern.regex);
    if (match) {
      return {
        bankName: pattern.bank,
        cleanCardName: match[2].trim()
      };
    }
  }

  // 패턴에 매칭되지 않으면 기본값
  return {
    bankName: '기타',
    cleanCardName: fullCardName
  };
};

// 카드별 기본 정보 설정하는 함수
const getCardDefaults = (cardName: string, _bankName: string, index: number) => {
  // 카드명 키워드에 따른 카테고리 및 혜택 추정
  const cardNameLower = cardName.toLowerCase();
  
  // 웨딩 관련 카드
  if (cardNameLower.includes('웨딩') || cardNameLower.includes('wedding')) {
    return {
      category: '웨딩',
      discountRate: 15,
      monthlyLimit: 5000000,
      annualFee: 50000,
      matchScore: 85 + index * 2,
      benefits: ['웨딩홀 15% 할인', '드레스 10% 할인', '사진촬영 20% 할인', '메이크업 15% 할인']
    };
  }
  
  // 여행 관련 카드
  if (cardNameLower.includes('트래블') || cardNameLower.includes('travel') || 
      cardNameLower.includes('항공') || cardNameLower.includes('여행')) {
    return {
      category: '여행',
      discountRate: 12,
      monthlyLimit: 3000000,
      annualFee: 30000,
      matchScore: 80 + index * 2,
      benefits: ['항공료 12% 할인', '숙박비 8% 적립', '해외 수수료 면제', '라운지 무료 이용']
    };
  }
  
  // 쇼핑 관련 카드
  if (cardNameLower.includes('쇼핑') || cardNameLower.includes('shop') || 
      cardNameLower.includes('select') || cardNameLower.includes('온라인')) {
    return {
      category: '쇼핑',
      discountRate: 10,
      monthlyLimit: 2000000,
      annualFee: 0,
      matchScore: 88 + index * 2,
      benefits: ['온라인쇼핑 10% 할인', '백화점 5% 적립', '편의점 2% 할인', '배달앱 할인']
    };
  }
  
  // 교통 관련 카드
  if (cardNameLower.includes('교통') || cardNameLower.includes('버스') || 
      cardNameLower.includes('지하철') || cardNameLower.includes('주유')) {
    return {
      category: '교통',
      discountRate: 8,
      monthlyLimit: 1500000,
      annualFee: 0,
      matchScore: 75 + index * 2,
      benefits: ['주유비 8% 할인', '대중교통 무료', '주차비 할인', '세차 할인']
    };
  }
  
  // 기본 생활비 카드
  return {
    category: '생활비',
    discountRate: 5 + (index % 3) * 2, // 5%, 7%, 9% 등
    monthlyLimit: 2000000 + index * 500000,
    annualFee: index % 2 === 0 ? 0 : 15000, // 짝수 인덱스는 무료
    matchScore: 70 + index * 3,
    benefits: [
      '마트 5% 할인',
      '카페 3% 적립', 
      '통신비 할인',
      '구독서비스 할인'
    ]
  };
};

// 거래내역 문자열 파싱하는 함수
const parseTransactionString = (transactionString: string) => {
  const result = {
    date: null as string | null,
    merchant: null as string | null,
    amount: null as number | null,
    cardName: null as string | null,
    category: null as string | null
  };

  // 날짜 패턴 찾기
  const datePatterns = [
    /(\d{4}-\d{2}-\d{2})/, // YYYY-MM-DD
    /(\d{1,2})월\s?(\d{1,2})일/, // 1월15일
    /(\d{2})\/(\d{2})/ // 01/15
  ];

  for (const pattern of datePatterns) {
    const match = transactionString.match(pattern);
    if (match) {
      if (pattern === datePatterns[1]) {
        // 월일 형식일 경우 현재 연도 추가
        const month = match[1].padStart(2, '0');
        const day = match[2].padStart(2, '0');
        result.date = `2024-${month}-${day}`;
      } else if (pattern === datePatterns[2]) {
        // MM/DD 형식일 경우 현재 연도 추가
        result.date = `2024-${match[1]}-${match[2]}`;
      } else {
        result.date = match[1];
      }
      break;
    }
  }

  // 금액 패턴 찾기 (숫자 + 원)
  const amountMatch = transactionString.match(/(\d{1,3}(?:,\d{3})*)\s?원?/);
  if (amountMatch) {
    result.amount = parseInt(amountMatch[1].replace(/,/g, ''));
  }

  // 카드명 패턴 찾기
  const cardPatterns = [
    /(삼성카드|KB국민카드|신한카드|현대카드|롯데카드|우리카드|하나카드|NH농협카드)/,
    /(삼성|KB|신한|현대|롯데|우리|하나|농협)카드?/
  ];

  for (const pattern of cardPatterns) {
    const match = transactionString.match(pattern);
    if (match) {
      result.cardName = match[1];
      break;
    }
  }

  // 상점명 추출 (날짜, 금액, 카드명을 제외한 나머지 텍스트)
  let cleanString = transactionString;
  if (result.date) cleanString = cleanString.replace(/\d{4}-\d{2}-\d{2}|\d{1,2}월\s?\d{1,2}일|\d{2}\/\d{2}/g, '');
  if (result.amount) cleanString = cleanString.replace(/\d{1,3}(?:,\d{3})*\s?원?/g, '');
  if (result.cardName) cleanString = cleanString.replace(new RegExp(result.cardName, 'g'), '');
  
  result.merchant = cleanString.trim();

  // 상점명으로 카테고리 추정
  if (result.merchant) {
    result.category = getCategoryFromMerchant(result.merchant);
  }

  return result;
};

// 상점명으로 카테고리 추정하는 함수
const getCategoryFromMerchant = (merchant: string): string => {
  const merchantLower = merchant.toLowerCase();
  
  // 식비 관련
  if (merchantLower.includes('스타벅스') || merchantLower.includes('카페') || 
      merchantLower.includes('맥도날드') || merchantLower.includes('버거킹') ||
      merchantLower.includes('레스토랑') || merchantLower.includes('치킨') ||
      merchantLower.includes('피자') || merchantLower.includes('배달')) {
    return '식비';
  }
  
  // 교통 관련
  if (merchantLower.includes('주유소') || merchantLower.includes('지하철') ||
      merchantLower.includes('버스') || merchantLower.includes('택시') ||
      merchantLower.includes('gs칼텍스') || merchantLower.includes('sk에너지')) {
    return '교통';
  }
  
  // 쇼핑 관련
  if (merchantLower.includes('마트') || merchantLower.includes('편의점') ||
      merchantLower.includes('쿠팡') || merchantLower.includes('이마트') ||
      merchantLower.includes('롯데') || merchantLower.includes('현대백화점')) {
    return '쇼핑';
  }
  
  // 의료 관련
  if (merchantLower.includes('병원') || merchantLower.includes('약국') ||
      merchantLower.includes('의원') || merchantLower.includes('클리닉')) {
    return '의료';
  }
  
  return '기타';
};

export const cardApi = {
  // 카드 추천 조회 - API 스펙: GET /api/cards/recommend -> string[]
  getRecommendations: async (): Promise<RecommendedCard[]> => {
    try {
      const response = await axiosInstance.get('/api/cards/recommend');
      const cardNames: string[] = response.data;
      
      // string[] 을 RecommendedCard[] 로 변환
      return cardNames.map((cardName, index) => {
        // 카드 이름에서 은행명과 카드명 추출 시도
        const { bankName, cleanCardName } = parseCardName(cardName);
        
        // 카드별 기본 정보 설정
        const cardInfo = getCardDefaults(cleanCardName, bankName, index);
        
        return {
          id: `card_${index + 1}`,
          cardName: cleanCardName,
          bankName: bankName,
          category: cardInfo.category,
          discountRate: cardInfo.discountRate,
          monthlyLimit: cardInfo.monthlyLimit,
          annualFee: cardInfo.annualFee,
          matchScore: cardInfo.matchScore,
          benefits: cardInfo.benefits,
          isRecommended: index < 3 // 상위 3개만 추천 표시
        };
      });
    } catch (error) {
      console.error('카드 추천 조회 실패:', error);
      throw error;
    }
  },

  // 거래 내역 조회 - API 스펙: GET /api/cards/transactions -> string[]
  getTransactions: async (): Promise<TransactionItem[]> => {
    try {
      const response = await axiosInstance.get('/api/cards/transactions');
      const transactionStrings: string[] = response.data;
      
      // string[] 을 TransactionItem[] 로 변환
      return transactionStrings.map((transactionString, index) => {
        // 거래내역 문자열 파싱 시도
        const parsedTransaction = parseTransactionString(transactionString);
        
        return {
          id: `transaction_${index + 1}`,
          date: parsedTransaction.date || new Date().toISOString().split('T')[0],
          merchant: parsedTransaction.merchant || '알 수 없는 상점',
          category: parsedTransaction.category || '기타',
          amount: parsedTransaction.amount || Math.floor(Math.random() * 100000) + 5000,
          cardName: parsedTransaction.cardName || '등록된 카드',
          transactionType: 'expense' as const
        };
      });
    } catch (error) {
      console.error('거래 내역 조회 실패:', error);
      throw error;
    }
  },

  // 카드 연동 - API 스펙: POST /api/cards/link -> string
  linkCard: async (cardData: CardRequest): Promise<string> => {
    try {
      const response = await axiosInstance.post('/api/cards/link', cardData);
      return response.data;
    } catch (error) {
      console.error('카드 연동 실패:', error);
      throw error;
    }
  },

  // 지갑에 카드 추가 (실제 API 엔드포인트는 확인 필요)
  addToWallet: async (cardId: string): Promise<void> => {
    try {
      // TODO: 실제 API 엔드포인트로 교체
      await axiosInstance.post('/api/cards/wallet', { cardId });
    } catch (error) {
      console.error('카드 지갑 추가 실패:', error);
      throw error;
    }
  }
};