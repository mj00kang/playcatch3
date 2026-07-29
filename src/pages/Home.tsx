import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight, ShieldCheck, Lock, Package, Grid3X3, Search, Award, Heart, CheckSquare, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { dummyProducts, formatPrice } from '../data';
import { Countdown } from '../components/Countdown';
import { cn } from '../lib/utils';
import { get, set } from 'idb-keyval';
import { motion } from 'motion/react';
import { ProductImage } from '../components/ProductImage';

type Banner = {
  image: string;
  link: string;
};

const defaultBanners: Banner[] = [
  { image: "https://storage.cloud.google.com/playcatch/05_sneaker_banner.webp", link: "/auctions?category=스니커즈" },
  { image: "https://storage.cloud.google.com/playcatch/03_art_toy_banner.webp", link: "/auctions?category=아트토이" },
  { image: "https://storage.cloud.google.com/playcatch/02_trading_card_banner.webp", link: "/auctions?category=트레이딩%20카드" },
  { image: "https://storage.cloud.google.com/playcatch/01_retro_game_banner.webp", link: "/auctions?category=명품" },
  { image: "https://storage.cloud.google.com/playcatch/04_kpop_goods_banner.webp", link: "/auctions" },
];

const defaultCategories = [
  { name: '아트토이', image: 'https://storage.cloud.google.com/playcatch/08_art_toy.webp' },
  { name: '스니커즈', image: 'https://storage.cloud.google.com/playcatch/07_sneakers.webp' },
  { name: '트레이딩 카드', image: 'https://storage.cloud.google.com/playcatch/06_trading_card.webp' },
  { name: 'K-POP', image: 'https://storage.cloud.google.com/playcatch/01_kpop_light.webp' },
  { name: '카메라 / 렌즈', image: 'https://storage.cloud.google.com/playcatch/05_vintage_camera.webp' },
  { name: 'LP / 음반', image: 'https://storage.cloud.google.com/playcatch/04_vinyl_player.webp' },
  { name: '레트로 게임', image: 'https://storage.cloud.google.com/playcatch/03_retro_handheld.webp' },
  { name: '희귀 도서', image: 'https://storage.cloud.google.com/playcatch/02_rare_books.webp' },
];

let globalActiveTab = '메인';
let cachedBanners: Banner[] | null = null;
let cachedCategories: typeof defaultCategories | null = null;

