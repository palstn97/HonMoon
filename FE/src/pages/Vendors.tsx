// import React, { useState } from 'react';
// import { Search } from 'lucide-react';
// import StoresLists from '../components/selection/StoresLists';
// import ContentsCards from '../components/card/ContentsCards';
// import CartCard from '../components/card/CartCard';

// interface Category {
//   id: string;
//   name: string;
//   vendorCount: number;
// }

// interface VendorData {
//   id: string;
//   name: string;
//   category: string;
//   location: string;
//   originalPrice?: number;
//   discountPrice: number;
//   discountPercent?: number;
//   imageUrl: string;
// }

// export default function Vendors() {
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [selectedRegion, setSelectedRegion] = useState('all');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [isFocused, setIsFocused] = useState<boolean>(false);
//   const [sortBy, setSortBy] = useState('인기순');
//   const [selectedVendors, setSelectedVendors] = useState<VendorData[]>([]);

//   // 좌측 필터 데이터
//   const categories: Category[] = [
//     { id: 'all', name: '전체', vendorCount: 151 },
//     { id: 'hall', name: '웨딩홀', vendorCount: 45 },
//     { id: 'studio', name: '스튜디오', vendorCount: 32 },
//     { id: 'dress', name: '드레스', vendorCount: 28 },
//     { id: 'makeup', name: '메이크업', vendorCount: 19 },
//     { id: 'flower', name: '플라워', vendorCount: 15 },
//     { id: 'catering', name: '케이터링', vendorCount: 12 },
//   ];

//   const regions: Category[] = [
//     { id: 'all', name: '전체', vendorCount: 369 },
//     { id: 'seoul', name: '서울', vendorCount: 156 },
//     { id: 'gyeonggi', name: '경기', vendorCount: 89 },
//     { id: 'incheon', name: '인천', vendorCount: 34 },
//     { id: 'busan', name: '부산', vendorCount: 67 },
//     { id: 'daegu', name: '대구', vendorCount: 23 },
//   ];

