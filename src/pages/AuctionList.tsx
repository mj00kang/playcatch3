import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, ShieldCheck, Heart, Clock, Award, Sparkles, Check } from 'lucide-react';
import { dummyProducts, formatPrice } from '../data';
import { Countdown } from '../components/Countdown';
import { motion } from 'motion/react';
import { ProductImage } from '../components/ProductImage';

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  '아트토이': '독창적인 디자인과 예술적 감성을 품은 한정판 피규어 컬렉션',
  '스니커즈': '시간이 지나도 가치를 잃지 않는 아이코닉 스니커즈 컬렉션',
  '트레이딩 카드': '희귀한 일러스트와 최상의 보존 가치를 지닌 레전더리 TCG',
  'K-POP': '찬란했던 추억과 소장 가치가 가득한 한정판 아티스트 굿즈',
  '명품 / 럭셔리': '시간을 초월하는 기품하고 헤리티지를 담은 프리미엄 셀렉션',
  '시계': '정교한 엔지니어링과 영원히 기억될 명가들의 빈티지 타임피스',
  '카메라 / 렌즈': '아날로그 필름 감성과 정밀 광학 기술의 역사가 깃든 빈티지 카메라',
  'LP / 음반': '오리지널의 깊이 있는 선율과 고유한 디테일을 담은 희귀 바이닐',
  '레트로 게임': '그 시절 우리를 열광케 했던 추억 속 오리지널 고전 콘솔 & 패키지',
  '희귀 도서': '시간의 흔적과 고유한 장식미를 머금은 귀중한 빈티지 서적 & 매거진',
  '전체': '전 세계 수집가들이 열광하는 특별하고 희귀한 리미티드 경매 상품'
};

const getNormalizedCategory = (cat: string) => {
  if (cat === '명품' || cat.startsWith('명품')) return '명품 / 럭셔리';
  return cat;
};