export const Home = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(globalActiveTab);
  const [banners, setBanners] = useState<Banner[]>(cachedBanners || defaultBanners);
  const [bannersLoaded, setBannersLoaded] = useState(!!cachedBanners);
  const [categories, setCategories] = useState(cachedCategories || defaultCategories);
  const [categoriesLoaded, setCategoriesLoaded] = useState(!!cachedCategories);

  // Load banners on mount
  useEffect(() => {
    // Always use defaultBanners to ensure latest hardcoded URLs are displayed
    setBanners(defaultBanners);
    set('app_banners', defaultBanners).catch(console.error);
    cachedBanners = defaultBanners;
    setBannersLoaded(true);

    // Always use defaultCategories to ensure latest hardcoded URLs are displayed
    setCategories(defaultCategories);
    set('app_categories', defaultCategories).catch(console.error);
    cachedCategories = defaultCategories;
    setCategoriesLoaded(true);
  }, []);

  // Update global state when local state changes
  useEffect(() => {
    globalActiveTab = activeTab;
  }, [activeTab]);

  useEffect(() => {
    if (bannersLoaded) {
      set('app_banners', banners).catch((e) => {
        console.error("IndexedDB error saving banners", e);
        alert("배너 이미지 저장 중 오류가 발생했습니다.");
      });
      cachedBanners = banners;
    }
  }, [banners, bannersLoaded]);

  useEffect(() => {
    if (categoriesLoaded) {
      set('app_categories', categories).catch((e) => {
        console.error("IndexedDB error saving categories", e);
        alert("카테고리 이미지 저장 중 오류가 발생했습니다.");
      });
      cachedCategories = categories;
    }
  }, [categories, categoriesLoaded]);

  const tabs = ['메인', '마감임박', '인기경매', '신규출품'];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners]);

  const handleBannerClick = () => {
    navigate(banners[currentSlide].link);
  };

  const premiumProduct = dummyProducts[0];
  const hotProducts = dummyProducts.slice(1, 4);

  const nowTime = new Date().getTime();
  const closingSoonProducts = dummyProducts.filter(p => {
    const diff = new Date(p.endTime).getTime() - nowTime;
    return diff > 0 && diff <= 3 * 60 * 60 * 1000 && p.category !== '명품 / 럭셔리' && p.category !== '시계';
  }).sort((a, b) => new Date(a.endTime).getTime() - new Date(b.endTime).getTime());

  const popularProducts = dummyProducts
    .filter(p => p.category !== '명품 / 럭셔리' && p.category !== '시계')
    .sort((a, b) => b.bidCount - a.bidCount);

  const newProducts = dummyProducts
    .filter(p => p.category !== '명품 / 럭셔리' && p.category !== '시계')
    .sort((a, b) => new Date(b.endTime).getTime() - new Date(a.endTime).getTime());

  return (
    <div className="pb-10">
      <Header onLogoClick={() => { setActiveTab('메인'); globalActiveTab = '메인'; navigate('/'); window.scrollTo(0,0); }} />

      
      {/* Tabs */}
      <div className="flex px-5 pt-2 pb-4 overflow-x-auto hide-scrollbar gap-6 border-b border-gray-100">
        {tabs.map(tab => (
          <motion.button 
            key={tab}
            onClick={() => { setActiveTab(tab); globalActiveTab = tab; }}
            className={cn(
              "whitespace-nowrap font-semibold text-[15px] relative transition-colors",
              activeTab === tab ? "text-gray-900" : "text-gray-400"
            )}
            whileTap={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-[#5E42C5]" />
            )}
          </motion.button>
        ))}
      </div>

      {activeTab === '마감임박' ? (
        <div className="px-5 pt-6 pb-8">
           <h3 className="text-[18px] font-bold flex items-center gap-1.5 text-gray-900 tracking-tight mb-4">
              3시간 이내 마감 임박 상품 ⚡️
            </h3>
            {closingSoonProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                {closingSoonProducts.map(product => {
                  return (
                    <div 
                      key={product.id} 
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="cursor-pointer group bg-white rounded-[24px] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col h-full animate-in fade-in slide-in-from-bottom-3 duration-300"
                    >
                      <div className="relative aspect-square bg-[#F8F9FA] p-4 flex items-center justify-center overflow-hidden shrink-0">
                        <div className="absolute bottom-3 left-3 bg-[#5B3FD6] border-2 border-[#5B3FD6] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1.5 z-10 shadow-sm leading-none">
                          <Clock size={10} className="stroke-[2.5]" />
                          <Countdown endTime={product.endTime} />
                        </div>
                        <ProductImage 
                          productId={product.id}
                          defaultImage={product.image} 
                          alt={product.title} 
                          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-[13px] font-bold leading-[1.4] mb-2 text-gray-900 line-clamp-2 min-h-[36px]">
                            {product.title}
                          </h4>
                        </div>
                        <div className="mt-2">
                          <div className="text-[10px] text-gray-400 mb-0.5 font-semibold">현재 입찰가</div>
                          <div className="text-[17px] font-black text-gray-900 leading-tight tracking-tight whitespace-nowrap">
                            {formatPrice(product.currentBid)}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10 text-gray-500 font-medium text-[13px]">
                3시간 이내에 마감되는 상품이 없습니다.
              </div>
            )}
        </div>
      ) : activeTab === '메인' ? (
        <div className="px-5 pt-6 pb-8">
          {/* Hero Banner Slider */}
        <div 
          onClick={handleBannerClick}
          className="relative w-full cursor-pointer shadow-sm overflow-hidden bg-gray-50"
          style={{ aspectRatio: '816/520', borderRadius: '24px', transform: 'translateZ(0)' }}
        >
          <div 
            className="flex h-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {banners.map((banner, index) => (
              <img 
                key={index}
                src={banner.image} 
                alt={`Hero Banner ${index + 1}`}
                className="w-full h-full object-cover shrink-0"
              />
            ))}
          </div>

          {/* Slider Dots */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center items-center gap-1.5 z-30">
            {banners.map((_, index) => (
              <div 
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentSlide(index);
                }}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 pointer-events-auto cursor-pointer relative",
                  currentSlide === index ? "w-4 bg-[#5E42C5]" : "w-1.5 bg-white/60 hover:bg-white/95"
                )}
              />
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-4 gap-y-5 gap-x-1.5 mt-6 mb-2 py-1 px-1 justify-items-center">
          {categories.map((cat, i) => (
            <motion.div 
              key={i} 
              className="flex flex-col items-center group relative w-[64px]"
              whileTap={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              onClick={() => navigate(`/auctions?category=${cat.name}`)}
            >
              <div 
                className="w-[58px] h-[58px] mb-1.5 bg-[#F8F9FA] flex items-center justify-center overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] group-hover:shadow-md transition shrink-0 relative cursor-pointer"
                style={{ borderRadius: '18px' }}
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <span 
                className="text-[10px] sm:text-[11px] font-bold text-gray-700 text-center leading-tight cursor-pointer tracking-tighter"
              >
                {cat.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Hot Auctions */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[18px] font-bold flex items-center gap-1.5 text-gray-900 tracking-tight">
              지금 가장 뜨거운 경매 🔥
            </h3>
            <motion.button 
              onClick={() => navigate('/auctions')}
              className="text-[12px] text-gray-500 flex items-center font-medium cursor-pointer"
              whileTap={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              전체보기 <ArrowRight size={12} className="ml-0.5" />
            </motion.button>
          </div>

          <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-5 px-5 pb-4">
            {hotProducts.map((product, idx) => {
              const staticData = [
                { title: 'BE@RBRICK 1000% Jean-Michel Basquiat', price: 780000, bids: 36, time: '01:08:23' },
                { title: 'Air Jordan 1 Retro High OG', price: 1280000, bids: 18, time: '00:23:04' },
                { title: '포켓몬 카드 PSA 10', price: 2150000, bids: 28, time: '01:18:14' },
              ];
              const data = staticData[idx] || staticData[0];
              
              return (
              <div 
                key={product.id} 
                onClick={() => navigate(`/product/${product.id}`)}
                className="cursor-pointer group bg-white p-2.5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition flex flex-col"
                style={{ borderRadius: '18px', minHeight: '220px', minWidth: '145px', maxWidth: '145px' }}
              >
                <div className="relative w-full rounded-[14px] bg-[#F8F9FA] mb-3 overflow-hidden flex items-center justify-center shrink-0" style={{ height: '120px' }}>
                  <div className="absolute bottom-2 left-2 bg-[#5B3FD6] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1.5 z-10 shadow-sm leading-none">
                    <Clock size={10} className="stroke-[2.5]" />
                    {data.time}
                  </div>
                  <ProductImage 
                    productId={product.id}
                    defaultImage={product.image} 
                    alt={data.title} 
                    className="w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                    style={{ height: '105px' }}
                  />
                </div>
                <div className="flex-1 flex flex-col">
                  <h4 className="text-[12px] font-medium leading-[1.3] mb-1.5 text-gray-900 line-clamp-2">
                    {data.title}
                  </h4>
                  <div className="mt-auto">
                    <div className="text-[10px] text-gray-400 mb-0.5">현재 입찰가</div>
                    <div className="text-[15px] font-bold text-gray-900 mb-1 tracking-tight whitespace-nowrap">{formatPrice(data.price)}</div>
                  </div>
                </div>
              </div>
            )})}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-4 bg-white shadow-sm rounded-[24px] p-5 flex justify-between items-start border border-gray-100">
          <div className="flex-1 flex flex-col items-center gap-2.5 px-2 border-r border-gray-100 last:border-0 cursor-pointer text-center group">
            <div className="w-10 h-10 rounded-full bg-[#5E42C5]/10 flex items-center justify-center shrink-0 group-hover:bg-[#5E42C5] transition-colors duration-300">
              <Lock size={20} className="text-[#5E42C5] group-hover:text-white fill-[#5E42C5] group-hover:fill-white transition-colors duration-300" />
            </div>
            <div>
              <div className="text-[13px] font-bold text-gray-900 mb-1 tracking-tight">안전결제</div>
              <div className="text-[11px] text-gray-500 leading-[1.4] tracking-tight break-keep">에스크로 결제로<br/>안전하게 보호해요</div>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center gap-2.5 px-2 border-r border-gray-100 last:border-0 cursor-pointer text-center group">
            <div className="w-10 h-10 rounded-full bg-[#5E42C5]/10 flex items-center justify-center shrink-0 group-hover:bg-[#5E42C5] transition-colors duration-300">
              <Package size={20} className="text-[#5E42C5] group-hover:text-white transition-colors duration-300" />
            </div>
            <div>
              <div className="text-[13px] font-bold text-gray-900 mb-1 tracking-tight">전용배송</div>
              <div className="text-[11px] text-gray-500 leading-[1.4] tracking-tight break-keep">전용 포장으로<br/>안전하게 배송해요</div>
            </div>
          </div>
        </div>
      </div>
            ) : activeTab === '인기경매' ? (
        <div className="px-5 pt-6 pb-8">
           <h3 className="text-[18px] font-bold flex items-center gap-1.5 text-gray-900 tracking-tight mb-4">
              가장 뜨거운 인기 경매 상품 🔥
            </h3>
            {popularProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                {popularProducts.map(product => {
                  return (
                    <div 
                      key={product.id} 
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="cursor-pointer group bg-white rounded-[24px] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col h-full animate-in fade-in slide-in-from-bottom-3 duration-300"
                    >
                      <div className="relative aspect-square bg-[#F8F9FA] p-4 flex items-center justify-center overflow-hidden shrink-0">
                        <div className="absolute bottom-3 left-3 bg-[#5B3FD6] border-2 border-[#5B3FD6] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1.5 z-10 shadow-sm leading-none">
                          <Clock size={10} className="stroke-[2.5]" />
                          <Countdown endTime={product.endTime} />
                        </div>
                        <ProductImage 
                          productId={product.id}
                          defaultImage={product.image} 
                          alt={product.title} 
                          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-[13px] font-bold leading-[1.4] mb-2 text-gray-900 line-clamp-2 min-h-[36px]">
                            {product.title}
                          </h4>
                        </div>
                        <div className="mt-2">
                          <div className="flex items-center gap-2 mb-1.5 text-[10px] text-gray-500 font-medium">
                            <span className="flex items-center gap-0.5"><Heart size={10} /> {product.bidCount * 3}</span>
                            <span className="flex items-center gap-0.5">입찰 {product.bidCount}</span>
                          </div>
                          <div className="text-[17px] font-black text-gray-900 leading-tight tracking-tight whitespace-nowrap">
                            {formatPrice(product.currentBid)}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10 text-gray-500 font-medium text-[13px]">
                상품이 없습니다.
              </div>
            )}
        </div>
            ) : activeTab === '신규출품' ? (
        <div className="px-5 pt-6 pb-8">
           <h3 className="text-[18px] font-bold flex items-center gap-1.5 text-gray-900 tracking-tight mb-4">
              방금 올라온 신규 경매 상품 ✨
            </h3>
            {newProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                {newProducts.map(product => {
                  return (
                    <div 
                      key={product.id} 
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="cursor-pointer group bg-white rounded-[24px] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col h-full animate-in fade-in slide-in-from-bottom-3 duration-300"
                    >
                      <div className="relative aspect-square bg-[#F8F9FA] p-4 flex items-center justify-center overflow-hidden shrink-0">
                        <div className="absolute bottom-3 left-3 bg-[#5B3FD6] border-2 border-[#5B3FD6] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1.5 z-10 shadow-sm leading-none">
                          <Clock size={10} className="stroke-[2.5]" />
                          <Countdown endTime={product.endTime} />
                        </div>
                        <ProductImage 
                          productId={product.id}
                          defaultImage={product.image} 
                          alt={product.title} 
                          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-[13px] font-bold leading-[1.4] mb-2 text-gray-900 line-clamp-2 min-h-[36px]">
                            {product.title}
                          </h4>
                        </div>
                        <div className="mt-2">
                          <div className="flex items-center gap-2 mb-1.5 text-[10px] text-gray-500 font-medium">
                            <span className="flex items-center gap-0.5"><Heart size={10} /> {product.bidCount * 3}</span>
                            <span className="flex items-center gap-0.5">입찰 {product.bidCount}</span>
                          </div>
                          <div className="text-[17px] font-black text-gray-900 leading-tight tracking-tight whitespace-nowrap">
                            {formatPrice(product.currentBid)}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10 text-gray-500 font-medium text-[13px]">
                상품이 없습니다.
              </div>
            )}
        </div>
      ) : (
        <div className="px-5 pt-10 pb-8 text-center text-gray-500 font-medium text-[14px]">
          서비스 준비 중입니다.
        </div>
      )}
    </div>
  );
};