//   // 데모 데이터
//   const [vendors] = useState<VendorData[]>([
//     {
//       id: '1',
//       name: '그랜드 볼룸',
//       category: 'hall',
//       location: '강남구',
//       originalPrice: 3500000,
//       discountPrice: 3000000,
//       discountPercent: 15,
//       imageUrl:
//         'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=600&fit=crop',
//     },
//     {
//       id: '2',
//       name: '엘리시움 웨딩홀',
//       category: 'hall',
//       location: '서초구',
//       originalPrice: 2800000,
//       discountPrice: 2500000,
//       discountPercent: 10,
//       imageUrl:
//         'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop',
//     },
//     {
//       id: '3',
//       name: '로얄 팰리스',
//       category: 'hall',
//       location: '송파구',
//       discountPrice: 4000000,
//       imageUrl:
//         'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=600&fit=crop',
//     },
//     {
//       id: '4',
//       name: '가든 웨딩홀',
//       category: 'hall',
//       location: '마포구',
//       originalPrice: 2500000,
//       discountPrice: 2000000,
//       discountPercent: 20,
//       imageUrl:
//         'https://images.unsplash.com/photo-1510076857177-7470076d4098?w=800&h=600&fit=crop',
//     },
//     {
//       id: '5',
//       name: '크리스탈 홀',
//       category: 'hall',
//       location: '용산구',
//       discountPrice: 3500000,
//       imageUrl:
//         'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&h=600&fit=crop',
//     },
//     {
//       id: '6',
//       name: '스카이 웨딩홀',
//       category: 'hall',
//       location: '강서구',
//       originalPrice: 3200000,
//       discountPrice: 2800000,
//       discountPercent: 12,
//       imageUrl:
//         'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
//     },
//     {
//       id: '7',
//       name: '로맨틱 스튜디오',
//       category: 'studio',
//       location: '홍대',
//       originalPrice: 900000,
//       discountPrice: 800000,
//       discountPercent: 10,
//       imageUrl:
//         'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
//     },
//     {
//       id: '8',
//       name: '클래식 포토',
//       category: 'studio',
//       location: '명동',
//       discountPrice: 600000,
//       imageUrl:
//         'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
//     },
//     {
//       id: '9',
//       name: '모던 스튜디오',
//       category: 'studio',
//       location: '강남구',
//       originalPrice: 1200000,
//       discountPrice: 1000000,
//       discountPercent: 17,
//       imageUrl:
//         'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop',
//     },
//     {
//       id: '10',
//       name: '베라왕 드레스',
//       category: 'dress',
//       location: '청담동',
//       originalPrice: 2500000,
//       discountPrice: 2000000,
//       discountPercent: 20,
//       imageUrl:
//         'https://images.unsplash.com/photo-1594736797933-d0e501ba2fe6?w=800&h=600&fit=crop',
//     },
//     {
//       id: '11',
//       name: '프린세스 드레스',
//       category: 'dress',
//       location: '압구정',
//       discountPrice: 1500000,
//       imageUrl:
//         'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&h=600&fit=crop',
//     },
//     {
//       id: '12',
//       name: '엘레강스 드레스',
//       category: 'dress',
//       location: '신사동',
//       originalPrice: 1800000,
//       discountPrice: 1200000,
//       discountPercent: 33,
//       imageUrl:
//         'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=600&fit=crop',
//     },
//     {
//       id: '13',
//       name: '뷰티 메이크업 살롱',
//       category: 'makeup',
//       location: '압구정로',
//       originalPrice: 80000,
//       discountPrice: 60000,
//       discountPercent: 25,
//       imageUrl:
//         'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop',
//     },
//     {
//       id: '14',
//       name: '글램 메이크업 스튜디오',
//       category: 'makeup',
//       location: '방배로',
//       discountPrice: 70000,
//       imageUrl:
//         'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&h=600&fit=crop',
//     },
//     {
//       id: '15',
//       name: '퍼펙트 메이크업',
//       category: 'makeup',
//       location: '청담동',
//       originalPrice: 120000,
//       discountPrice: 90000,
//       discountPercent: 25,
//       imageUrl:
//         'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop',
//     },
//   ]);

//   const filteredVendors = vendors.filter((v) => {
//     const catOk = selectedCategory === 'all' || v.category === selectedCategory;
//     const regionOk = selectedRegion === 'all' || true;
//     return catOk && regionOk;
//   });

//   // 핸들러
//   const handleCategoryClick = (id: string) => setSelectedCategory(id);
//   const handleRegionClick = (id: string) => setSelectedRegion(id);
//   const handleVendorClick = (id: string) => console.log('click:', id);

//   const handleAddToCart = (vendor: VendorData) => {
//     const vendorWithCategory = { ...vendor, category: selectedCategory };
//     setSelectedVendors((prev) => {
//       const exists = prev.find((v) => v.id === vendor.id);
//       if (exists) {
//         return prev.filter((v) => v.id !== vendor.id);
//       } else {
//         return [...prev, vendorWithCategory];
//       }
//     });
//   };

//   const handleRemoveFromCart = (vendorId: string) => {
//     setSelectedVendors((prev) => prev.filter((v) => v.id !== vendorId));
//   };

//   const handleClearAllCart = () => {
//     setSelectedVendors([]);
//   };

//   const isVendorSelected = (vendorId: string) => {
//     return selectedVendors.some((v) => v.id === vendorId);
//   };

//   return (
//     <div className="absolute inset-0 bg-theme-bg overflow-auto">
//       <div className="pt-24">
//         <section
//         className="
//           w-full flex justify-center
//           min-h-[200px] md:min-h-[240px] lg:min-h-[260px]
//           /* 안쪽 여백: 위/아래도 넉넉하게 */
//           py-8 md:py-10
//         "
//       >
//         <div className="w-full max-w-[8000px] px-6">
//           {/* 중앙 정렬 + 세로 간격 */}
//           <div className="flex flex-col items-center text-center gap-6 mt:gap-8 md:gap-8">
//             <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-4">
//               웨딩 업체 찾기
//             </h3>

