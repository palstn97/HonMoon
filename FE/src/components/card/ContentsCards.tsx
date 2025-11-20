// src/components/card/VendorCard.tsx
import React from 'react';
import { Plus, Check } from 'lucide-react';

import type { ApiVendor } from '../../api/vendorService';

// onAddToCart 핸들러에 전달될 데이터 타입
interface VendorDataForCart extends ApiVendor {
  category: string;
  location: string;
  discountPrice: number;
}

interface ContentsCardsProps {
  id: number;
  name: string;
  location: string;
  price: number;
  information: string;
  type: 'WEDDING' | 'STUDIO' | 'DRESS' | 'MAKEUP';
  onClick?: (vendorId: number) => void;
  onAddToCart?: (vendor: VendorDataForCart) => void;
  onFinalize?: (data: { vendorName: string; id: number }) => void | Promise<void>;
  isSelected?: boolean;
  isFinalized?: boolean;
  isLoading?: boolean; // 장바구니 처리 중 로딩 상태
  className?: string;
}

export default function ContentsCards({
  id,
  name,
  location,
  price,
  information,
  type,
  onClick = () => {},
  onAddToCart,
  onFinalize,
  isSelected = false,
  isFinalized = false,
  isLoading = false,
  className = ""
}: ContentsCardsProps) {

  // 이미지 경로 생성 함수
  const getImagePath = (type: string, id: number): string => {
    return `/vendorImg/${type}${id}.jpg`;
  };

  // 이미지 로드 에러 시 기본 이미지로 대체
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = '/vendorImg/default_image.png';
  };

  const formatPrice = (price: number | undefined) => {
    if (!price || price === 0) return '0원';
    return price.toLocaleString('ko-KR') + '원';
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      const vendorData: VendorDataForCart = {
        id,
        name,
        type,
        price,
        information,
        // 아래는 UI를 위해 Vendors.tsx에서 추가된 필드들
        category: type.toLowerCase(),
        location,
        discountPrice: price,
      };
      onAddToCart(vendorData);
    }
  };

  const handleFinalizeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onFinalize) {
      onFinalize({ vendorName: name, id });
    }
  };

  const imageSrc = getImagePath(type, id);

  return (
    <div className={`transition-all duration-200 ${className}`}>
      {/* 이미지 영역 - 실제 이미지로 교체 */}
      <div className="relative cursor-pointer mb-3" onClick={() => onClick(id)}>
        <div className="w-full h-48 rounded-lg overflow-hidden">
          <img 
            src={imageSrc}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            onError={handleImageError}
            loading="lazy"
          />
          
          {/* 타입 배지 (선택사항) */}
          <div className="absolute top-2 left-2">
            <span className="bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-full">
              {type}
            </span>
          </div>
          
          {/* 선택됨 오버레이 제거 */}
          {/* isSelected && (
            <div className="absolute inset-0 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-white" />
              </div>
            </div>
          ) */}
        </div>
      </div>

      {/* 정보 영역 - 사진 아래 배치 */}
      <div className="space-y-2">
        {/* 업체명과 액션 버튼들 */}
        <div className="flex items-center justify-between">
          <h3
            className="text-base text-gray-900 cursor-pointer hover:text-amber-700 transition-colors flex-1 truncate pr-2"
            onClick={() => onClick(id)}
          >
            {name}
          </h3>
          
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* 최종선택 버튼: onFinalize가 있을 때만 노출 */}
            {onFinalize && (
              <button
                onClick={handleFinalizeClick}
                disabled={isFinalized}
                className={`px-3 h-8 rounded-lg text-sm transition-all duration-200 ${
                  isFinalized
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-amber-600 hover:bg-amber-700 text-white'
                }`}
              >
                {isFinalized ? '선택완료' : '최종선택'}
              </button>
            )}

            {/* 장바구니 버튼 */}
            {onAddToCart && (
              <button
                onClick={handleAddToCart}
                disabled={isLoading}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isLoading
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : isSelected
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-gray-500 border-t-transparent rounded-full animate-spin" />
                ) : isSelected ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* 위치 정보 */}
        <p className="text-xs text-gray-600">
          {location}
        </p>

        {/* 업체 설명 */}
        <p className="text-xs text-gray-500 truncate">
          {information}
        </p>

        {/* 가격 정보 */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-900">
            {formatPrice(price)}
          </span>
        </div>
      </div>
    </div>
  );
}