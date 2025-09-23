import React from 'react';
import { X, ShoppingCart } from 'lucide-react';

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

interface CartCardProps {
  selectedVendors: VendorData[];
  onRemoveVendor: (vendorId: string) => void;
  onClearAll: () => void;
  className?: string; // ✅ 추가
}

export default function CartCard({
  selectedVendors,
  onRemoveVendor,
  onClearAll,
  className = '',
}: CartCardProps) {
  const formatPrice = (price: number | undefined) => {
    if (!price || price === 0) return '0원';
    return price.toLocaleString('ko-KR') + '원';
  };

  const totalPrice = selectedVendors.reduce(
    (sum, v) => sum + v.discountPrice,
    0,
  );

  if (selectedVendors.length === 0) {
    return (
      <div
        className={`w-full box-border bg-white rounded-lg border border-gray-200 p-6 ${className}`}
      >
        <div className="flex items-center gap-2 mb-4">
          <ShoppingCart className="w-5 h-5 text-gray-500 flex-none" />
          <h3 className="text-lg font-semibold text-gray-900">선택한 업체</h3>
        </div>
        <div className="text-center py-8">
          <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">선택한 업체가 없습니다</p>
          <p className="text-sm text-gray-400 mt-1">
            관심있는 업체를 선택해보세요
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full box-border bg-white rounded-lg border border-gray-200 p-6 ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 min-w-0">
          <ShoppingCart className="w-5 h-5 text-amber-500 flex-none" />
          <h3 className="text-lg font-semibold text-gray-900">선택한 업체</h3>
          <span className="bg-amber-100 text-amber-800 text-sm font-medium px-2 py-1 rounded-full flex-none">
            {selectedVendors.length}
          </span>
        </div>
        <button
          onClick={onClearAll}
          className="text-sm text-gray-500 hover:text-gray-700 underline flex-none"
        >
          전체삭제
        </button>
      </div>

      <div className="space-y-3 mb-4">
        {selectedVendors.map((vendor) => (
          <div
            key={vendor.id}
            className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg"
          >
            <img
              src={vendor.imageUrl}
              alt={vendor.name}
              className="w-12 h-12 object-cover rounded flex-none"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {vendor.name}
              </h4>
              <p className="text-xs text-gray-500 truncate">
                {vendor.location}
              </p>
              <p className="text-sm font-semibold text-gray-900">
                {formatPrice(vendor.discountPrice)}
              </p>
            </div>
            <button
              onClick={() => onRemoveVendor(vendor.id)}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors flex-none"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-700">
            총 예상 금액
          </span>
          <span className="text-lg font-bold text-gray-900">
            {formatPrice(totalPrice)}
          </span>
        </div>
        <button className="w-full bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold py-2 px-4 rounded-lg transition-colors">
          견적 요청하기
        </button>
      </div>
    </div>
  );
}
