// src/components/card/VendorCard.tsx
import React from 'react';
import { Plus, Check } from 'lucide-react';

interface VendorData {
  id: string;
  name: string;
  category: string;
  location: string;
  originalPrice?: number;
  discountPrice: number;
  discountPercent?: number;
  imageUrl: string;
}

interface ContentsCards {
  id: string;
  name: string;
  location: string;
  originalPrice?: number;
  discountPrice: number;
  discountPercent?: number;
  imageUrl: string;
  onClick?: (vendorId: string) => void;
  onAddToCart?: (vendor: VendorData) => void;
  isSelected?: boolean;
  className?: string;
}

export default function ContentsCards({
  id,
  name,
  location,
  originalPrice,
  discountPrice,
  discountPercent,
  imageUrl,
  onClick = () => {},
  onAddToCart,
  isSelected = false,
  className = ""
}: ContentsCards) {

  const formatPrice = (price: number | undefined) => {
    if (!price || price === 0) return '0원';
    return price.toLocaleString('ko-KR') + '원';
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      const vendorData: VendorData = {
        id,
        name,
        category: '',
        location,
        originalPrice,
        discountPrice,
        discountPercent,
        imageUrl
      };
      onAddToCart(vendorData);
    }
  };

  return (
    <div className={`transition-all duration-200 ${className}`}>
      {/* 이미지 영역 */}
      <div className="relative cursor-pointer mb-3" onClick={() => onClick(id)}>
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-48 object-cover rounded-lg"
        />
      </div>

      {/* 정보 영역 - 사진 아래 배치 */}
      <div className="space-y-2">
        {/* 업체명과 장바구니 버튼 */}
        <div className="flex items-center justify-between">
          <h3
            className="text-base text-gray-900 cursor-pointer hover:text-amber-700 transition-colors flex-1 truncate pr-2"
            onClick={() => onClick(id)}
          >
            {name}
          </h3>

          {/* 장바구니 버튼 */}
          {onAddToCart && (
            <button
              onClick={handleAddToCart}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                isSelected
                  ? 'bg-amber-400 text-gray-900 hover:bg-amber-500'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-110'
              }`}
            >
              {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* 위치 정보 */}
        <p className="text-xs text-gray-600 cursor-pointer" onClick={() => onClick(id)}>
          {location}
        </p>

        {/* 가격 정보와 할인율 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* 원래 가격 (할인 시) */}
            {originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(originalPrice)}
              </span>
            )}

            {/* 할인 가격 */}
            <span className="text-sm text-gray-900">
              {formatPrice(discountPrice)}
            </span>
          </div>

          {/* 할인 배지 */}
          {discountPercent && (
            <div className="bg-red-500 text-white text-xs px-2 py-1 rounded">
              -{discountPercent}%
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 사용 예시 및 데모
export function ContentsCardsDemo() {
  const sampleVendors = [
    {
      id: '1',
      name: '뷰티 메이크업 살롱',
      location: '메이크업 • 서울',
      originalPrice: 80000,
      discountPrice: 60000,
      discountPercent: 25,
      imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop'
    },
    {
      id: '2', 
      name: '로맨틱 웨딩홀',
      location: '웨딩홀 • 경기',
      discountPrice: 1200000,
      imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop'
    },
    {
      id: '3',
      name: '엘레간트 드레스샵',
      location: '드레스 • 강남',
      originalPrice: 500000,
      discountPrice: 350000,
      discountPercent: 30,
      imageUrl: 'https://images.unsplash.com/photo-1594736797933-d0401ba0fa65?w=400&h=300&fit=crop'
    },
    {
      id: '4',
      name: '프리미엄 스튜디오',
      location: '스튜디오 • 홍대',
      originalPrice: 300000,
      discountPrice: 240000,
      discountPercent: 20,
      imageUrl: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&h=300&fit=crop'
    }
  ];

  const handleVendorClick = (vendorId: string) => {
    console.log('클릭된 업체:', vendorId);
    // 실제로는 업체 상세 페이지로 이동하는 로직
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">업체 카드 컴포넌트</h1>
        
        {/* 그리드 레이아웃 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sampleVendors.map(vendor => (
            <ContentsCards
              key={vendor.id}
              id={vendor.id}
              name={vendor.name}
              location={vendor.location}
              originalPrice={vendor.originalPrice}
              discountPrice={vendor.discountPrice}
              discountPercent={vendor.discountPercent}
              imageUrl={vendor.imageUrl}
              onClick={handleVendorClick}
            />
          ))}
        </div>

        {/* 단일 카드 예시 */}
        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-4">단일 카드 예시</h2>
          <div className="max-w-sm">
            <ContentsCards
              id="sample"
              name="뷰티 메이크업 살롱"
              location="메이크업 • 서울"
              originalPrice={80000}
              discountPrice={60000}
              discountPercent={25}
              imageUrl="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop"
              onClick={handleVendorClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
}