//             <div className="w-full max-w-xl">
//               <div
//                 className={`flex items-center bg-white rounded-full shadow-md ring-2 transition-all duration-200 px-3 py-4 md:py-5 ${
//                   isFocused ? 'ring-yellow-500' : 'ring-gray-200'
//                 }`}
//               >
//                 {/* 입력 */}
//                 <div className="flex-1 flex items-center gap-3 pl-5 pr-5 h-14 md:h-6">
//                   <Search className="w-5 h-5 text-gray-500" />
//                   <input
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     onFocus={() => setIsFocused(true)}
//                     onBlur={() => setIsFocused(false)}
//                     placeholder="업체명을 검색하세요"
//                     className="w-full outline-none text-gray-800 placeholder:text-gray-400 text-lg"
//                   />
//                 </div>
//                 {/* 검색 버튼 */}
//                 {/* <button
//                   type="button"
//                   className="ml-2 bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold px-5 md:px-6 py-2 rounded-full shadow"
//                   onClick={() => console.log("search:", searchQuery)}
//                 >
//                   검색
//                 </button> */}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ───────── Content ───────── */}
//       <main className="w-full flex justify-center">
//         <div className="w-full max-w-[1200px] px-6">
//           <div className="flex gap-10">
//             <aside className="w-[300px] shrink-0 flex flex-col gap-10 [&>*]:w-full [&>*]:box-border">
//               <div className="w-full box-border">
//                 <StoresLists
//                   title="업체 종류"
//                   categories={categories}
//                   selectedCategory={selectedCategory}
//                   onCategoryClick={handleCategoryClick}
//                 />
//               </div>

//               <div className="w-full box-border">
//                 <StoresLists
//                   title="지역"
//                   categories={regions}
//                   selectedCategory={selectedRegion}
//                   onCategoryClick={handleRegionClick}
//                 />
//               </div>

//               <div className="w-full box-border">
//                 <CartCard
//                   className="w-full box-border"
//                   selectedVendors={selectedVendors}
//                   onRemoveVendor={handleRemoveFromCart}
//                   onClearAll={handleClearAllCart}
//                 />
//               </div>
//             </aside>

//             {/* 우측 리스트 */}
//             <section className="flex-1">
//               {/* 헤더: 타이틀 + 정렬 */}
//               <div className="mb-6 flex items-center justify-between">
//                 <div className="flex items-baseline gap-2">
//                   <h2 className="text-xl font-semibold text-gray-900">
//                     {filteredVendors.length}개 업체
//                   </h2>
//                   <span className="text-gray-500 text-sm">
//                     {selectedCategory === 'all'
//                       ? '전체 업체'
//                       : categories.find((c) => c.id === selectedCategory)?.name}
//                   </span>
//                 </div>

//                 <select
//                   value={sortBy}
//                   onChange={(e) => setSortBy(e.target.value)}
//                   className="text-sm rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm"
//                 >
//                   <option>인기순</option>
//                   <option>가격 낮은순</option>
//                   <option>가격 높은순</option>
//                   <option>할인률 높은순</option>
//                 </select>
//               </div>

//               {/* 카드 그리드 */}
//               <div className="pt-2 pb-28">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {filteredVendors.map((v) => (
//                     <ContentsCards
//                       key={v.id}
//                       id={v.id}
//                       name={v.name}
//                       location={v.location}
//                       originalPrice={v.originalPrice}
//                       discountPrice={v.discountPrice}
//                       discountPercent={v.discountPercent}
//                       imageUrl={v.imageUrl}
//                       onClick={() => handleVendorClick(v.id)}
//                       onAddToCart={handleAddToCart}
//                       isSelected={isVendorSelected(v.id)}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </section>
//           </div>
//         </div>
//       </main>
//       </div>
//     </div>
//   );
// }


