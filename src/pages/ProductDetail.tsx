import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Heart, ShieldCheck, Lock, Package, ChevronRight, Info, AlertCircle, Sparkles, Clock } from 'lucide-react';
import { dummyProducts, formatPrice } from '../data';
import { Countdown } from '../components/Countdown';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { get, set } from 'idb-keyval';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find product from dummy data, fallback to first product
  const product = dummyProducts.find(p => p.id === id) || dummyProducts[0];
  
  // Local states
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentBid, setCurrentBid] = useState(product.currentBid);
  const [bidCount, setBidCount] = useState(product.bidCount);
  const [productImage, setProductImage] = useState(product.image);
  
  // Modal states
  const [isBidSheetOpen, setIsBidSheetOpen] = useState(false);
  const [bidInputValue, setBidInputValue] = useState('');
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isBuyConfirmOpen, setIsBuyConfirmOpen] = useState(false);
  const [isBuySuccessOpen, setIsBuySuccessOpen] = useState(false);

  // Reset states and load custom product image from DB (IndexedDB) when product changes
  useEffect(() => {
    // Reset to current product's static values first
    setProductImage(product.image);
    setCurrentBid(product.currentBid);
    setBidCount(product.bidCount);
    setBidInputValue('');

    get(`product_image_${product.id}`)
      .then((customImage) => {
        if (customImage) {
          setProductImage(customImage as string);
        }
      })
      .catch((err) => {
        console.error("Failed to load product image from DB:", err);
      });
  }, [product.id, product.image, product.currentBid, product.bidCount]);

  const handleProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          // Create an Image object to handle client-side resizing and compression via Canvas
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 1000;
            const MAX_HEIGHT = 1000;
            let width = img.width;
            let height = img.height;

            // Calculate new dimensions preserving the aspect ratio
            if (width > height) {
              if (width > MAX_WIDTH) {
                height *= MAX_WIDTH / width;
                width = MAX_WIDTH;
              }
            } else {
              if (height > MAX_HEIGHT) {
                width *= MAX_HEIGHT / height;
                height = MAX_HEIGHT;
              }
            }

            canvas.width = width;
            canvas.height = height;
            
            const ctx = canvas.getContext('2d');
            if (ctx) {
              // Fill canvas with white background to prevent black margins in PNG to JPG conversion
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(0, 0, width, height);
              ctx.drawImage(img, 0, 0, width, height);
              
              // Compress to JPEG with 0.85 quality (drastically reduces size from MBs to ~100KB)
              const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
              
              setProductImage(compressedDataUrl);
              
              // Save compressed base64 to IndexedDB
              set(`product_image_${product.id}`, compressedDataUrl)
                .then(() => {
                  alert(`이미지 최적화 성공! 대용량 원본 파일이 최적화 규격(최대 1000px, JPG 85% 압축)으로 스마트 리사이징되어 데이터베이스(DB)에 안전하게 저장되었습니다.`);
                })
                .catch((err) => {
                  console.error("Failed to save product image to IndexedDB:", err);
                  alert("데이터베이스 저장에 실패했습니다.");
                });
            }
          };
          img.src = result;
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Load favorite status from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('collectra_favorites');
      if (saved) {
        const favs = JSON.parse(saved) as string[];
        setIsFavorite(favs.includes(product.id));
      } else {
        setIsFavorite(false);
      }
    } catch (e) {
      console.error(e);
      setIsFavorite(false);
    }
  }, [product.id]);

  // Toggle favorite status and save to localStorage
  const handleToggleFavorite = () => {
    setIsFavorite(prev => {
      const next = !prev;
      try {
        const saved = localStorage.getItem('collectra_favorites');
        let favs = saved ? JSON.parse(saved) as string[] : [];
        if (next) {
          if (!favs.includes(product.id)) favs.push(product.id);
        } else {
          favs = favs.filter(x => x !== product.id);
        }
        localStorage.setItem('collectra_favorites', JSON.stringify(favs));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  const handleQuickAdd = (amount: number) => {
    const nextBid = currentBid + amount;
    setBidInputValue(nextBid.toLocaleString('ko-KR'));
  };

  const handleInstantBid = () => {
    setIsConfirmOpen(true);
  };

  const handleConfirmInstantBid = () => {
    const nextBid = currentBid + 10000;
    setCurrentBid(nextBid);
    setBidCount(prev => prev + 1);
    setIsConfirmOpen(false);
    setIsSuccessOpen(true);
  };

  const handleInstantBuy = () => {
    setIsBuyConfirmOpen(true);
  };

  const handleConfirmInstantBuy = () => {
    setCurrentBid(instantPriceVal);
    setBidCount(prev => prev + 1);
    setIsBuyConfirmOpen(false);
    setIsBuySuccessOpen(true);
  };

  const handleOpenBidSheet = () => {
    // Propose default next bid (+10,000 won)
    const nextBid = currentBid + 10000;
    setBidInputValue(nextBid.toLocaleString('ko-KR'));
    setIsBidSheetOpen(true);
  };

  const handleBidInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    if (raw) {
      setBidInputValue(parseInt(raw).toLocaleString('ko-KR'));
    } else {
      setBidInputValue('');
    }
  };

  const handleSubmitBid = () => {
    const numericValue = parseInt(bidInputValue.replace(/[^0-9]/g, ''));
    
    if (!numericValue) {
      setAlertMessage('입찰 금액을 정확하게 입력해주세요.');
      return;
    }

    if (numericValue <= currentBid) {
      setAlertMessage('현재 입찰가보다 높은 금액을 입력해주세요');
      return;
    }

    // Success state
    setCurrentBid(numericValue);
    setBidCount(prev => prev + 1);
    
    // Save to local storage
    try {
      const saved = localStorage.getItem('collectra_my_bids');
      let myBids = saved ? JSON.parse(saved) : [];
      const existingIdx = myBids.findIndex((b: any) => b.productId === product.id);
      if (existingIdx !== -1) {
        myBids[existingIdx].myBid = numericValue;
        myBids[existingIdx].timestamp = Date.now();
        myBids[existingIdx].status = 'winning';
      } else {
        myBids.push({ productId: product.id, myBid: numericValue, status: 'winning', timestamp: Date.now() });
      }
      localStorage.setItem('collectra_my_bids', JSON.stringify(myBids));
    } catch (err) {
      console.error(err);
    }

    setIsBidSheetOpen(false);
    setAlertMessage(null);
    setIsSuccessOpen(true);
  };

  // Safe pricing tags
  const startPriceVal = product.startPrice || Math.floor(product.currentBid * 0.7);
  const instantPriceVal = product.instantPrice || Math.floor(product.currentBid * 1.5);

  return (
    <div className="bg-white min-h-screen flex flex-col pb-28">
      {/* Top sticky header */}
      <header className="fixed top-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md z-40 px-5 h-14 flex items-center justify-between border-b border-gray-100">
        <motion.button 
          onClick={() => navigate('/')} 
          className="p-1 -ml-2 text-gray-900"
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <ChevronLeft size={28} strokeWidth={2.5} />
        </motion.button>
        <span className="font-extrabold text-[15px] text-gray-800 tracking-tight">경매 상세 페이지</span>
        <div className="w-8"></div>
      </header>

      {/* Main content viewport */}
      <div className="pt-14 flex-1">
        
        {/* Large Product Image container */}
        <div className="mx-4 mt-4 aspect-square bg-[#F8F9FA] rounded-[32px] relative overflow-hidden cursor-pointer group z-10">
          <input
            type="file"
            accept="image/*"
            onChange={handleProductImageUpload}
            className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer border-0 outline-none ring-0 focus:outline-none focus:ring-0 select-none appearance-none bg-transparent rounded-[32px]"
            title="클릭해서 제품 이미지 업로드"
          />
          <img 
            src={productImage} 
            alt={product.title} 
            className="w-full h-full object-cover rounded-[32px] absolute inset-0 group-hover:scale-105 transition-transform duration-500"
          />

          {/* Subtle change overlay indicating it is clickable */}
          <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1.5 pointer-events-none z-10 backdrop-blur-sm shadow-sm transition group-hover:bg-black/75">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
            클릭하여 제품 이미지 교체 (DB 저장)
          </div>
        </div>

        {/* Core Product Info */}
        <div className="px-5 pt-6 pb-4">
          <span className="text-[12px] font-extrabold text-[#5B3FD6] bg-[#5B3FD6]/10 px-2.5 py-1 rounded-md tracking-tight uppercase">
            {product.category}
          </span>
          <h1 className="text-[22px] font-black text-gray-900 leading-tight mt-3 mb-4 tracking-tight">
            {product.title}
          </h1>

          {/* Current bid and countdown banner */}
          <div className="bg-[#F8F9FA] rounded-[24px] p-5 border border-gray-100 mb-6">
            <div className="flex justify-between items-center">
              <div className="flex flex-col items-center justify-center text-center flex-1">
                <span className="text-[11px] text-gray-400 font-bold block mb-1">현재 최고 입찰가</span>
                <span className="text-[28px] font-black text-[#5B3FD6] tracking-tight text-center whitespace-nowrap">
                  {formatPrice(currentBid)}
                </span>
              </div>
              <div className="w-[1px] h-8 bg-gray-100 mx-2"></div>
              <div className="flex flex-col items-center justify-center text-center flex-1">
                <span className="text-[11px] text-gray-400 font-bold block mb-1">남은 시간</span>
                <div className="bg-[#5B3FD6] px-4 py-2.5 rounded-full text-white font-extrabold text-[14px] flex items-center justify-center gap-2 shadow-sm leading-none">
                  <Clock size={16} className="stroke-[2.5]" />
                  <Countdown endTime={product.endTime} />
                </div>
              </div>
            </div>

            <div className="h-[1px] bg-gray-100 w-full my-4"></div>

            {/* Starting price & Instant buy price row */}
            <div className="grid grid-cols-2 gap-4 text-[12px] font-semibold text-gray-500">
              <div className="bg-white p-2.5 rounded-xl border border-gray-50">
                <span className="text-gray-400 block text-[10px] mb-0.5">시작가</span>
                <span className="text-gray-800 font-bold text-[14px] whitespace-nowrap">{formatPrice(startPriceVal)}</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-gray-50">
                <span className="text-[#5B3FD6] block text-[10px] mb-0.5">즉시구매가</span>
                <span className="text-[#5B3FD6] font-extrabold text-[14px] whitespace-nowrap">{formatPrice(instantPriceVal)}</span>
              </div>
            </div>

          </div>

          {/* Product Specifications & Table */}
          <div className="mb-8">
            <h3 className="font-extrabold text-[15px] mb-3 text-gray-900 tracking-tight">상세 상품 정보</h3>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden divide-y divide-gray-50 text-[13px]">
              <div className="flex justify-between items-center p-3.5">
                <span className="text-gray-400 font-semibold">상품 상태</span>
                <span className="font-bold text-[#5B3FD6]">{product.condition || 'S급 (미시착 신품)'}</span>
              </div>
              <div className="flex justify-between items-center p-3.5">
                <span className="text-gray-400 font-semibold">구성품</span>
                <span className="font-bold text-gray-800">{product.components || '오리지널 박스 포함 풀구성'}</span>
              </div>

              <div className="flex justify-between items-center p-3.5">
                <span className="text-gray-400 font-semibold">판매자 등급</span>
                <span className="font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded text-[12px]">
                  {product.sellerRating || '일반판매자 ★4.5'}
                </span>
              </div>
            </div>
          </div>

          {/* Product Description */}
          <div className="mb-8">
            <h3 className="font-extrabold text-[15px] mb-3 text-gray-900 tracking-tight">상품 설명</h3>
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <p className="text-[13px] text-gray-600 leading-relaxed font-medium whitespace-pre-wrap">
                {product.description || '이 상품은 소장용으로 철저하게 온도 및 습도가 조절된 공간에서 전용 보호필름을 씌워 엄격하게 관리 보존해 온 희소가치가 매우 큰 리미티드 컬렉션입니다.'}
              </p>
            </div>
          </div>

          {/* Instruction guides */}
          <div className="space-y-4 mb-6">
            {/* Safe payment guide */}
            <div className="bg-indigo-50/30 border border-indigo-50 rounded-2xl p-4 flex gap-3">
              <Lock size={20} className="text-[#5B3FD6] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-black text-[13px] text-gray-900 mb-1">안전결제 안내</h4>
                <p className="text-[11px] text-gray-500 leading-normal font-medium">
                  COLLECTRA 안전결제 서비스가 자동 적용됩니다. 구매자의 대금은 에스크로 계좌에 안전하게 보관되며, 상품 검수가 완료되고 구매가 최종 확정되면 판매자에게 정산되므로 사기 위험 없이 안심하고 거래할 수 있습니다.
                </p>
              </div>
            </div>

            {/* Dedicated delivery guide */}
            <div className="bg-purple-50/30 border border-purple-50 rounded-2xl p-4 flex gap-3">
              <Package size={20} className="text-[#5B3FD6] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-black text-[13px] text-gray-900 mb-1">전용배송 안내</h4>
                <p className="text-[11px] text-gray-500 leading-normal font-medium">
                  수집품의 소중한 가치를 지키기 위해 COLLECTRA만의 맞춤형 전용 포장 패키지로 안전하게 발송됩니다. 고가 및 파손 위험이 높은 상품은 완충 처리가 보강된 전용 물류 차량과 전문 파트너를 통해 수령인에게 안전하게 대면 인도됩니다.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Action Bar at the Bottom */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 px-4 pt-3 pb-safe-4 pb-5 z-40">
        <div className="flex gap-2">
          {/* Heart Button */}
          <motion.button 
            onClick={handleToggleFavorite}
            className="w-11 shrink-0 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition"
            whileTap={{ scale: 1.12 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <Heart size={22} className={cn(isFavorite && "fill-red-500 text-red-500")} />
          </motion.button>
          
          {/* Bid Settings Button */}
          <motion.button 
            onClick={handleOpenBidSheet}
            className="px-2.5 border border-gray-200 bg-gray-50/50 text-gray-700 rounded-xl font-bold text-[12px] cursor-pointer hover:bg-gray-100 transition-colors flex items-center justify-center shrink-0"
            whileTap={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 450, damping: 15 }}
          >
            입찰 설정
          </motion.button>

          {/* Instant Buy Button */}
          <motion.button 
            onClick={handleInstantBuy}
            className="flex-1 bg-amber-600 text-white py-2.5 rounded-xl font-black text-[13px] cursor-pointer hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/20 flex flex-col items-center justify-center leading-none"
            whileTap={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 450, damping: 15 }}
          >
            <span className="text-[9px] opacity-90 font-bold mb-0.5">즉시 구매</span>
            <span className="font-extrabold text-[12px] whitespace-nowrap">{formatPrice(instantPriceVal)}</span>
          </motion.button>

          {/* Instant Bid Button */}
          <motion.button 
            onClick={handleInstantBid}
            className="flex-1 bg-[#5B3FD6] text-white py-2.5 rounded-xl font-black text-[13px] cursor-pointer hover:bg-[#4c32b5] transition-colors shadow-lg shadow-indigo-600/20 flex flex-col items-center justify-center leading-none"
            whileTap={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 450, damping: 15 }}
          >
            <span className="text-[9px] opacity-90 font-bold mb-0.5">최소가 즉시 입찰</span>
            <span className="font-extrabold text-[12px] whitespace-nowrap">{formatPrice(currentBid + 10000)}</span>
          </motion.button>
        </div>
      </div>

      {/* 1. Dynamic Bid Sheet Modal Overlay */}
      <AnimatePresence>
        {isBidSheetOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBidSheetOpen(false)}
              className="fixed inset-0 bg-black/50 z-[100] flex items-end justify-center"
            >
              {/* Bottom Sheet wrapper */}
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-white rounded-t-[32px] p-5 pb-safe-6 shadow-2xl relative z-[110]"
              >
                {/* Drag bar indicator */}
                <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />

                <h3 className="text-lg font-black text-gray-900 mb-2">경매 입찰하기</h3>
                <p className="text-xs text-gray-400 font-bold mb-4">현재가보다 높은 금액을 단위에 맞춰 입찰해주세요.</p>

                {/* Pricing values */}
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex justify-between items-center mb-4 text-[13px]">
                  <div>
                    <span className="text-gray-400 font-bold">현재 입찰 최고가</span>
                    <span className="block text-[18px] font-black text-[#5B3FD6] whitespace-nowrap">{formatPrice(currentBid)}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-400 font-bold">최소 입찰 금액</span>
                    <span className="block text-[14px] font-extrabold text-red-500 whitespace-nowrap">{formatPrice(currentBid + 10000)}</span>
                  </div>
                </div>

                {/* Input block */}
                <div className="mb-5">
                  <label className="block text-xs font-black text-gray-700 mb-2">내 입찰 금액 입력</label>
                  <div className="relative w-full mb-2.5">
                    <input 
                      type="text" 
                      value={bidInputValue}
                      onChange={handleBidInputChange}
                      placeholder={`예: ${(currentBid + 10000).toLocaleString('ko-KR')}`}
                      className="w-full p-4 bg-[#F8F9FA] border-2 border-gray-200 rounded-xl text-right pr-12 font-black text-[20px] focus:outline-none focus:border-[#5B3FD6] transition"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">원</span>
                  </div>

                  {/* Quick price increase chips */}
                  <div className="flex gap-2">
                    {[10000, 30000, 50000, 100000].map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => handleQuickAdd(amount)}
                        className="flex-1 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-[11px] font-bold text-gray-700 transition active:scale-95"
                      >
                        +{amount >= 10000 ? `${amount / 10000}만` : amount.toLocaleString()}원
                      </button>
                    ))}
                  </div>
                </div>

                {/* Error Banner if any */}
                {alertMessage && (
                  <div className="bg-red-50 text-red-600 text-xs font-bold p-3.5 rounded-xl flex items-center gap-2 mb-4 border border-red-100">
                    <AlertCircle size={16} />
                    <span>{alertMessage}</span>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex gap-3">
                  <button 
                    onClick={() => {
                      setIsBidSheetOpen(false);
                      setAlertMessage(null);
                    }}
                    className="w-1/3 py-4 border-2 border-gray-100 bg-gray-50/50 rounded-xl font-bold text-[14px]"
                  >
                    취소
                  </button>
                  <motion.button 
                    onClick={handleSubmitBid}
                    className="flex-1 bg-[#5B3FD6] text-white py-4 rounded-xl font-extrabold text-[14px]"
                    whileTap={{ scale: 0.97 }}
                  >
                    입찰하기
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 2. Confirm dialog */}
      <AnimatePresence>
        {isConfirmOpen && (
          <div className="fixed inset-0 bg-black/60 z-[190] flex items-center justify-center p-5 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-[32px] p-6 w-full max-w-[320px] shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-[#5B3FD6]/10 rounded-full flex items-center justify-center text-[#5B3FD6] mb-5">
                <AlertCircle size={32} className="text-[#5B3FD6]" />
              </div>
              <h3 className="text-xl font-black mb-2">입찰 확인</h3>
              <p className="text-gray-600 mb-2 font-medium text-[13px] leading-relaxed">
                해당 금액으로 즉시 입찰하시겠습니까?
              </p>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl w-full p-3 mb-6">
                <span className="text-[11px] text-gray-400 font-bold block mb-0.5">입찰 금액</span>
                <span className="text-[18px] font-black text-[#5B3FD6] whitespace-nowrap">{formatPrice(currentBid + 10000)}</span>
              </div>
              <div className="flex gap-2.5 w-full">
                <button 
                  onClick={() => setIsConfirmOpen(false)}
                  className="flex-1 py-3.5 bg-gray-100 text-gray-700 font-bold text-[13px] rounded-xl hover:bg-gray-200 active:scale-98 transition"
                >
                  취소
                </button>
                <motion.button 
                  onClick={handleConfirmInstantBid}
                  className="flex-1 py-3.5 bg-[#5B3FD6] text-white font-black text-[13px] rounded-xl shadow-md shadow-indigo-600/10 hover:bg-[#4c32b5] transition"
                  whileTap={{ scale: 0.96 }}
                >
                  입찰 확정
                </motion.button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Success dialog */}
      <AnimatePresence>
        {isSuccessOpen && (
          <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-5 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-[32px] p-6 w-full max-w-[320px] shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-[#5B3FD6]/10 rounded-full flex items-center justify-center text-[#5B3FD6] mb-5">
                <Sparkles size={32} className="fill-[#5B3FD6]/20" />
              </div>
              <h3 className="text-xl font-black mb-2">입찰 완료</h3>
              <p className="text-gray-600 mb-8 font-medium text-[13px] leading-relaxed">
                입찰이 완료되었습니다.<br/>
                현재 최고 입찰자 상태입니다!
              </p>
              <motion.button 
                onClick={() => setIsSuccessOpen(false)}
                className="w-full bg-[#5B3FD6] text-white font-extrabold h-13 rounded-xl shadow-md shadow-indigo-600/10"
                whileTap={{ scale: 0.96 }}
              >
                확인
              </motion.button>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Buy Confirm dialog */}
      <AnimatePresence>
        {isBuyConfirmOpen && (
          <div className="fixed inset-0 bg-black/60 z-[190] flex items-center justify-center p-5 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-[32px] p-6 w-full max-w-[320px] shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-600 mb-5">
                <AlertCircle size={32} className="text-amber-600" />
              </div>
              <h3 className="text-xl font-black mb-2">즉시 구매 확인</h3>
              <p className="text-gray-600 mb-2 font-medium text-[13px] leading-relaxed">
                해당 금액으로 즉시 구매하시겠습니까?
              </p>
              <div className="bg-amber-50/50 border border-amber-100 rounded-2xl w-full p-3 mb-6">
                <span className="text-[11px] text-amber-500 font-bold block mb-0.5">즉시 구매 가격</span>
                <span className="text-[18px] font-black text-amber-600 whitespace-nowrap">{formatPrice(instantPriceVal)}</span>
              </div>
              <div className="flex gap-2.5 w-full">
                <button 
                  onClick={() => setIsBuyConfirmOpen(false)}
                  className="flex-1 py-3.5 bg-gray-100 text-gray-700 font-bold text-[13px] rounded-xl hover:bg-gray-200 active:scale-98 transition"
                >
                  취소
                </button>
                <motion.button 
                  onClick={handleConfirmInstantBuy}
                  className="flex-1 py-3.5 bg-amber-600 text-white font-black text-[13px] rounded-xl shadow-md shadow-amber-600/10 hover:bg-amber-700 transition"
                  whileTap={{ scale: 0.96 }}
                >
                  구매 확정
                </motion.button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. Buy Success dialog */}
      <AnimatePresence>
        {isBuySuccessOpen && (
          <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-5 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-[32px] p-6 w-full max-w-[320px] shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-600 mb-5">
                <Sparkles size={32} className="fill-amber-500/20" />
              </div>
              <h3 className="text-xl font-black mb-2">구매 완료</h3>
              <p className="text-gray-600 mb-8 font-medium text-[13px] leading-relaxed">
                즉시 구매가 성공적으로 완료되었습니다!<br/>
                낙찰 축하드립니다.
              </p>
              <motion.button 
                onClick={() => setIsBuySuccessOpen(false)}
                className="w-full bg-amber-600 text-white font-extrabold h-13 rounded-xl shadow-md shadow-amber-600/10 hover:bg-amber-700 transition"
                whileTap={{ scale: 0.96 }}
              >
                확인
              </motion.button>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
