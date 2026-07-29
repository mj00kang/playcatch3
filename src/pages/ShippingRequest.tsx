import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Home, Truck, CheckCircle2, Package } from 'lucide-react';
import { motion } from 'motion/react';

export const ShippingRequest = () => {
  const navigate = useNavigate();
  const [shippingMethod, setShippingMethod] = useState<'contract' | 'general'>('contract');

  return (
    <div className="bg-white min-h-[100dvh] flex flex-col font-sans text-gray-900 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white h-14 flex items-center justify-between px-4 border-b border-gray-100">
        <button onClick={() => navigate('/')} className="-ml-2 p-2">
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>
        <h1 className="text-[16px] font-bold">발송 요청</h1>
        <button onClick={() => navigate('/')} className="-mr-2 p-2">
          <Home size={22} strokeWidth={2} />
        </button>
      </header>

      <main className="flex-1 p-5">
        <h2 className="text-[18px] font-extrabold mb-1 tracking-tight">배송 방법 선택</h2>
        <p className="text-[13px] text-gray-500 font-medium mb-6">원하시는 발송 방법을 선택해주세요.</p>

        <div className="space-y-3 mb-8">
          {/* Option 1: Contract */}
          <button
            onClick={() => setShippingMethod('contract')}
            className={`w-full p-4 rounded-[16px] border-2 transition-all text-left flex gap-4 items-center relative overflow-hidden ${
              shippingMethod === 'contract'
                ? 'border-[#5B3FD6] bg-[#F8F7FF]'
                : 'border-gray-200 bg-white'
            }`}
          >
            <div className="shrink-0 relative">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center">
                <Truck size={24} strokeWidth={1.5} className="text-gray-700" />
              </div>
              {shippingMethod === 'contract' ? (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#5B3FD6] rounded-full flex items-center justify-center text-white border-2 border-white shadow-sm">
                  <CheckCircle2 size={12} strokeWidth={3} />
                </div>
              ) : (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full border-2 border-gray-200" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-nowrap">
                <h3 className="text-[15px] font-bold text-gray-900 whitespace-nowrap">계약 택배 발송</h3>
                <span className="bg-[#8C6DF0] text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">추천</span>
              </div>
              <p className="text-[12px] text-gray-500 leading-snug font-medium mb-1">
                플레이캐치 제휴 택배로<br />안전하게 발송합니다.
              </p>
              <span className="text-[12px] font-bold text-[#5B3FD6] absolute bottom-4 right-4 whitespace-nowrap">무료</span>
            </div>
          </button>

          {/* Option 2: General Courier */}
          <button
            onClick={() => setShippingMethod('general')}
            className={`w-full p-4 rounded-[16px] border-2 transition-all text-left flex gap-4 items-center relative overflow-hidden ${
              shippingMethod === 'general'
                ? 'border-[#5B3FD6] bg-[#F8F7FF]'
                : 'border-gray-200 bg-white'
            }`}
          >
            <div className="shrink-0 relative">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center">
                <Package size={24} strokeWidth={1.5} className="text-gray-700" />
              </div>
              {shippingMethod === 'general' ? (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#5B3FD6] rounded-full flex items-center justify-center text-white border-2 border-white shadow-sm">
                  <CheckCircle2 size={12} strokeWidth={3} />
                </div>
              ) : (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full border-2 border-gray-200" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-nowrap">
                <h3 className="text-[15px] font-bold text-gray-900 whitespace-nowrap">일반 택배 접수</h3>
              </div>
              <p className="text-[12px] text-gray-500 leading-snug font-medium mb-1">
                일반 택배로 접수 후 송장 번호를 입력해주세요.
              </p>
              <span className="text-[12px] font-bold text-[#5B3FD6] absolute bottom-4 right-4 whitespace-nowrap">무료</span>
            </div>
          </button>
        </div>

        {/* Info Box */}
        <div className="bg-[#F8F9FA] rounded-xl p-5">
          <h4 className="text-[13px] font-bold text-gray-900 mb-3">유의사항</h4>
          <ul className="space-y-2">
            <li className="flex gap-2 text-[12px] text-gray-600 font-medium">
              <span className="text-gray-400 mt-0.5">•</span>
              <span>제품은 잘 포장해 주세요.</span>
            </li>
            <li className="flex gap-2 text-[12px] text-gray-600 font-medium">
              <span className="text-gray-400 mt-0.5">•</span>
              <span>구성품 및 동봉품을 확인해 주세요.</span>
            </li>
            <li className="flex gap-2 text-[12px] text-gray-600 font-medium">
              <span className="text-gray-400 mt-0.5">•</span>
              <span>송장 출력 후 24시간 내 수거됩니다.</span>
            </li>
          </ul>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white max-w-md mx-auto z-40 border-t border-gray-50">
        <button 
          onClick={() => {
            alert('발송 접수가 완료되었습니다.');
            navigate('/seller-center');
          }}
          className="w-full h-[52px] bg-[#5B3FD6] text-white rounded-[14px] font-bold text-[16px] shadow-sm hover:bg-[#4d36a3] transition active:scale-[0.98]"
        >
          발송 접수하기
        </button>
      </div>
    </div>
  );
};