import React, { useState } from 'react';
import { Search } from 'lucide-react';
import StoresLists from '../components/selection/StoresLists';
import ContentsCards from '../components/card/ContentsCards';
import CartCard from '../components/card/CartCard';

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

  const filteredVendors = vendors.filter((v) => {
    const catOk = selectedCategory === 'all' || v.category === selectedCategory;
    const regionOk = selectedRegion === 'all' || true;
    return catOk && regionOk;
  });

  // 핸들러
  const handleCategoryClick = (id: string) => setSelectedCategory(id);
  const handleRegionClick = (id: string) => setSelectedRegion(id);
  const handleVendorClick = (id: string) => console.log('click:', id);

  const handleAddToCart = (vendor: VendorData) => {
    const vendorWithCategory = { ...vendor, category: selectedCategory };
    setSelectedVendors((prev) => {
      const exists = prev.find((v) => v.id === vendor.id);
      if (exists) {
        return prev.filter((v) => v.id !== vendor.id);
      } else {
        return [...prev, vendorWithCategory];
      }
    });
  };

  const handleRemoveFromCart = (vendorId: string) => {
    setSelectedVendors((prev) => prev.filter((v) => v.id !== vendorId));
  };

  const handleClearAllCart = () => {
    setSelectedVendors([]);
  };

  const isVendorSelected = (vendorId: string) => {
    return selectedVendors.some((v) => v.id === vendorId);
  };

  return (
    <div className="min-h-screen bg-theme-bg">
      <section className="w-full flex justify-center min-h-[200px] md:min-h-[240px] lg:min-h-[260px] py-8 md:py-10">
        <div className="w-full max-w-[8000px] px-6">
          {/* 중앙 정렬 + 세로 간격 */}
          <div className="flex flex-col items-center text-center gap-6 mt:gap-8 md:gap-8">
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-4">
              웨딩 업체 찾기
            </h3>

            <div className="w-full max-w-xl">
              <div
                className={`flex items-center bg-white rounded-full shadow-md ring-2 transition-all duration-200 px-3 py-4 md:py-5 ${
                  isFocused ? 'ring-yellow-500' : 'ring-gray-200'
                }`}
              >
                {/* 입력 */}
                <div className="flex-1 flex items-center gap-3 pl-5 pr-5 h-14 md:h-6">
                  <Search className="w-5 h-5 text-gray-500" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="업체명을 검색하세요"
                    className="w-full outline-none text-gray-800 placeholder:text-gray-400 text-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Content ───────── */}
      <main className="w-full flex justify-center">
        <div className="w-full max-w-[1200px] px-6">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
            <aside className="w-full lg:w-[300px] lg:shrink-0 flex flex-col gap-6 lg:gap-10">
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

              <div className="w-full">
                <CartCard
                  className="w-full"
                  selectedVendors={selectedVendors}
                  onRemoveVendor={handleRemoveFromCart}
                  onClearAll={handleClearAllCart}
                />
              </div>
            </aside>

            {/* 우측 리스트 */}
            <section className="flex-1">
              {/* 헤더: 타이틀 + 정렬 */}
              <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {filteredVendors.length}개 업체
                  </h2>
                  <span className="text-gray-500 text-sm">
                    {selectedCategory === 'all'
                      ? '전체 업체'
                      : categories.find((c) => c.id === selectedCategory)?.name}
                  </span>
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm w-full sm:w-auto"
                >
                  <option>인기순</option>
                  <option>가격 낮은순</option>
                  <option>가격 높은순</option>
                  <option>할인률 높은순</option>
                </select>
              </div>

              {/* 카드 그리드 */}
              <div className="pt-2 pb-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}