import { useEffect, useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import StoresLists from '../components/selection/StoresLists';
import ContentsCards from '../components/card/ContentsCards';
import { getVendors } from '../api/vendorService';
import type { ApiVendor } from '../api/vendorService';
import { addToCart, removeFromCart, getMyCartItems } from '../api/cartService';
import { createDecision } from '../api/decisionsService';

interface Category {
  id: string;
  name: string;
  vendorCount: number;
}

// API 데이터와 UI에서 사용할 데이터를 포함하는 인터페이스
interface VendorData extends ApiVendor {
  category: string;
  location: string;
  discountPrice: number; // API의 price를 UI에서 사용하기 위한 필드
}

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
  const [isCartLoading, setIsCartLoading] = useState(false); // 장바구니 API 로딩 상태
  const [finalizedVendorIds, setFinalizedVendorIds] = useState<number[]>([]); // 최종선택된 업체 ID 목록

  // API로부터 데이터를 로드하는 로직
  useEffect(() => {
    const fetchVendors = async () => {
      const apiData = await getVendors();
      const transformedData = apiData.map((vendor) => ({
        ...vendor,
        category: vendor.type.toLowerCase(),
        location: '온라인', // 임시 위치 데이터
        discountPrice: vendor.price, // API의 price를 UI에서 사용하기 위한 필드
      }));
      setVendors(transformedData);
    };
    fetchVendors();
  }, []);

  // 장바구니 데이터를 백엔드에서 가져와서 로컬 상태 동기화
  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        console.log('장바구니 데이터 동기화 시작...');
        const myCartItems = await getMyCartItems();
        
        // 백엔드 장바구니 데이터를 로컬 상태에 맞게 변환
        // isSelf가 false인 항목들만 selectedVendors에 추가 (기존 업체 선택)
        const selectedVendorIds = myCartItems
          .filter(item => !item.isSelf)
          // cart.id가 아니라 shop.id로 매핑해야 함. 서버가 shopId 또는 shop_id로 내려줌
          .map(item => (item as any).shopId ?? (item as any).shop_id ?? null)
          .filter((id: unknown): id is number => typeof id === 'number');
        
        console.log('백엔드에서 가져온 선택된 업체 ID들(shopId 기준):', selectedVendorIds);
        console.log('현재 로드된 vendors 수:', vendors.length);
        
        // vendors 데이터가 로드된 후에 selectedVendors를 설정해야 함
        if (vendors.length > 0) {
          const selectedVendorData = vendors.filter(vendor => 
            selectedVendorIds.includes(vendor.id)
          );
          
          console.log('매칭된 업체 데이터:', selectedVendorData.map(v => ({ id: v.id, name: v.name })));
          
          // 기존 상태와 다를 때만 업데이트 (무한 루프 방지)
          setSelectedVendors(prevSelected => {
            const prevIds = prevSelected.map(v => v.id).sort();
            const newIds = selectedVendorData.map(v => v.id).sort();
            
            if (JSON.stringify(prevIds) !== JSON.stringify(newIds)) {
              console.log('장바구니 상태 업데이트:', { 이전: prevIds, 새로운: newIds });
              return selectedVendorData;
            }
            
            console.log('장바구니 상태 변경 없음');
            return prevSelected;
          });
        }
        
        console.log('장바구니 데이터 동기화 완료:', myCartItems);
      } catch (error) {
        console.error('장바구니 데이터 로드 실패:', error);
        // 에러가 발생해도 페이지는 정상적으로 동작하도록 함
      }
    };

    // 인증된 사용자만 장바구니 데이터를 가져옴
    if (vendors.length > 0) {
      fetchCartItems();
    }
  }, [vendors]); // vendors가 로드된 후에 실행

  const categories: Category[] = useMemo(() => [
    { id: 'all', name: '전체', vendorCount: vendors.length },
    { id: 'wedding', name: '웨딩홀', vendorCount: vendors.filter((v) => v.type === 'WEDDING').length },
    { id: 'studio', name: '스튜디오', vendorCount: vendors.filter((v) => v.type === 'STUDIO').length },
    { id: 'dress', name: '드레스', vendorCount: vendors.filter((v) => v.type === 'DRESS').length },
    { id: 'makeup', name: '메이크업', vendorCount: vendors.filter((v) => v.type === 'MAKEUP').length },
  ], [vendors]);


  const regions: Category[] = [
    { id: 'all', name: '전체', vendorCount: 369 },
    { id: 'seoul', name: '서울', vendorCount: 156 },
    { id: 'gyeonggi', name: '경기', vendorCount: 89 },
    { id: 'incheon', name: '인천', vendorCount: 34 },
    { id: 'busan', name: '부산', vendorCount: 67 },
    { id: 'daegu', name: '대구', vendorCount: 23 },
  ];

  // 검색 필터(이름/지역 부분일치)
  const norm = (s: string) => s.replace(/\s+/g, '').toLowerCase();

  const filteredVendors = useMemo(() => {
    const q = norm(searchQuery);
    const baseList = showCartOnly ? selectedVendors : vendors;

    return baseList
      .filter((v: VendorData) => {
        const catOk =
          selectedCategory === 'all' || v.category === selectedCategory;
        const regionOk = selectedRegion === 'all' || true; // 데모용
        const keywordOk =
          q.length === 0 ||
          norm(v.name).includes(q) ||
          norm(v.location).includes(q);
        return catOk && regionOk && keywordOk;
      })
      .sort((a: VendorData, b: VendorData) => {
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

  // 핸들러
  const handleCategoryClick = (id: string) => setSelectedCategory(id);
  const handleRegionClick = (id: string) => setSelectedRegion(id);
  const handleVendorClick = (id: number) => console.log('click:', id);

  const handleAddToCart = async (vendor: VendorData) => {
    if (isCartLoading) return; // 이미 API 호출 중이면 중복 호출 방지
    
    setIsCartLoading(true);
    try {
      const isCurrentlySelected = isVendorSelected(vendor.id);
      console.log(`장바구니 처리 시작 - 업체: ${vendor.name} (ID: ${vendor.id}), 현재 선택됨: ${isCurrentlySelected}`);
      
      if (isCurrentlySelected) {
        // 장바구니에서 제거
        await removeFromCart(vendor.id);
        
        // 로컬 상태도 동기화 (UI 표시용)
        setSelectedVendors((prev) => prev.filter((v) => v.id !== vendor.id));
        
        console.log(`업체 "${vendor.name}"를 장바구니에서 제거했습니다.`);
      } else {
        // 장바구니에 추가
        await addToCart(vendor.id);
        
        // 로컬 상태도 동기화 (UI 표시용)
        setSelectedVendors((prev) => [...prev, vendor]);
        
        console.log(`업체 "${vendor.name}"를 장바구니에 추가했습니다.`);
      }
    } catch (error: any) {
      console.error('장바구니 처리 오류:', error);
      
      // 에러 발생 시 백엔드 상태와 다시 동기화
      try {
        console.log('에러 발생으로 인한 장바구니 상태 재동기화 시작...');
        const myCartItems = await getMyCartItems();
        const selectedVendorIds = myCartItems
          .filter(item => !item.isSelf)
          .map(item => (item as any).shopId ?? (item as any).shop_id ?? null)
          .filter((id: unknown): id is number => typeof id === 'number');
        
        const selectedVendorData = vendors.filter(vendor => 
          selectedVendorIds.includes(vendor.id)
        );
        
        setSelectedVendors(selectedVendorData);
        console.log('장바구니 상태 재동기화 완료');
      } catch (syncError) {
        console.error('장바구니 상태 재동기화 실패:', syncError);
      }
      
      // 사용자에게 에러 메시지 표시
      alert(error.message || '장바구니 처리 중 오류가 발생했습니다.');
    } finally {
      setIsCartLoading(false);
    }
  };

  // 최종선택 처리
  const handleFinalize = async ({ vendorName, id }: { vendorName: string; id: number }) => {
    try {
      // TODO: checkId는 현재 고정 값(1). 실제로는 사용자의 체크리스트 ID를 사용하도록 연동 필요
      const payload = { checkId: 1, vendorName };
      await createDecision(payload);
      setFinalizedVendorIds((prev) => [...prev, id]);
      console.log('최종선택 요청 성공:', payload);
    } catch (error: any) {
      console.error('최종선택 요청 실패:', error);
      alert(error?.message || '최종선택 처리 중 오류가 발생했습니다.');
      // 실패 시 UI를 원래대로 되돌릴 수 있지만, 현재는 특별한 처리를 하지 않음
    }
  };
  const handleShowAll = () => setShowCartOnly(false);
  useEffect(() => {
    if (showCartOnly && selectedVendors.length === 0) setShowCartOnly(false);
  }, [showCartOnly, selectedVendors]);

  const isVendorSelected = (vendorId: number) =>
    selectedVendors.some((v) => v.id === vendorId);

  const handleGoToCart = () => {
    setShowCartOnly(true);
    document
      .getElementById('vendors-list')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // 모달 ESC 닫기
  useEffect(() => {
    if (!cartModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartModalOpen]);

  // 모달 열릴 때 바디 스크롤 잠금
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
      {/* Hero / 검색 */}
      <section className="w-full flex justify-center min-h-[180px] md:min-h-[220px] lg:min-h-[240px] py-10 md:py-14 pt-10 pb-10 ">
        <div className="w-full max-w-[1200px] px-4 md:px-6">
          <div className="flex flex-col items-center text-center gap-5 md:gap-7">
            <h3 className="text-3xl md:text-3xl lg:text-4xl text-amber-900 mt-2 tracking-wide pb-6">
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
                {/* 아이콘 */}
                <div className="pl-1 pr-2 flex items-center">
                  <Search className="w-4 h-4 md:w-5 md:h-5 text-amber-600" />
                </div>

                {/* 입력 */}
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
                  className="flex-1 bg-transparent outline-none text-amber-900 placeholder:text-amber-600/60 text-sm md:text-base "
                />

                {/* 지우기 버튼 */}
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

      {/* ───────── Content ───────── */}
      <main className="w-full flex justify-center">
        <div className="w-full max-w-[1400px] px-4 md:px-6">
          <div className="flex flex-col xl:flex-row gap-6 xl:gap-12">
            {/* 필터 사이드바 */}
            <aside className="w-full xl:w-[320px] xl:shrink-0">
              {/* 모바일 컴팩트 필터 */}
              <div className="xl:hidden space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="w-full">
                    <StoresLists
                      title="업체 종류"
                      categories={categories}
                      selectedCategory={selectedCategory}
                      onCategoryClick={handleCategoryClick}
                    />
                  </div>
                  <div className="w-full">
                    <StoresLists
                      title="지역"
                      categories={regions}
                      selectedCategory={selectedRegion}
                      onCategoryClick={handleRegionClick}
                    />
                  </div>
                </div>
                {selectedVendors.length > 0 && (
                  <div className="mt-4">
                    {/* 상단: 선택된 업체 정보 */}

                    <button
                      type="button"
                      onClick={handleGoToCart}
                      disabled={selectedVendors.length === 0}
                      aria-label="선택한 업체 보기"
                      className={[
                        'w-full flex items-center justify-between',
                        'rounded-lg px-4 py-3 text-sm',
                        'transition-all duration-200 shadow-lg hover:shadow-xl',
                        selectedVendors.length === 0
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white',
                      ].join(' ')}
                    >
                      {/* 좌측: 개수/라벨 */}
                      <span className="flex items-center gap-2">
                        <span
                          className={[
                            'px-2 py-1 rounded-full text-sm',
                            selectedVendors.length === 0
                              ? 'bg-gray-300 text-gray-500'
                              : 'bg-white text-amber-700',
                          ].join(' ')}
                        >
                          {selectedVendors.length}
                        </span>
                        <span
                          className={
                            selectedVendors.length === 0
                              ? 'text-gray-500'
                              : 'text-white/90'
                          }
                        >
                          선택한 업체
                        </span>
                      </span>

                      {/* 우측: 총 금액 + 안내 텍스트 */}
                      <span className="flex items-center gap-2">
                        <span className="">
                          {selectedVendors
                            .reduce((sum, v) => sum + v.discountPrice, 0)
                            .toLocaleString('ko-KR')}
                          원
                        </span>
                        <span
                          className={
                            selectedVendors.length === 0
                              ? 'hidden'
                              : 'opacity-90'
                          }
                        >
                          보기
                        </span>
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* 데스크톱 세로 배치 */}
              <div className="hidden xl:flex xl:flex-col xl:gap-8 xl:[&>*]:pr-6 pb-12">
                <div className="w-full ">
                  <StoresLists
                    title="업체 종류"
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategoryClick={handleCategoryClick}
                  />
                </div>

                <div className="w-full">
                  <StoresLists
                    title="지역"
                    categories={regions}
                    selectedCategory={selectedRegion}
                    onCategoryClick={handleRegionClick}
                  />
                </div>
                {selectedVendors.length > 0 && (
                  <div className="w-full pr-6">
                    {/* 상단: 선택된 업체 정보 */}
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
                            .reduce((sum, v) => sum + v.discountPrice, 0)
                            .toLocaleString('ko-KR')}
                          원
                        </span>
                      </div>
                    </div>

                    {/* 하단: 분할된 버튼들 */}
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={handleGoToCart}
                        className="
    w-full rounded-lg px-4 py-2.5 text-sm
    bg-blue-600 hover:bg-blue-700
    text-white shadow-lg hover:shadow-xl
    transition-all duration-200
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300
    active:scale-[0.99]
  "
                      >
                        선택한 업체 보기
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </aside>

            {/* 구분선 */}
            <div className="xl:hidden border-t border-gray-200 my-6"></div>

            {/* 업체 리스트 */}
            <section id="vendors-list" className="flex-1 min-w-0">
              {!showCartOnly &&
                (selectedCategory !== 'all' || searchQuery.trim() !== '') && (
                  <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg text-blue-900 mb-2">
                          필터링된 결과
                        </h3>
                        <div className="space-y-1 text-sm text-blue-700">
                          {selectedCategory !== 'all' && (
                            <div className="flex items-center gap-2">
                              <span className="">카테고리:</span>
                              <span className="bg-blue-100 px-2 py-1 rounded-full">
                                {
                                  categories.find(
                                    (c) => c.id === selectedCategory,
                                  )?.name
                                }
                              </span>
                            </div>
                          )}
                          {searchQuery.trim() !== '' && (
                            <div className="flex items-center gap-2">
                              <span className="">검색어:</span>
                              <span className="bg-blue-100 px-2 py-1 rounded-full">
                                "{searchQuery.trim()}"
                              </span>
                            </div>
                          )}
                          {selectedRegion !== 'all' && (
                            <div className="flex items-center gap-2">
                              <span className="">지역:</span>
                              <span className="bg-blue-100 px-2 py-1 rounded-full">
                                {
                                  regions.find((r) => r.id === selectedRegion)
                                    ?.name
                                }
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory('all');
                          setSelectedRegion('all');
                          setSearchQuery('');
                        }}
                        className="text-sm bg-white border border-blue-300 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition whitespace-nowrap"
                      >
                        필터 초기화
                      </button>
                    </div>
                  </div>
                )}

              {/* 업체 개수, 정렬 헤더 */}
              <div className="mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 w-full">
                  <span className="text-2xl text-amber-900">
                    {showCartOnly
                      ? '선택된 업체 목록'
                      : selectedCategory === 'all' && searchQuery.trim() === ''
                      ? '전체 업체'
                      : '검색 결과'}
                  </span>

                  {showCartOnly && (
                    <button
                      type="button"
                      onClick={handleShowAll}
                      className="text-sm bg-white border border-amber-300 text-amber-700 px-4 py-2 rounded-lg hover:bg-amber-50 transition whitespace-nowrap"
                    >
                      전체 업체 보기
                    </button>
                  )}
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm md:text-base rounded-lg border border-amber-200 bg-white px-4 py-3 shadow-sm w-full sm:w-auto focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-200  text-amber-900"
                >
                  <option>인기순</option>
                  <option>가격 낮은순</option>
                  <option>가격 높은순</option>
                </select>
              </div>
              {/* 검색 결과가 없을 때 */}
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
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedRegion('all');
                      setSearchQuery('');
                      setShowCartOnly(false);
                    }}
                    className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition"
                  >
                    전체 업체 보기
                  </button>
                </div>
              )}
              <div className="pt-2 pb-24 xl:pb-20">
                {filteredVendors.length > 0 && (
                  <div className="pt-2 pb-24 xl:pb-20">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols- gap-4 md:gap-6">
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
              </div>
              {/* </div> */}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
