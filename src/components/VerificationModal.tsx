import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Check, Package, FileText, Gavel, FileSearch, Lock, Award, ChevronRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VerificationModal = ({ isOpen, onClose }: VerificationModalProps) => {
  const navigate = useNavigate();

  const handleConfirm = () => {
    onClose();
    navigate('/sell');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-[101] flex items-end justify-center pointer-events-none"
          >
            <motion.div 
              className="bg-white w-full max-w-md rounded-t-[24px] shadow-2xl overflow-hidden pointer-events-auto flex flex-col h-[85vh] relative"
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, info) => {
                if (info.offset.y > 100) onClose();
              }}
            >
              {/* Drag Handle */}
              <div className="w-full flex justify-center pt-3 pb-2 shrink-0">
                <div className="w-12 h-1.5 bg-gray-200 rounded-full" />
              </div>

              {/* Header */}
              <div className="flex justify-between items-center px-5 pb-3 shrink-0">
                <h2 className="text-[18px] font-extrabold text-gray-900 tracking-tight">출품 전 검수 안내</h2>
                <button
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors text-gray-500"
                >
                  <X size={18} strokeWidth={2.5} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-5 pt-2 pb-24 hide-scrollbar">
                
                {/* Hero Block (Two Column) */}
                <div className="flex gap-2 items-center mb-3 mt-1">
                  {/* Left Side: Modern 3D-like illustration */}
                  <div className="relative w-[120px] h-[110px] bg-gradient-to-tr from-indigo-50/70 to-purple-50/70 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden">
                    {/* Floating Sparkles */}
                    <div className="absolute top-3 left-3 text-purple-400 animate-pulse">
                      <Sparkles size={14} className="fill-purple-200" />
                    </div>
                    <div className="absolute bottom-4 right-3 text-indigo-400 animate-pulse delay-300">
                      <Sparkles size={18} className="fill-indigo-200" />
                    </div>
                    {/* Center Icon */}
                    <div className="relative z-10 w-[72px] h-[72px] bg-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/10 border-4 border-indigo-50/50">
                      <ShieldCheck size={36} className="text-[#5E42C5]" />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#5E42C5] rounded-full flex items-center justify-center border-2 border-white">
                        <Check size={14} className="text-white" strokeWidth={3} />
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Headlines */}
                  <div className="flex-1 flex flex-col justify-center">
                    <h2 className="text-[20px] font-extrabold text-gray-900 leading-[1.35] tracking-tight text-left whitespace-nowrap">
                      출품 전,<br />
                      <span className="text-[#5E42C5]">검수 인증</span>을 받아보세요
                    </h2>
                    <p className="text-[12px] text-gray-500 mt-1.5 leading-relaxed font-medium">
                      검수 서비스를 통해 상품을 먼저 확인하고 인증서를 받으면, 더 안전하고 믿을 수 있는 거래가 가능합니다.
                    </p>
                  </div>
                </div>

                <hr className="border-transparent my-3" />

                {/* Section 1: 3 Steps */}
                <div className="mb-3">
                  <h3 className="font-extrabold text-[15px] text-gray-900 mb-4 tracking-tight">
                    검수부터 출품까지 3단계
                  </h3>
                  <div className="flex justify-between items-center gap-2 px-1">
                    {/* Step 1 */}
                    <div className="flex-1 bg-gray-50/50 border border-gray-100 rounded-2xl p-3 flex flex-col items-center justify-center text-center min-h-[120px]">
                      <div className="relative w-12 h-12 bg-[#F5F3FF] rounded-full flex items-center justify-center mb-2 shrink-0 aspect-square">
                        <Package size={20} className="text-[#5E42C5]" />
                      </div>
                      <div className="bg-[#5E42C5] text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center mb-1 shrink-0 aspect-square">
                        1
                      </div>
                      <h4 className="font-bold text-[12px] text-gray-900 mb-0.5">검수 신청</h4>
                      <p className="text-[9px] text-gray-400 leading-tight">검수 서비스로<br />상품 확인 신청</p>
                    </div>
                    <div className="text-gray-300 font-extrabold text-sm tracking-widest shrink-0">...</div>
                    {/* Step 2 */}
                    <div className="flex-1 bg-gray-50/50 border border-gray-100 rounded-2xl p-3 flex flex-col items-center justify-center text-center min-h-[120px]">
                      <div className="relative w-12 h-12 bg-[#F5F3FF] rounded-full flex items-center justify-center mb-2 shrink-0 aspect-square">
                        <FileText size={20} className="text-[#5E42C5]" />
                      </div>
                      <div className="bg-[#5E42C5] text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center mb-1 shrink-0 aspect-square">
                        2
                      </div>
                      <h4 className="font-bold text-[12px] text-gray-900 mb-0.5">인증서 발급</h4>
                      <p className="text-[9px] text-gray-400 leading-tight">
                        <span className="block whitespace-nowrap">신품 여부와 상태</span>
                        <span className="block whitespace-nowrap">확인 후 인증서 발급</span>
                      </p>
                    </div>
                    <div className="text-gray-300 font-extrabold text-sm tracking-widest shrink-0">...</div>
                    {/* Step 3 */}
                    <div className="flex-1 bg-gray-50/50 border border-gray-100 rounded-2xl p-3 flex flex-col items-center justify-center text-center min-h-[120px]">
                      <div className="relative w-12 h-12 bg-[#F5F3FF] rounded-full flex items-center justify-center mb-2 shrink-0 aspect-square">
                        <Gavel size={20} className="text-[#5E42C5]" />
                      </div>
                      <div className="bg-[#5E42C5] text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center mb-1 shrink-0 aspect-square">
                        3
                      </div>
                      <h4 className="font-bold text-[12px] text-gray-900 mb-0.5">경매 출품</h4>
                      <p className="text-[9px] text-gray-400 leading-tight">
                        <span className="block whitespace-nowrap">인증서를 등록하고</span>
                        <span className="block whitespace-nowrap">경매로 출품</span>
                      </p>
                    </div>
                  </div>
                </div>

                <hr className="border-transparent my-3" />

                {/* Section 2: Benefits */}
                <div className="mb-2">
                  <h3 className="font-extrabold text-[15px] text-gray-900 mb-4 tracking-tight">
                    검수 인증의 장점
                  </h3>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {/* Item 1 */}
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-indigo-50/70 rounded-full flex items-center justify-center text-[#5E42C5] mb-2 shadow-sm border border-indigo-50/30">
                        <ShieldCheck size={20} className="fill-indigo-100/30" />
                      </div>
                      <h4 className="font-bold text-[11px] text-gray-900 mb-0.5 whitespace-nowrap">구매자 신뢰</h4>
                      <p className="text-[9px] text-gray-400 leading-tight">구매자에게<br />신뢰 제공</p>
                    </div>
                    {/* Item 2 */}
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-indigo-50/70 rounded-full flex items-center justify-center text-[#5E42C5] mb-2 shadow-sm border border-indigo-50/30">
                        <FileText size={18} />
                      </div>
                      <h4 className="font-bold text-[11px] text-gray-900 mb-0.5 whitespace-nowrap">상품 정보 안내</h4>
                      <p className="text-[9px] text-gray-400 leading-tight">상품 정보를<br />명확하게 안내</p>
                    </div>
                    {/* Item 3 */}
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-indigo-50/70 rounded-full flex items-center justify-center text-[#5E42C5] mb-2 shadow-sm border border-indigo-50/30">
                        <Lock size={18} />
                      </div>
                      <h4 className="font-bold text-[11px] text-gray-900 mb-0.5 whitespace-nowrap">분쟁 가능성 감소</h4>
                      <p className="text-[9px] text-gray-400 leading-tight">거래 분쟁 가능성<br />감소</p>
                    </div>
                    {/* Item 4 */}
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-indigo-50/70 rounded-full flex items-center justify-center text-[#5E42C5] mb-2 shadow-sm border border-indigo-50/30">
                        <Award size={20} />
                      </div>
                      <h4 className="font-bold text-[11px] text-gray-900 mb-0.5 whitespace-nowrap">차별화된 노출</h4>
                      <p className="text-[9px] text-gray-400 leading-tight">검수완료 상품으로<br />차별화된 노출 가능</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Sticky Bottom Button Section */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-transparent pt-6 pb-6 px-5">
                <motion.button
                  onClick={handleConfirm}
                  className="w-full h-14 bg-[#5E42C5] text-white rounded-xl font-bold text-lg flex items-center justify-center gap-3 px-5 shadow-lg shadow-indigo-600/20 hover:bg-[#4d36a3] transition cursor-pointer"
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 450, damping: 15 }}
                >
                  <ShieldCheck size={22} className="fill-indigo-500/25" />
                  <span className="font-extrabold tracking-tight">검수 신청하고 출품하기</span>
                  <ChevronRight size={20} />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
