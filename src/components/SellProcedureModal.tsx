import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ClipboardList, Truck, Landmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SellProcedureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SellProcedureModal = ({ isOpen, onClose }: SellProcedureModalProps) => {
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
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-5 pointer-events-none"
          >
            <div className="bg-white w-full max-w-[340px] rounded-[24px] p-6 pointer-events-auto relative shadow-2xl">
              <button 
                onClick={onClose}
                className="absolute top-5 right-5 text-gray-500 p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
              <div className="text-center mb-6 mt-2">
                <h3 className="text-[18px] font-extrabold mb-1 tracking-tight text-gray-900">출품 절차 안내</h3>
                <p className="text-[12px] text-gray-500 font-medium">출품 전 진행 과정을 확인해 주세요.</p>
              </div>
              
              <div className="relative mb-6">
                {/* Dotted lines */}
                <div className="absolute left-[38px] top-[30px] bottom-[30px] w-px border-l-[2px] border-dotted border-gray-200" />
                
                <div className="space-y-3 relative">
                  <div className="bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] rounded-2xl p-4 flex items-center gap-4 relative z-10">
                    <div className="relative shrink-0">
                      <div className="w-6 h-6 rounded-full bg-[#5E42C5] text-white flex items-center justify-center text-[13px] font-bold absolute -top-1 -left-1 shadow-sm border-2 border-white z-20">
                        1
                      </div>
                      <div className="w-[46px] h-[46px] rounded-full bg-[#F4F1FD] text-[#5E42C5] flex items-center justify-center">
                        <ClipboardList size={22} strokeWidth={2} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[14px] font-bold text-gray-900 mb-0.5 tracking-tight">상품 기본정보 입력</h4>
                      <p className="text-[11px] text-gray-500 font-medium leading-snug tracking-tight">
                        상품명, 카테고리, 설명, 사진을 입력해요
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] rounded-2xl p-4 flex items-center gap-4 relative z-10">
                    <div className="relative shrink-0">
                      <div className="w-6 h-6 rounded-full bg-[#5E42C5] text-white flex items-center justify-center text-[13px] font-bold absolute -top-1 -left-1 shadow-sm border-2 border-white z-20">
                        2
                      </div>
                      <div className="w-[46px] h-[46px] rounded-full bg-[#F4F1FD] text-[#5E42C5] flex items-center justify-center">
                        <Truck size={22} strokeWidth={2} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[14px] font-bold text-gray-900 mb-0.5 tracking-tight">경매 완료 후 택배 발송</h4>
                      <p className="text-[11px] text-gray-500 font-medium leading-snug tracking-tight">
                        낙찰이 완료되면 구매자에게<br/>상품을 발송해요
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] rounded-2xl p-4 flex items-center gap-4 relative z-10">
                    <div className="relative shrink-0">
                      <div className="w-6 h-6 rounded-full bg-[#5E42C5] text-white flex items-center justify-center text-[13px] font-bold absolute -top-1 -left-1 shadow-sm border-2 border-white z-20">
                        3
                      </div>
                      <div className="w-[46px] h-[46px] rounded-full bg-[#F4F1FD] text-[#5E42C5] flex items-center justify-center">
                        <Landmark size={22} strokeWidth={2} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[14px] font-bold text-gray-900 mb-0.5 tracking-tight">구매자 거래 확정 후 대금 입금</h4>
                      <p className="text-[11px] text-gray-500 font-medium leading-snug tracking-tight">
                        거래 확정이 완료되면<br/>판매 대금이 입금돼요
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleConfirm}
                className="w-full h-[52px] bg-[#5E42C5] text-white font-bold text-[16px] rounded-xl shadow-sm hover:bg-[#4d36a3] transition active:scale-[0.98]"
              >
                확인 후 출품하기
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
