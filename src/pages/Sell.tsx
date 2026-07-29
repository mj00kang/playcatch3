import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Camera, ShieldCheck, X, Search, CheckCircle2, ClipboardList, Truck, Landmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db, storage } from '../lib/firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { compressImage } from '../lib/imageCompressor';

type Step = 'productInfo' | 'auctionCondition' | 'listingComplete';

export const Sell = () => {
  const navigate = useNavigate();
  
  const [step, setStep] = useState<Step>('productInfo');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    productName: "",
    category: "",
    description: "",
    images: [] as { url: string, file: File }[],
    startPrice: "",
    buyNowPrice: "",
    auctionDuration: "7일",
    shippingMethod: "택배 배송",
  });

  const [showCategorySheet, setShowCategorySheet] = useState(false);

  const categories = [
    "아트토이", "스니커즈", "트레이딩 카드", "K-POP", 
    "명품 / 럭셔리", "시계", "카메라 / 렌즈", "LP / 음반", 
    "레트로 게임", "희귀 도서"
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileList = Array.from(files).slice(0, 10 - formData.images.length) as File[];
      const newImages = fileList.map(file => ({ url: URL.createObjectURL(file), file }));
      setFormData(prev => ({ ...prev, images: [...prev.images, ...newImages] }));
    }
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const goBack = () => {
    if (step === 'productInfo') navigate('/');
    else if (step === 'auctionCondition') setStep('productInfo');
    else navigate('/');
  };

  const onNextProductInfo = () => {
    if (!formData.productName) return alert("상품명을 입력해주세요.");
    if (!formData.category) return alert("카테고리를 선택해주세요.");
    if (!formData.description) return alert("상세 설명을 입력해주세요.");
    if (formData.images.length === 0) return alert("상품 사진을 1장 이상 등록해주세요.");
    setStep('auctionCondition');
  };

  const onNextAuctionCondition = async () => {
    if (!formData.startPrice) return alert("시작가를 입력해주세요.");
    const startP = parseInt(formData.startPrice.replace(/,/g, ''), 10);
    if (isNaN(startP) || startP <= 0) return alert("올바른 시작가를 입력해주세요.");
    
    if (formData.buyNowPrice) {
      const buyNowP = parseInt(formData.buyNowPrice.replace(/,/g, ''), 10);
      if (buyNowP <= startP) return alert("즉시 판매가는 시작가보다 높아야 합니다.");
    }
    
    setIsSubmitting(true);
    try {
      setUploadStatus('이미지 압축 중...');
      const uploadedUrls: string[] = [];
      const sellerId = 'current_user_123'; // Example seller ID
      const productId = crypto.randomUUID();

      for (let i = 0; i < formData.images.length; i++) {
        const file = formData.images[i].file;
        if (!file) {
          // If it's demo data, the image might just be a string URL
          uploadedUrls.push(formData.images[i] as any);
          continue;
        }
        
        const compressed = await compressImage(file);
        
        setUploadStatus(`Firebase 업로드 중... (${i + 1}/${formData.images.length})`);
        
        const fileName = `${crypto.randomUUID()}.webp`;
        const fileRef = ref(storage, `products/${sellerId}/${productId}/${fileName}`);
        
        const metadata = {
          contentType: "image/webp",
          customMetadata: {
            originalFileName: file.name,
            migratedAt: new Date().toISOString(),
            source: "playcatch-new-upload"
          }
        };

        const uploadTask = uploadBytesResumable(fileRef, compressed.blob, metadata);
        
        const downloadURL = await new Promise<string>((resolve, reject) => {
          uploadTask.on(
            'state_changed',
            (snapshot) => {
              const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
              setUploadStatus(`Firebase 업로드 중... (${i + 1}/${formData.images.length}) ${progress}%`);
            },
            reject,
            async () => resolve(await getDownloadURL(uploadTask.snapshot.ref))
          );
        });
        
        uploadedUrls.push(downloadURL);
      }

      setUploadStatus('상품 등록 중...');
      const docRef = doc(collection(db, 'products'), productId);
      await setDoc(docRef, {
        id: productId,
        title: formData.productName,
        category: formData.category,
        description: formData.description,
        startPrice: startP,
        buyNowPrice: formData.buyNowPrice ? parseInt(formData.buyNowPrice.replace(/,/g, ''), 10) : null,
        currentPrice: startP,
        sellerId,
        imageUrls: uploadedUrls,
        status: 'active',
        createdAt: serverTimestamp(),
        imageMigrationStatus: 'completed',
        imageMigratedAt: serverTimestamp()
      });
      
      setShowCompletionModal(true);
    } catch (err: any) {
      console.error(err);
      alert('등록 중 오류가 발생했습니다: ' + err.message);
    } finally {
      setIsSubmitting(false);
      setUploadStatus('');
    }
  };

  const formatNumber = (val: string) => {
    const num = val.replace(/[^0-9]/g, '');
    return num ? Number(num).toLocaleString() : '';
  };

  return (
    <div className="bg-white min-h-screen pb-24 font-sans text-gray-900">
      {step !== 'listingComplete' && (
        <header className="bg-white sticky top-0 z-40 h-14 flex items-center border-b border-gray-100 relative">
          <button onClick={goBack} className="absolute left-3 text-gray-900 p-2">
            <ChevronLeft size={24} strokeWidth={2.5} />
          </button>
          <h1 className="text-[16px] font-bold w-full text-center">
            {step === 'productInfo' ? '상품 등록' : '경매 조건 설정'}
          </h1>
        </header>
      )}

      {/* Step 1: Product Info */}
      {step === 'productInfo' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-5 pb-32">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[18px] font-bold text-gray-900">기본 정보</h2>
            <button
              onClick={() => {
                setFormData({
                  ...formData,
                  productName: "나이키 에어 조던 1 레트로 하이 OG 시카고 2015",
                  category: "스니커즈",
                  description: "상태 A급입니다. 실착 3회 미만이고 박스, 여분 끈 풀구성입니다. 빠르게 처분합니다.",
                  images: ["https://images.unsplash.com/photo-1552346154-21d32810baa3?auto=format&fit=crop&w=400&q=80"],
                  startPrice: "300,000",
                  buyNowPrice: "500,000"
                });
              }}
              className="px-3 py-1.5 bg-indigo-50 text-[#5B3FD6] rounded-lg text-[12px] font-bold"
            >
              데모 데이터
            </button>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-[14px] font-bold mb-2 text-gray-900">상품명 <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={formData.productName}
                onChange={e => setFormData({...formData, productName: e.target.value})}
                placeholder="상품명을 입력하세요" 
                className="w-full h-12 bg-white border border-gray-200 rounded-xl px-4 text-[14px] focus:outline-none focus:border-[#5B3FD6] transition-colors" 
              />
            </div>

            <div>
              <label className="block text-[14px] font-bold mb-2 text-gray-900">카테고리 <span className="text-red-500">*</span></label>
              <button 
                type="button"
                onClick={() => setShowCategorySheet(true)}
                className={`w-full h-12 bg-white border border-gray-200 rounded-xl px-4 text-[14px] text-left flex items-center justify-between ${!formData.category ? 'text-gray-400' : 'text-gray-900'}`}
              >
                {formData.category || "카테고리를 선택하세요"}
                <ChevronLeft size={16} className="text-gray-400 rotate-180" />
              </button>
            </div>

            <div>
              <label className="block text-[14px] font-bold mb-2 text-gray-900">상세 설명 <span className="text-red-500">*</span></label>
              <div className="relative">
                <textarea 
                  value={formData.description}
                  onChange={e => {
                    if (e.target.value.length <= 3000) {
                      setFormData({...formData, description: e.target.value})
                    }
                  }}
                  placeholder={`상품의 특징, 상태, 구성품 등을\n자세히 입력해주세요.`} 
                  className="w-full h-32 bg-white border border-gray-200 rounded-xl p-4 pb-8 text-[14px] focus:outline-none focus:border-[#5B3FD6] transition-colors resize-none leading-relaxed"
                />
                <div className="absolute bottom-3 right-4 text-[12px] text-gray-400 font-medium">
                  {formData.description.length} / 3000
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-bold mb-1 text-gray-900">상품 사진 <span className="text-red-500">*</span></label>
              <p className="text-[13px] text-gray-500 mb-3">최대 10장까지 등록 가능 ({formData.images.length}/10)</p>
              
              <div className="w-full">
                <button 
                  type="button" 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-28 bg-white border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 transition"
                >
                  <Camera size={26} className="mb-2 text-gray-700" />
                  <span className="text-[14px] font-medium text-gray-800">사진 추가</span>
                  <span className="text-[12px] text-gray-500 mt-1">또는 드래그 앤 드롭</span>
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  multiple 
                  className="hidden" 
                />
              </div>

              {formData.images.length > 0 && (
                <div className="flex gap-3 overflow-x-auto hide-scrollbar mt-4 pb-2">
                  {formData.images.map((imgObj, idx) => {
                    const src = typeof imgObj === 'string' ? imgObj : (imgObj as any).url;
                    return (
                    <div key={idx} className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden border border-gray-200">
                      <img src={src} alt={`preview-${idx}`} className="w-full h-full object-cover" />
                      <button 
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 w-5 h-5 bg-black/50 rounded-full flex items-center justify-center text-white"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  )})}
                </div>
              )}
            </div>
          </div>
          
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 max-w-md mx-auto z-40">
            <button 
              onClick={onNextProductInfo}
              className="w-full h-[52px] bg-[#5B3FD6] text-white rounded-[14px] font-bold text-[16px] shadow-sm hover:bg-[#4d36a3] transition"
            >
              다음
            </button>
          </div>
        </motion.div>
      )}

      {/* Step 2: Auction Condition */}
      {step === 'auctionCondition' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-5 pb-32">
          <h2 className="text-[20px] font-extrabold mb-6">시작가·기간·배송 방식 설정</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-[14px] font-bold mb-1">시작가 <span className="text-[#5B3FD6]">*</span></label>
              <p className="text-[12px] text-gray-500 mb-2">경매의 시작 가격을 입력해주세요.</p>
              <div className="relative">
                <input 
                  type="text" 
                  value={formData.startPrice}
                  onChange={e => setFormData({...formData, startPrice: formatNumber(e.target.value)})}
                  placeholder="100,000" 
                  className="w-full h-12 bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl px-4 text-[15px] font-bold text-right pr-8 focus:outline-none focus:border-[#5B3FD6] focus:bg-white" 
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">원</span>
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-bold mb-1">즉시 판매가</label>
              <p className="text-[12px] text-gray-500 mb-2">즉시 판매를 원하는 가격을 입력하세요.</p>
              <div className="relative">
                <input 
                  type="text" 
                  value={formData.buyNowPrice}
                  onChange={e => setFormData({...formData, buyNowPrice: formatNumber(e.target.value)})}
                  placeholder="600,000" 
                  className="w-full h-12 bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl px-4 text-[15px] font-bold text-right pr-8 focus:outline-none focus:border-[#5B3FD6] focus:bg-white" 
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">원</span>
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-bold mb-2">경매 기간</label>
              <div className="relative">
                <select 
                  value={formData.auctionDuration}
                  onChange={e => setFormData({...formData, auctionDuration: e.target.value})}
                  className="w-full h-12 bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl px-4 text-[14px] focus:outline-none focus:border-[#5B3FD6] focus:bg-white appearance-none"
                >
                  <option value="1일">1일</option>
                  <option value="3일">3일</option>
                  <option value="5일">5일</option>
                  <option value="7일">7일</option>
                  <option value="10일">10일</option>
                </select>
                <ChevronLeft size={16} className="text-gray-400 rotate-[270deg] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-bold mb-2">배송 방법</label>
              <div className="relative">
                <select 
                  value={formData.shippingMethod}
                  onChange={e => setFormData({...formData, shippingMethod: e.target.value})}
                  className="w-full h-12 bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl px-4 text-[14px] focus:outline-none focus:border-[#5B3FD6] focus:bg-white appearance-none"
                >
                  <option value="택배 배송">택배 배송</option>
                  <option value="직접 전달">직접 전달</option>
                  <option value="전용 배송">전용 배송</option>
                </select>
                <ChevronLeft size={16} className="text-gray-400 rotate-[270deg] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>


          </div>

          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 max-w-md mx-auto z-40">
            <button 
              onClick={onNextAuctionCondition}
              disabled={isSubmitting}
              className="w-full h-[52px] bg-[#5B3FD6] text-white rounded-[14px] font-bold text-[16px] shadow-sm hover:bg-[#4d36a3] transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? uploadStatus || '처리 중...' : '출품 완료'}
            </button>
          </div>
        </motion.div>
      )}

      {/* Completion Modal */}
      <AnimatePresence>
        {showCompletionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-xl flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-5">
                <CheckCircle2 size={32} />
              </div>
              <h2 className="text-[20px] font-extrabold text-gray-900 mb-2 tracking-tight">출품이 완료되었습니다</h2>
              <p className="text-[14px] text-gray-500 mb-6 leading-relaxed">
                상품이 경매 목록에 등록되었습니다.
              </p>

              <div className="w-full bg-[#F8F9FA] rounded-2xl p-4 text-left space-y-2.5 mb-6">
                <div className="flex justify-between items-center gap-4">
                  <span className="text-gray-500 text-[13px] shrink-0">상품명</span>
                  <span className="font-bold text-gray-900 text-[13px] text-right truncate">{formData.productName}</span>
                </div>
                <div className="flex justify-between items-center gap-4">
                  <span className="text-gray-500 text-[13px] shrink-0">카테고리</span>
                  <span className="font-bold text-gray-900 text-[13px] text-right">{formData.category}</span>
                </div>
                <div className="flex justify-between items-center gap-4">
                  <span className="text-gray-500 text-[13px] shrink-0">시작가</span>
                  <span className="font-bold text-gray-900 text-[13px] text-right whitespace-nowrap">{formData.startPrice}원</span>
                </div>
              </div>

              <div className="w-full flex flex-col gap-2.5">
                <button 
                  onClick={() => navigate('/')}
                  className="w-full h-[48px] bg-[#5B3FD6] text-white rounded-[12px] font-bold text-[15px] shadow-sm hover:bg-[#4d36a3] transition"
                >
                  홈으로 이동
                </button>
                <button 
                  onClick={() => navigate('/seller-center')}
                  className="w-full h-[44px] text-gray-500 rounded-[12px] font-medium text-[14px] hover:bg-gray-50 transition"
                >
                  판매자 센터로 이동
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Category Bottom Sheet */}
      <AnimatePresence>
        {showCategorySheet && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowCategorySheet(false)}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-[101] bg-white rounded-t-[24px] max-w-md mx-auto pb-safe"
            >
              <div className="w-full flex justify-center pt-3 pb-2">
                <div className="w-12 h-1.5 bg-gray-200 rounded-full"></div>
              </div>
              <div className="px-5 pb-8 pt-2">
                <h3 className="text-[18px] font-extrabold mb-4">카테고리 선택</h3>
                <div className="grid grid-cols-2 gap-2 max-h-[50vh] overflow-y-auto hide-scrollbar pb-4">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => {
                        setFormData({...formData, category: cat});
                        setShowCategorySheet(false);
                      }}
                      className="p-3 bg-[#F8F9FA] rounded-xl text-left text-[14px] font-medium hover:bg-gray-100 transition flex items-center justify-between"
                    >
                      {cat}
                      {formData.category === cat && <CheckCircle2 size={16} className="text-[#5B3FD6]" />}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};
