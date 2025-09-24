import React, { useEffect, useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import StoresLists from '../components/selection/StoresLists';
import ContentsCards from '../components/card/ContentsCards';

interface Category {
  id: string;
  name: string;
  vendorCount: number;
}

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

export default function Vendors() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState('인기순');
  const [selectedVendors, setSelectedVendors] = useState<VendorData[]>([]);
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [showCartOnly, setShowCartOnly] = useState(false);

  // 좌측 필터 데이터
  const categories: Category[] = [
    { id: 'all', name: '전체', vendorCount: 151 },
    { id: 'hall', name: '웨딩홀', vendorCount: 45 },
    { id: 'studio', name: '스튜디오', vendorCount: 32 },
    { id: 'dress', name: '드레스', vendorCount: 28 },
    { id: 'makeup', name: '메이크업', vendorCount: 19 },
    { id: 'flower', name: '플라워', vendorCount: 15 },
    { id: 'catering', name: '케이터링', vendorCount: 12 },
  ];

  const regions: Category[] = [
    { id: 'all', name: '전체', vendorCount: 369 },
    { id: 'seoul', name: '서울', vendorCount: 156 },
    { id: 'gyeonggi', name: '경기', vendorCount: 89 },
    { id: 'incheon', name: '인천', vendorCount: 34 },
    { id: 'busan', name: '부산', vendorCount: 67 },
    { id: 'daegu', name: '대구', vendorCount: 23 },
  ];

  // 데모 데이터
  const [vendors] = useState<VendorData[]>([
    {
      id: '1',
      name: '그랜드 볼룸',
      category: 'hall',
      location: '강남구',
      originalPrice: 3500000,
      discountPrice: 3000000,
      discountPercent: 15,
      imageUrl:
        'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=600&fit=crop',
    },
    {
      id: '2',
      name: '엘리시움 웨딩홀',
      category: 'hall',
      location: '서초구',
      originalPrice: 2800000,
      discountPrice: 2500000,
      discountPercent: 10,
      imageUrl:
        'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop',
    },
    {
      id: '3',
      name: '로얄 팰리스',
      category: 'hall',
      location: '송파구',
      discountPrice: 4000000,
      imageUrl:
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=600&fit=crop',
    },
    {
      id: '4',
      name: '가든 웨딩홀',
      category: 'hall',
      location: '마포구',
      originalPrice: 2500000,
      discountPrice: 2000000,
      discountPercent: 20,
      imageUrl:
        'https://images.unsplash.com/photo-1510076857177-7470076d4098?w=800&h=600&fit=crop',
    },
    {
      id: '5',
      name: '크리스탈 홀',
      category: 'hall',
      location: '용산구',
      discountPrice: 3500000,
      imageUrl:
        'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&h=600&fit=crop',
    },
    {
      id: '6',
      name: '스카이 웨딩홀',
      category: 'hall',
      location: '강서구',
      originalPrice: 3200000,
      discountPrice: 2800000,
      discountPercent: 12,
      imageUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
    },
    {
      id: '7',
      name: '로맨틱 스튜디오',
      category: 'studio',
      location: '홍대',
      originalPrice: 900000,
      discountPrice: 800000,
      discountPercent: 10,
      imageUrl:
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
    },
    {
      id: '8',
      name: '클래식 포토',
      category: 'studio',
      location: '명동',
      discountPrice: 600000,
      imageUrl:
        'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
    },
    {
      id: '9',
      name: '모던 스튜디오',
      category: 'studio',
      location: '강남구',
      originalPrice: 1200000,
      discountPrice: 1000000,
      discountPercent: 17,
      imageUrl:
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop',
    },
    {
      id: '10',
      name: '베라왕 드레스',
      category: 'dress',
      location: '청담동',
      originalPrice: 2500000,
      discountPrice: 2000000,
      discountPercent: 20,
      imageUrl:
        'https://images.unsplash.com/photo-1594736797933-d0e501ba2fe6?w=800&h=600&fit=crop',
    },
    {
      id: '11',
      name: '프린세스 드레스',
      category: 'dress',
      location: '압구정',
      discountPrice: 1500000,
      imageUrl:
        'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&h=600&fit=crop',
    },
    {
      id: '12',
      name: '엘레강스 드레스',
      category: 'dress',
      location: '신사동',
      originalPrice: 1800000,
      discountPrice: 1200000,
      discountPercent: 33,
      imageUrl:
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=600&fit=crop',
    },
    {
      id: '13',
      name: '뷰티 메이크업 살롱',
      category: 'makeup',
      location: '압구정로',
      originalPrice: 80000,
      discountPrice: 60000,
      discountPercent: 25,
      imageUrl:
        'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop',
    },
    {
      id: '14',
      name: '글램 메이크업 스튜디오',
      category: 'makeup',
      location: '방배로',
      discountPrice: 70000,
      imageUrl:
        'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&h=600&fit=crop',
    },
    {
      id: '15',
      name: '퍼펙트 메이크업',
      category: 'makeup',
      location: '청담동',
      originalPrice: 120000,
      discountPrice: 90000,
      discountPercent: 25,
      imageUrl:
        'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop',
    },
  ]);

  // 빠른 칩 → 카테고리 매핑
  const chipToCategory: Record<string, string> = {
    스튜디오: 'studio',
    드레스: 'dress',
    '헤어·메이크업': 'makeup',
    플로리스트: 'flower',
    예식장: 'hall',
  };

  // 검색 필터(이름/지역 부분일치)
  const norm = (s: string) => s.replace(/\s+/g, '').toLowerCase();

  const filteredVendors = useMemo(() => {
    const q = norm(searchQuery);
    const baseList = showCartOnly ? selectedVendors : vendors;

    return baseList
      .filter((v) => {
        const catOk =
          selectedCategory === 'all' || v.category === selectedCategory;
        const regionOk = selectedRegion === 'all' || true; // 데모용
        const keywordOk =
          q.length === 0 ||
          norm(v.name).includes(q) ||
          norm(v.location).includes(q);
        return catOk && regionOk && keywordOk;
      })
      .sort((a, b) => {
        if (sortBy === '가격 낮은순') return a.discountPrice - b.discountPrice;
        if (sortBy === '가격 높은순') return b.discountPrice - a.discountPrice;
        if (sortBy === '할인률 높은순')
          return (b.discountPercent ?? 0) - (a.discountPercent ?? 0);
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
  const handleVendorClick = (id: string) => console.log('click:', id);

  const handleAddToCart = (vendor: VendorData) => {
    setSelectedVendors((prev) => {
      const exists = prev.find((v) => v.id === vendor.id);
      if (exists) {
        return prev.filter((v) => v.id !== vendor.id);
      } else {
        // 원본 vendor 데이터를 그대로 사용
        return [...prev, vendor];
      }
    });
  };
  const handleShowAll = () => setShowCartOnly(false);
  useEffect(() => {
    if (showCartOnly && selectedVendors.length === 0) setShowCartOnly(false);
  }, [showCartOnly, selectedVendors]);

  const isVendorSelected = (vendorId: string) =>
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
    <div className="min-h-screen bg-theme-bg">
      {/* Hero / 검색 */}
      <section className="w-full flex justify-center min-h-[180px] md:min-h-[220px] lg:min-h-[240px] py-10 md:py-14 pt-20 ">
        <div className="w-full max-w-[1200px] px-4 md:px-6">
          <div className="flex flex-col items-center text-center gap-5 md:gap-7">
            <h3 className="text-3xl md:text-3xl lg:text-4xl font-bold text-amber-900 mt-2 tracking-wide">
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
                  className="flex-1 bg-transparent outline-none text-amber-900 placeholder:text-amber-600/60 text-sm md:text-base [font-family:Georgia,serif]"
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

              {/* 빠른 카테고리 칩 */}
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {[
                  '스튜디오',
                  '드레스',
                  '헤어·메이크업',
                  '플로리스트',
                  '예식장',
                  '스냅',
                  '영상',
                ].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      if (!searchQuery.includes(tag)) {
                        setSearchQuery((q) => (q ? `${q} ${tag}` : tag));
                      }
                      const mapped = chipToCategory[tag];
                      if (mapped) setSelectedCategory(mapped);
                    }}
                    className="px-3 py-1.5 rounded-full text-xs md:text-sm border border-amber-300/60 bg-amber-50/70 text-amber-800 hover:bg-amber-100 hover:border-amber-400 transition-all"
                  >
                    #{tag}
                  </button>
                ))}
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
                        'rounded-lg px-4 py-3 text-sm font-medium',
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
                            'px-2 py-1 rounded-full text-sm font-bold',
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
                        <span className="font-bold">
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
                          <span className="bg-amber-600 text-white text-sm font-bold px-2 py-1 rounded-full">
                            {selectedVendors.length}
                          </span>
                          <span className="text-amber-800 font-medium text-sm">
                            선택한 업체
                          </span>
                        </div>
                        <span className="text-amber-900 font-bold text-xs">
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
    w-full rounded-lg px-4 py-2.5 text-sm font-medium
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

            {/* 업체 리스트 */}
            <section id="vendors-list" className="flex-1 min-w-0">
              {!showCartOnly &&
                (selectedCategory !== 'all' || searchQuery.trim() !== '') && (
                  <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-blue-900 mb-2">
                          필터링된 결과
                        </h3>
                        <div className="space-y-1 text-sm text-blue-700">
                          {selectedCategory !== 'all' && (
                            <div className="flex items-center gap-2">
                              <span className="font-medium">카테고리:</span>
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
                              <span className="font-medium">검색어:</span>
                              <span className="bg-blue-100 px-2 py-1 rounded-full">
                                "{searchQuery.trim()}"
                              </span>
                            </div>
                          )}
                          {selectedRegion !== 'all' && (
                            <div className="flex items-center gap-2">
                              <span className="font-medium">지역:</span>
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
                  <span className="text-2xl font-semibold text-amber-900">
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
                  className="text-sm md:text-base rounded-lg border border-amber-200 bg-white px-4 py-3 shadow-sm w-full sm:w-auto focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-200 [font-family:Georgia,serif] text-amber-900"
                >
                  <option>인기순</option>
                  <option>가격 낮은순</option>
                  <option>가격 높은순</option>
                  <option>할인률 높은순</option>
                </select>
              </div>
              {/* 검색 결과가 없을 때 */}
              {filteredVendors.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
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
                          originalPrice={v.originalPrice}
                          discountPrice={v.discountPrice}
                          discountPercent={v.discountPercent}
                          imageUrl={v.imageUrl}
                          onClick={() => handleVendorClick(v.id)}
                          onAddToCart={handleAddToCart}
                          isSelected={isVendorSelected(v.id)}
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