export const AuctionList = () => {
  const [searchParams] = useSearchParams();
  const rawCategory = searchParams.get('category') || '전체';
  const initialCategory = getNormalizedCategory(rawCategory);
  const navigate = useNavigate();

  // Sorting and Filtering states
  const [activeSort, setActiveSort] = useState('closing'); // closing, popular, highPrice, newest
  const [activeFilter, setActiveFilter] = useState('all'); // all, inspected, certified, instant
  
  // Favorites persistence
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('collectra_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleToggleFavorite = (e: React.MouseEvent, productId: string) => {
    e.stopPropagation();
    setFavorites(prev => {
      const updated = prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId];
      try {
        localStorage.setItem('collectra_favorites', JSON.stringify(updated));
      } catch (err) {
        console.error("Error saving favorites", err);
      }
      return updated;
    });
  };

  const sortTabs = [
    { id: 'closing', label: '마감임박순' },
    { id: 'popular', label: '인기순' },
    { id: 'highPrice', label: '현재가 높은순' },
    { id: 'newest', label: '신규등록순' }
  ];

  const filterChips = [
    { id: 'all', label: '전체' },
    { id: 'certified', label: '인증판매자' },
    { id: 'instant', label: '즉시구매 가능' }
  ];

  // 1. Filter products by category
  const categoryProducts = dummyProducts.filter(p => {
    if (initialCategory === '전체') return true;
    return p.category === initialCategory;
  });

  // 2. Filter products by selected filter chip
  const filteredProducts = categoryProducts.filter(p => {
    if (activeFilter === 'certified') {
      return p.sellerRating?.includes('파워셀러') || p.sellerRating?.includes('탑셀러');
    }
    if (activeFilter === 'instant') {
      return p.instantPrice !== undefined;
    }
    return true;
  });

  // 3. Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (activeSort === 'closing') {
      return new Date(a.endTime).getTime() - new Date(b.endTime).getTime();
    }
    if (activeSort === 'popular') {
      return b.bidCount - a.bidCount;
    }
    if (activeSort === 'highPrice') {
      return b.currentBid - a.currentBid;
    }
    if (activeSort === 'newest') {
      return parseInt(b.id) - parseInt(a.id);
    }
    return 0;
  });

  const categoryDescription = CATEGORY_DESCRIPTIONS[initialCategory] || CATEGORY_DESCRIPTIONS['전체'];

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Top Header */}
      <header className="bg-white sticky top-0 z-40 px-5 pt-4 pb-3 border-b border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <motion.button 
              onClick={() => navigate('/')} 
              className="-ml-2 text-gray-900 p-1"
              whileTap={{ scale: 1.15 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <ChevronLeft size={28} strokeWidth={2.5} />
            </motion.button>
            <h1 className="text-[20px] font-black text-gray-900 tracking-tight">
              {initialCategory}
            </h1>
          </div>
          <motion.button 
            onClick={() => navigate('/search')} 
            className="text-gray-900 p-1"
            whileTap={{ scale: 1.15 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <Search size={24} />
          </motion.button>
        </div>
        
        {/* Category Subtitle line */}
        <p className="text-[12px] text-gray-400 font-medium tracking-tight mb-3">
          {categoryDescription}
        </p>

        {/* Sort Tabs (마감임박순, 인기순, 현재가 높은순, 신규등록순) */}
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pt-2 border-t border-gray-50 mb-3">
          {sortTabs.map(tab => {
            const isActive = activeSort === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSort(tab.id)}
                className={`whitespace-nowrap text-[13px] font-bold pb-2 relative transition-colors ${
                  isActive ? 'text-gray-900' : 'text-gray-400'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.div 
                    layoutId="activeSortUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5B3FD6]" 
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Filter Chips (전체, 검수완료, 인증판매자, 즉시구매 가능) */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-1 pt-1">
          {filterChips.map(chip => {
            const isActive = activeFilter === chip.id;
            return (
              <motion.button
                key={chip.id}
                onClick={() => setActiveFilter(chip.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap transition-colors flex items-center gap-1 ${
                  isActive 
                    ? 'bg-[#5B3FD6] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
                whileTap={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                {isActive && <Check size={11} strokeWidth={3} />}
                {chip.label}
              </motion.button>
            );
          })}
        </div>
      </header>

      {/* Grid of Product Cards */}
      {sortedProducts.length > 0 ? (
        <div className="p-5 grid grid-cols-2 gap-x-4 gap-y-6">
          {sortedProducts.map(product => {
            const isFav = favorites.includes(product.id);
            return (
              <div 
                key={product.id} 
                onClick={() => navigate(`/product/${product.id}`)}
                className="cursor-pointer group bg-white rounded-[24px] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col h-full animate-in fade-in slide-in-from-bottom-3 duration-300"
              >
                {/* Image Container with large image */}
                <div className="relative aspect-square bg-[#F8F9FA] p-4 flex items-center justify-center overflow-hidden shrink-0">
                  {/* Remaining Time Badge - Elegant Purple/Red */}
                  <div className="absolute bottom-3 left-3 bg-[#5B3FD6] border-2 border-[#5B3FD6] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1.5 z-10 shadow-sm leading-none">
                    <Clock size={10} className="stroke-[2.5]" />
                    <Countdown endTime={product.endTime} />
                  </div>
                  
                  {/* Heart Button */}
                  <motion.button 
                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm"
                    whileTap={{ scale: 1.25 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    onClick={(e) => handleToggleFavorite(e, product.id)}
                  >
                    <Heart size={16} className={isFav ? "fill-red-500 text-red-500" : "text-gray-400"} />
                  </motion.button>

                  <ProductImage 
                    productId={product.id}
                    defaultImage={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Info block */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Top badging */}
                    <div className="flex flex-wrap gap-1 mb-1.5">

                      {(product.sellerRating?.includes('파워') || product.sellerRating?.includes('탑')) && (
                        <div className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          <Award size={10} /> 인증판매자
                        </div>
                      )}
                    </div>

                    {/* Product Name */}
                    <h4 className="text-[13px] font-bold leading-[1.4] mb-2 text-gray-900 line-clamp-2 min-h-[36px]">
                      {product.title}
                    </h4>
                  </div>

                  {/* Pricing and bids */}
                  <div className="mt-2">
                    <div className="text-[10px] text-gray-400 mb-0.5 font-semibold">현재 입찰가</div>
                    <div className="text-[17px] font-black text-gray-900 leading-tight tracking-tight whitespace-nowrap">
                      {formatPrice(product.currentBid)}
                    </div>
                    <div className="flex justify-end items-center mt-1 pt-1 border-t border-gray-50">
                      {product.instantPrice && (
                        <span className="text-[10px] text-[#5B3FD6] font-extrabold bg-[#5B3FD6]/5 px-1 py-0.5 rounded whitespace-nowrap">즉시구매가 {formatPrice(product.instantPrice)}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-24 px-5 text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mb-4">
            <Search size={28} />
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">등록된 경매가 없습니다</h3>
          <p className="text-sm text-gray-400">선택한 필터 조건에 해당하는 경매 상품이 없습니다.</p>
        </div>
      )}
    </div>
  );
};
