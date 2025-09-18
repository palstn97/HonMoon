import React from 'react';
import { Heart, Star, MapPin, ChevronRight, Plus } from 'lucide-react';
import { type Vendor } from '../../types/main';

interface VendorShortlistProps {
  vendors: Vendor[];
  recommendedVendor?: Vendor;
  onVendorClick: (vendor: Vendor) => void;
  onViewAll: () => void;
  onToggleFavorite: (vendorId: string) => void;
  onRecommendedAction: () => void;
}

export const VendorShortlist: React.FC<VendorShortlistProps> = ({
  vendors,
  recommendedVendor,
  onVendorClick,
  onViewAll,
  onToggleFavorite,
  onRecommendedAction
}) => {
  const getCategoryIcon = (category: Vendor['category']) => {
    switch (category) {
      case 'hall':
        return '🏛️';
      case 'studio':
        return '📸';
      case 'dress':
        return '👗';
      case 'makeup':
        return '💄';
      default:
        return '🏢';
    }
  };

  const getCategoryName = (category: Vendor['category']) => {
    switch (category) {
      case 'hall':
        return '웨딩홀';
      case 'studio':
        return '스튜디오';
      case 'dress':
        return '드레스';
      case 'makeup':
        return '메이크업';
      default:
        return '업체';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  // 최대 3개까지만 표시
  const displayVendors = vendors.slice(0, 3);

  return (
    <section className="bg-white px-6 py-8 border-t border-gray-100">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            업체 보관함
          </h2>
          <button
            onClick={onViewAll}
            className="inline-flex items-center gap-2 text-sm text-pink-600 hover:text-pink-700 font-medium"
          >
            더 보기
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 추천 업체 (있는 경우) */}
        {recommendedVendor && (
          <div className="mb-6 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl border border-pink-200">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">⭐</span>
              <span className="font-semibold text-pink-700">추천 업체</span>
            </div>

            <div className="flex items-center gap-4">
              {/* 업체 이미지 */}
              <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                {recommendedVendor.image ? (
                  <img
                    src={recommendedVendor.image}
                    alt={recommendedVendor.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl">
                    {getCategoryIcon(recommendedVendor.category)}
                  </div>
                )}
              </div>

              {/* 업체 정보 */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">
                    {recommendedVendor.name}
                  </h3>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-pink-100 text-pink-700">
                    {getCategoryName(recommendedVendor.category)}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    {renderStars(recommendedVendor.rating)}
                    <span className="ml-1">{recommendedVendor.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {recommendedVendor.location}
                  </div>
                  <span className="font-medium text-pink-600">
                    {recommendedVendor.priceRange}
                  </span>
                </div>
              </div>

              {/* 액션 버튼 */}
              <button
                onClick={onRecommendedAction}
                className="px-4 py-2 bg-pink-500 text-white text-sm font-medium rounded-lg hover:bg-pink-600 transition-colors"
              >
                상세 보기
              </button>
            </div>
          </div>
        )}

        {/* 즐겨찾기 업체들 */}
        {displayVendors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {displayVendors.map((vendor) => (
              <div
                key={vendor.id}
                className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer"
                onClick={() => onVendorClick(vendor)}
              >
                {/* 업체 이미지 */}
                <div className="relative h-32 bg-gray-200">
                  {vendor.image ? (
                    <img
                      src={vendor.image}
                      alt={vendor.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl">
                      {getCategoryIcon(vendor.category)}
                    </div>
                  )}

                  {/* 즐겨찾기 버튼 */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(vendor.id);
                    }}
                    className="absolute top-2 right-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        vendor.isFavorite
                          ? 'text-red-500 fill-current'
                          : 'text-gray-600'
                      }`}
                    />
                  </button>
                </div>

                {/* 업체 정보 */}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {vendor.name}
                    </h3>
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-200 text-gray-700">
                      {getCategoryName(vendor.category)}
                    </span>
                  </div>

                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      {renderStars(vendor.rating)}
                      <span className="ml-1">{vendor.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {vendor.location}
                    </div>
                    <div className="font-medium text-pink-600">
                      {vendor.priceRange}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* 빈 상태 */
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Heart className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              아직 즐겨찾기한 업체가 없어요
            </h3>
            <p className="text-gray-600 mb-4">
              마음에 드는 업체를 찾아서 즐겨찾기에 추가해보세요.
            </p>
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              업체 찾기
            </button>
          </div>
        )}

        {/* 더 많은 업체가 있는 경우 */}
        {vendors.length > 3 && (
          <div className="mt-4 text-center">
            <button
              onClick={onViewAll}
              className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              +{vendors.length - 3}개 업체 더 보기
            </button>
          </div>
        )}
      </div>
    </section>
  );
};