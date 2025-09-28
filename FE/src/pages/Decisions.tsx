// pages/Decisions.tsx
import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { getMyDecisions, type DecisionItem } from '../api/decisionsService';

// 화면 표시용 타입 (기존 Decision.tsx와 유사)
type Service = {
  id: number;
  category: string;
  name: string;
  location?: string;
  phone?: string;
  description?: string;
  price?: number | string;
  image?: string | null;
};

const Decisions = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const mapVendorTypeToCategory = (code: string): string => {
    switch (code) {
      case 'WEDDING_HALL':
      case 'WEDDING':
        return '웨딩홀';
      case 'STUDIO':
        return '스튜디오';
      case 'DRESS':
        return '드레스';
      case 'MAKEUP':
        return '메이크업';
      default:
        return code;
    }
  };

  // 이미지 경로 생성 함수 - 실제 파일과 매핑
  const getImagePath = (type: string, id: number): string => {
    // 실제 존재하는 파일에 매핑
    const imageMap: { [key: string]: string } = {
      'DRESS7': 'DRESS7',
      'DRESS8': 'DRESS8', 
      'DRESS9': 'DRESS9',
      'STUDIO4': 'STUDIO4',
      'STUDIO5': 'STUDIO5',
      'STUDIO6': 'STUDIO6',
      'MAKEUP10': 'MAKEUP10',
      'MAKEUP11': 'MAKEUP11',
      'MAKEUP12': 'MAKEUP12',
      'WEDDING1': 'WEDDING1',
      'WEDDING2': 'WEDDING2',
      'WEDDING3': 'WEDDING3'
    };
    
    const key = `${type}${id}`;
    const actualFile = imageMap[key] || `${type}1`; // 기본값
    return `/vendorImg/${actualFile}.jpg`;
  };

  // 이미지 로드 에러 시 기본 이미지로 대체 (ContentsCards와 동일)
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = '/vendorImg/default_image.png';
  };

  useEffect(() => {
    const fetchDecisions = async () => {
      setLoading(true);
      setError(null);
      try {
        const items: DecisionItem[] = await getMyDecisions();
        
        // 디버깅용 콘솔 로그
        console.log('API 응답 확인:', items);
        items.forEach((item, idx) => {
          console.log(`${idx}: vendorType=${item.vendorType}, checkId=${item.checkId}`);
          console.log(`생성된 이미지 경로: /vendorImg/${item.vendorType}${item.checkId}.jpg`);
        });
        
        const mapped: Service[] = items.map((item, idx) => ({
          id: idx + 1,
          category: mapVendorTypeToCategory(item.vendorType),
          name: item.vendorName,
          description: item.information ?? item.memo ?? undefined,
          price: item.price ?? '가격 문의',
          image: getImagePath(item.vendorType, item.checkId), // ContentsCards와 똑같이
        }));
        setServices(mapped);
      } catch (e: any) {
        setError(e?.message || '확정 목록을 불러오는 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    };
    fetchDecisions();
  }, []);

  // 로딩 상태
  if (loading) {
    return (
      <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
        <div className="container mx-auto px-4 py-16 text-center text-gray-600">
          확정 목록을 불러오는 중...
        </div>
      </div>
    );
  }

  // 에러 상태
  if (error) {
    return (
      <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
        <div className="container mx-auto px-4 py-16 text-center text-red-600">
          {error}
        </div>
      </div>
    );
  }

  // 빈 상태
  if (!services || services.length === 0) {
    return (
      <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-gray-400 text-2xl">📋</div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                확정된 업체가 없습니다
              </h2>
              <p className="text-gray-600 mb-8">
                먼저 업체 페이지에서 "최종선택"을 완료해 보세요.
              </p>
              <button
                className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-8 rounded-xl font-semibold transition-colors"
                onClick={() => (window.location.href = '/vendors')}
              >
                업체 선택하러 가기
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
      {/* 메인 타이틀 섹션 */}
      <div className="text-center py-12 bg-theme-card animate-fade-in">
        <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-amber-900 mt-2 [font-family:Georgia,serif] tracking-wide">
          완벽한 나의 웨딩
        </h3>
        <p className="text-md text-theme-muted mb-12 pt-6">
          최종 선택을 한 눈에 확인하고 관리하세요.
        </p>
      </div>

      {/* 선택된 서비스 목록 */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative animate-slide-up"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              {/* 카테고리 태그 - 우측 상단 */}
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                  {service.category}
                </span>
              </div>

              <div className="flex flex-col md:flex-row">
                {/* 이미지 섹션 */}
                <div className="relative w-full md:w-80 h-64 md:h-auto flex-shrink-0">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={`${service.category} - ${service.name}`}
                      className="w-full h-full object-cover"
                      onError={handleImageError}
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                      <span className="text-gray-500">{service.category} 이미지</span>
                    </div>
                  )}
                </div>

                {/* 내용 섹션 */}
                <div className="flex-1 p-6 md:p-8">
                  <div className="flex flex-col h-full">
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
                        {service.name}
                      </h3>

                      {/* 메모/설명 */}
                      {service.description && (
                        <div className="mb-4 md:mb-6">
                          <h4 className="font-semibold text-gray-900 mb-3">메모</h4>
                          <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                            {service.description}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-auto">
                      <div className="text-xl md:text-2xl font-bold text-gray-900">
                        {typeof service.price === 'number'
                          ? `${service.price.toLocaleString()}원`
                          : service.price || '가격 문의'}
                      </div>

                      <div className="flex space-x-4">
                        <button
                          onClick={() => {
                            if (service.phone) {
                              window.location.href = `tel:${service.phone}`;
                            }
                          }}
                          className="bg-rose-400 hover:bg-rose-500 text-white py-3 px-6 md:px-8 rounded-xl font-semibold transition-colors"
                        >
                          연락하기
                        </button>
                        <button
                          onClick={() => { /* 확정 해제 기능이 필요하면 연동 */ }}
                          className="p-3 border border-red-300 rounded-xl hover:bg-red-50 transition-colors group"
                          aria-label="선택 해제"
                          title="선택 해제"
                        >
                          <Trash2 className="w-5 h-5 text-red-500 group-hover:text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA 섹션 */}
        <div className="text-center py-16 bg-white rounded-2xl mt-12 animate-fade-in">
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              className="border border-gray-300 hover:bg-gray-50 text-gray-700 py-4 px-8 rounded-xl font-semibold transition-colors"
              onClick={() => (window.location.href = '/vendors')}
            >
              업체 관리로 돌아가기
            </button>
          </div>
        </div>
      </div>

      {/* 애니메이션 스타일 */}
      <style>{`
  @keyframes slideUp {
    from { transform: translateY(12px); opacity: 0; }
    to   { transform: translateY(0);   opacity: 1; }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  .animate-slide-up { animation: slideUp 0.45s ease-out both; }
  .animate-fade-in  { animation: fadeIn 0.4s ease-out both; }
`}</style>
    </div>
  );
};

export default Decisions;