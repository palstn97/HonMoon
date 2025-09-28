import { useEffect, useState, useMemo, useCallback } from 'react';
import { Search, X, ShoppingCart } from 'lucide-react';
import StoresLists from '../components/selection/StoresLists';
import ContentsCards from '../components/card/ContentsCards';
import { getVendors } from '../api/vendorService';
import type { ApiVendor } from '../api/vendorService';
import { addToCart, removeFromCart, getMyCartItems } from '../api/cartService';
import { createDecision } from '../api/decisionsService';

// ===== 타입 정의 =====
interface Category {
  id: string;
  name: string;
  vendorCount: number;
}

interface VendorData extends ApiVendor {
  // UI 편의 필드
  category: string;
  location: string;
  discountPrice: number;
}

// 장바구니 아이템 타입 정의
interface CartItem {
  isSelf: boolean;
  shopId?: number;
  shop_id?: number;
  // 필요시 다른 속성들 추가
}

// ===== 헬퍼 함수들 (컴포넌트 외부) =====

// 장바구니와 선택된 벤더 상태를 동기화하는 함수
const syncSelectedVendorsWithCart = async (
  vendors: VendorData[],
  setSelectedVendors: React.Dispatch<React.SetStateAction<VendorData[]>>,
): Promise<void> => {
  try {
    const myCartItems = await getMyCartItems();

    // 장바구니 아이템에서 shop ID 추출 (API 불일치 대응)
    const shopIds = myCartItems
      .filter((item: CartItem) => !item.isSelf)
      .map((item: CartItem) => item.shopId ?? item.shop_id)
      .filter((id): id is number => typeof id === 'number');

    // 현재 벤더 목록에서 장바구니에 있는 벤더들만 필터링
    const matchedVendors = vendors.filter((vendor) =>
      shopIds.includes(vendor.id),
    );

    // 불필요한 리렌더링 방지를 위한 상태 비교
    setSelectedVendors((prev) => {
      const prevIds = prev
        .map((v) => v.id)
        .sort()
        .join(',');
      const newIds = matchedVendors
        .map((v) => v.id)
        .sort()
        .join(',');
      return prevIds === newIds ? prev : matchedVendors;
    });
  } catch (error) {
    console.warn('장바구니 상태 동기화 실패:', error);
    // 동기화 실패 시에도 사용자 경험을 해치지 않도록 조용히 처리
  }
};

// 에러 메시지 표시 함수 (toast 시스템으로 교체 권장)
const showErrorMessage = (error: unknown): void => {
  let message: string;

  if (error instanceof Error) {
    message = error.message;
  } else if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error
  ) {
    message = String((error as { message: unknown }).message);
  } else {
    message = '장바구니 처리 중 오류가 발생했습니다.';
  }

  // 더 나은 UX를 위해 toast 라이브러리 사용 권장
  // 예: toast.error(message);
  alert(message);
};

// 문자열 정규화 함수
const normalizeString = (s: string) => s.replace(/\s+/g, '').toLowerCase();

export default function Vendors() {
  const [vendors, setVendors] = useState<VendorData[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState('인기순');
  const [selectedVendors, setSelectedVendors] = useState<VendorData[]>([]);
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [showCartOnly, setShowCartOnly] = useState(false);
  const [isCartLoading, setIsCartLoading] = useState(false);
  const [finalizedVendorIds, setFinalizedVendorIds] = useState<number[]>([]);

  // ── 데이터 로드
  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const apiData = await getVendors();
        const transformed = apiData.map((v) => ({
          ...v,
          category: v.type.toLowerCase(),
          location: '온라인',
          discountPrice: v.price,
        }));
        setVendors(transformed);
      } catch (error) {
        console.error('벤더 데이터 로드 실패:', error);
        showErrorMessage('업체 정보를 불러오는데 실패했습니다.');
      }
    };
    fetchVendors();
  }, []);

  // ── 장바구니 동기화
  useEffect(() => {
    const fetchCartItems = async () => {
      if (vendors.length > 0) {
        await syncSelectedVendorsWithCart(vendors, setSelectedVendors);
      }
    };

    fetchCartItems();
  }, [vendors]);

  // ── 메모이제이션된 값들
  const categories: Category[] = useMemo(
    () => [
      { id: 'all', name: '전체', vendorCount: vendors.length },
      {
        id: 'wedding',
        name: '웨딩홀',
        vendorCount: vendors.filter((v) => v.type === 'WEDDING').length,
      },
      {
        id: 'studio',
        name: '스튜디오',
        vendorCount: vendors.filter((v) => v.type === 'STUDIO').length,
      },
      {
        id: 'dress',
        name: '드레스',
        vendorCount: vendors.filter((v) => v.type === 'DRESS').length,
      },
      {
        id: 'makeup',
        name: '메이크업',
        vendorCount: vendors.filter((v) => v.type === 'MAKEUP').length,
      },
    ],
    [vendors],
  );

  const regions: Category[] = useMemo(
    () => [
      { id: 'all', name: '전체', vendorCount: 369 },
      { id: 'seoul', name: '서울', vendorCount: 156 },
      { id: 'gyeonggi', name: '경기', vendorCount: 89 },
      { id: 'incheon', name: '인천', vendorCount: 34 },
      { id: 'busan', name: '부산', vendorCount: 67 },
      { id: 'daegu', name: '대구', vendorCount: 23 },
    ],
    [],
  );

  const filteredVendors = useMemo(() => {
    const q = normalizeString(searchQuery);
    const base = showCartOnly ? selectedVendors : vendors;

    return base
      .filter((v) => {
        const catOk =
          selectedCategory === 'all' || v.category === selectedCategory;
        const regionOk = selectedRegion === 'all' || true; // 데모
        const keyOk =
          q.length === 0 ||
          normalizeString(v.name).includes(q) ||
          normalizeString(v.location).includes(q);
        return catOk && regionOk && keyOk;
      })
      .sort((a, b) => {
        if (sortBy === '가격 낮은순') return a.price - b.price;
        if (sortBy === '가격 높은순') return b.price - a.price;
        return 0;
      });
  }, [
    vendors,
    selectedVendors,
    showCartOnly,
    selectedCategory,
    selectedRegion,
    searchQuery,
    sortBy,
  ]);

  // ── 핸들러 함수들 (useCallback으로 최적화)
  const handleCategoryClick = useCallback((id: string) => {
    setSelectedCategory(id);
  }, []);

  const handleRegionClick = useCallback((id: string) => {
    setSelectedRegion(id);
  }, []);

  const handleVendorClick = useCallback((id: number) => {
    console.log('click:', id);
  }, []);

  // 장바구니 추가/제거 핸들러
  const handleAddToCart = useCallback(
    async (vendor: VendorData): Promise<void> => {
      // 이미 로딩 중이면 중복 요청 방지
      if (isCartLoading) return;

      setIsCartLoading(true);

      try {
        const isSelected = selectedVendors.some((v) => v.id === vendor.id);

        if (isSelected) {
          // 장바구니에서 제거
          await removeFromCart(vendor.id);
          setSelectedVendors((prev) => prev.filter((v) => v.id !== vendor.id));
        } else {
          // 장바구니에 추가
          await addToCart(vendor.id);
          setSelectedVendors((prev) => [...prev, vendor]);
        }
      } catch (error) {
        console.error('장바구니 처리 오류:', error);

        // 에러 발생 시 서버 상태와 로컬 상태를 동기화
        await syncSelectedVendorsWithCart(vendors, setSelectedVendors);

        // 사용자에게 적절한 에러 메시지 표시
        showErrorMessage(error);
      } finally {
        setIsCartLoading(false);
      }
    },
    [isCartLoading, selectedVendors, vendors],
  );

  const handleFinalize = useCallback(
    async ({ vendorName, id }: { vendorName: string; id: number }) => {
      try {
        await createDecision({ checkId: id, vendorName });
        setFinalizedVendorIds((prev) => [...prev, id]);
      } catch (error: unknown) {
        if (typeof error === 'object' && error !== null && 'message' in error) {
          alert((error as { message: string }).message);
        } else {
          alert('최종선택 처리 중 오류가 발생했습니다.');
        }
      }
    },
    [],
  );

  const isVendorSelected = useCallback(
    (vendorId: number) => selectedVendors.some((v) => v.id === vendorId),
    [selectedVendors],
  );

  const handleGoToCart = useCallback(() => {
    setShowCartOnly(true);
    document
      .getElementById('vendors-list')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleResetFilters = useCallback(() => {
    setSelectedCategory('all');
    setSelectedRegion('all');
    setSearchQuery('');
    setShowCartOnly(false);
  }, []);

  // ESC로 모달 닫기
  useEffect(() => {
    if (!cartModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cartModalOpen]);

  // 모달 스크롤 잠금
  useEffect(() => {
    if (cartModalOpen) {
      const { overflow } = document.body.style;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = overflow;
      };
    }
  }, [cartModalOpen]);

  return (
    <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
      {/* Hero / 검색 영역 */}
      <section className="w-full flex justify-center min-h-[180px] md:min-h-[200px] py-6 md:py-8 pt-6">
        <div className="w-full max-w-[1200px] px-4 md:px-6">
          <div className="flex flex-col items-center text-center gap-5 md:gap-6">
            <h3 className="text-3xl lg:text-4xl text-amber-900 mt-2 tracking-wide">
              웨딩 업체 찾기
            </h3>

            <div className="w-full max-w-lg">
              <div
                className={`group relative flex items-center rounded-full border bg-white/80 backdrop-blur-md shadow-md ring-1 transition-all duration-300 px-3 md:px-4 py-2 md:py-2.5 ${
                  isFocused
                    ? 'ring-amber-400 shadow-xl'
                    : 'ring-amber-200/60 hover:shadow-lg'
                }`}
              >
                <div className="pl-1 pr-2 flex items-center">
                  <Search className="w-4 h-4 md:w-5 md:h-5 text-amber-600" />
                </div>
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setSearchQuery('');
                      (e.target as HTMLInputElement).blur();
                    }
                  }}
                  placeholder="업체명을 검색하세요"
                  className="flex-1 bg-transparent outline-none text-amber-900 placeholder:text-amber-600/60 text-sm md:text-base"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="검색어 지우기"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 md:right-3 inline-flex items-center justify-center rounded-full p-1 hover:bg-amber-50 text-amber-700/80 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 메인 콘텐츠 */}
      <main className="w-full flex justify-center">
        <div className="w-full max-w-[1400px] px-4 md:px-6">
          <div className="flex flex-col xl:flex-row gap-6 xl:gap-12">
            {/* 사이드바 */}
            <aside className="w-full xl:w-[320px] xl:shrink-0">
              {/* 모바일 필터 */}
              <div className="xl:hidden space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <StoresLists
                    title="업체 종류"
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategoryClick={handleCategoryClick}
                  />
                  <StoresLists
                    title="지역"
                    categories={regions}
                    selectedCategory={selectedRegion}
                    onCategoryClick={handleRegionClick}
                  />
                </div>

                {selectedVendors.length > 0 && (
                  <div className="mt-2">
                    <button
                      type="button"
                      onClick={handleGoToCart}
                      disabled={selectedVendors.length === 0}
                      aria-label="선택한 업체 보기"
                      className={[
                        'w-full flex items-center justify-center gap-2',
                        'h-9 rounded-full px-3 text-[12px] leading-none',
                        selectedVendors.length === 0
                          ? 'bg-amber-200/40 text-amber-500 cursor-not-allowed'
                          : 'bg-amber-800 text-white hover:bg-amber-900 shadow ring-1 ring-amber-900/15',
                        'transition-all duration-200 active:scale-[0.99]',
                      ].join(' ')}
                    >
                      <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-medium">선택한 업체</span>
                      <span className="inline-flex items-center justify-center h-5 min-w-[20px] px-1.5 rounded-full bg-white/15 text-[10px] font-medium">
                        {selectedVendors.length}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* 데스크톱 필터 */}
              <div className="hidden xl:flex xl:flex-col xl:gap-8 xl:[&>*]:pr-6 pb-12">
                <StoresLists
                  title="업체 종류"
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onCategoryClick={handleCategoryClick}
                  className="hover:cursor-pointer"
                />

                <StoresLists
                  title="지역"
                  categories={regions}
                  selectedCategory={selectedRegion}
                  onCategoryClick={handleRegionClick}
                />

                {selectedVendors.length > 0 && (
                  <div className="w-full pr-6">
                    <div className="mb-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="bg-amber-600 text-white text-sm px-2 py-1 rounded-full">
                            {selectedVendors.length}
                          </span>
                          <span className="text-amber-800 text-sm">
                            선택한 업체
                          </span>
                        </div>
                        <span className="text-amber-900 text-xs">
                          {selectedVendors
                            .reduce((s, v) => s + v.discountPrice, 0)
                            .toLocaleString('ko-KR')}
                          원
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={handleGoToCart}
                        className="
                          w-full rounded-full px-5 py-3 text-sm font-medium
                          bg-amber-800 text-white hover:bg-amber-900
                          shadow ring-1 ring-amber-900/15
                          transition-all duration-200 active:scale-[0.99]
                        "
                      >
                        선택한 업체 보기
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </aside>

            {/* 구분선 (모바일) */}
            <div className="xl:hidden border-t border-gray-200 my-6" />

            {/* 리스트 영역 */}
            <section id="vendors-list" className="flex-1 min-w-0">
              {/* 헤더 + 정렬 */}
              <div className="-mt-2 mb-4 md:mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold text-amber-900">
                    {showCartOnly
                      ? '선택된 업체 목록'
                      : selectedCategory === 'all' && searchQuery.trim() === ''
                      ? '전체 업체'
                      : '검색 결과'}
                  </h2>

                  {/* 필터 칩들 */}
                  <div className="hidden sm:flex items-center gap-2">
                    {selectedCategory !== 'all' && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/70 px-2.5 py-1 text-sm text-amber-800">
                        <span className="font-semibold">카테고리</span>
                        <span className="text-amber-700">
                          {
                            categories.find((c) => c.id === selectedCategory)
                              ?.name
                          }
                        </span>
                      </span>
                    )}
                    {selectedRegion !== 'all' && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/70 px-2.5 py-1 text-sm text-amber-800">
                        <span className="font-semibold">지역</span>
                        <span className="text-amber-700">
                          {regions.find((r) => r.id === selectedRegion)?.name}
                        </span>
                      </span>
                    )}
                    {searchQuery.trim() !== '' && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/70 px-2.5 py-1 text-sm text-amber-800">
                        <span className="font-semibold">검색어</span>
                        <span className="text-amber-700">
                          "{searchQuery.trim()}"
                        </span>
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          className="ml-1 -mr-1 rounded-full px-1.5 py-0.5 hover:bg-amber-50 text-amber-700"
                          aria-label="검색어 지우기"
                        >
                          ×
                        </button>
                      </span>
                    )}
                    {(selectedCategory !== 'all' ||
                      selectedRegion !== 'all' ||
                      searchQuery.trim() !== '') && (
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="text-sm text-amber-700/90 underline decoration-amber-400/60 hover:text-amber-900 hover:decoration-amber-700"
                      >
                        필터 초기화
                      </button>
                    )}
                  </div>
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs md:text-sm rounded-md border border-amber-200/80 bg-white/95 backdrop-blur-sm px-3 py-1.5
             shadow-sm hover:shadow-md w-full sm:w-auto
             focus:ring-2 focus:ring-amber-400/70 focus:border-amber-300 focus:shadow-lg
             transition-all duration-200 ease-out text-amber-800 cursor-pointer
             active:scale-[0.99] hover:scale-[1.01]"
                >
                  <option value="popular">인기순</option>
                  <option value="priceAsc">가격 낮은순</option>
                  <option value="priceDesc">가격 높은순</option>
                </select>
              </div>

              {/* 결과 없음 */}
              {filteredVendors.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg text-gray-900 mb-2">
                    검색 결과가 없습니다
                  </h3>
                  <p className="text-gray-600 mb-4">
                    다른 검색어나 필터 조건을 시도해보세요.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="hover:cursor-pointer bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition"
                  >
                    전체 업체 보기
                  </button>
                </div>
              )}

              {/* 카드 그리드 */}
              {filteredVendors.length > 0 && (
                <div className="mt-2 mb-24">
                  <div className="hover:cursor-pointer grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 xl:gap-10">
                    {filteredVendors.map((v) => (
                      <ContentsCards
                        key={v.id}
                        id={v.id}
                        name={v.name}
                        location={v.location}
                        price={v.price}
                        information={v.information}
                        type={v.type}
                        onClick={() => handleVendorClick(v.id)}
                        onAddToCart={handleAddToCart}
                        onFinalize={showCartOnly ? handleFinalize : undefined}
                        isSelected={isVendorSelected(v.id)}
                        isFinalized={finalizedVendorIds.includes(v.id)}
                        isLoading={isCartLoading}
                      />
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
