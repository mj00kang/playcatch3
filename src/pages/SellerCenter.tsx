import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, Plus, ChevronDown, ChevronRight, Package, Loader2, CheckCircle2, ChevronLeft } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';

export const SellerCenter = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen pb-24 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white sticky top-0 z-40 h-14 flex items-center justify-between px-5 border-b border-gray-100">
        <button onClick={() => navigate('/')} className="-ml-2 p-2 text-gray-900">
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>
        <h1 className="text-[18px] font-bold">판매자 센터</h1>
        <button className="-mr-2 p-2 text-gray-900 relative">
          <Bell size={24} strokeWidth={2} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
      </header>

      <main className="p-5">
        {/* Banner */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-5 mb-5 flex justify-between items-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-[18px] font-bold leading-tight mb-1 text-gray-900">
              안녕하세요,<br />
              플레이캐치 판매자님!
            </h2>
            <p className="text-[13px] text-gray-600 font-medium">오늘도 좋은 거래를 시작해보세요.</p>
          </div>
          <div className="relative z-10 w-16 h-16 shrink-0 bg-white rounded-2xl shadow-sm flex items-center justify-center -mr-2">
            <div className="absolute top-1.5 right-1.5 w-6 h-6 bg-[#5B3FD6] rounded-full flex items-center justify-center border-2 border-white shadow-sm z-20">
              <CheckCircle2 size={12} className="text-white" strokeWidth={3} />
            </div>
            <Package size={32} className="text-[#5B3FD6]" strokeWidth={1.5} />
          </div>
          
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/40 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-200/20 rounded-full blur-xl -ml-10 -mb-10"></div>
        </div>

        {/* Action Button */}
        <button 
          onClick={() => navigate('/sell')}
          className="w-full h-14 bg-[#5B3FD6] text-white rounded-xl font-bold flex items-center justify-center gap-2 mb-6 hover:bg-[#4d36a3] transition active:scale-[0.98]"
        >
          <Plus size={20} />
          <span>상품 등록하기</span>
        </button>

        {/* Sales Summary */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[16px] font-bold">판매 요약</h3>
            <button className="flex items-center gap-1 text-[13px] text-gray-600 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-200 font-medium">
              최근 30일 <ChevronDown size={14} />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <p className="text-[13px] text-gray-500 font-medium mb-1">등록 상품</p>
              <div className="flex items-baseline gap-1">
                <span className="text-[20px] font-extrabold text-gray-900 tracking-tight">32</span>
                <span className="text-[14px] text-gray-600 font-medium">건</span>
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <p className="text-[13px] text-gray-500 font-medium mb-1">진행 중 경매</p>
              <div className="flex items-baseline gap-1">
                <span className="text-[20px] font-extrabold text-gray-900 tracking-tight">18</span>
                <span className="text-[14px] text-gray-600 font-medium">건</span>
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <p className="text-[13px] text-gray-500 font-medium mb-1">낙찰 완료</p>
              <div className="flex items-baseline gap-1">
                <span className="text-[20px] font-extrabold text-gray-900 tracking-tight">12</span>
                <span className="text-[14px] text-gray-600 font-medium">건</span>
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <p className="text-[13px] text-gray-500 font-medium mb-1">총 판매 금액</p>
              <div className="flex items-baseline gap-1">
                <span className="text-[20px] font-extrabold text-gray-900 tracking-tight">₩12,450,000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[16px] font-bold">최근 활동</h3>
            <button className="flex items-center gap-0.5 text-[13px] text-gray-500 font-medium">
              더보기 <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="space-y-5">
            {/* Item 1 */}
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=150&q=80" alt="나이키 덩크 로우" className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[14px] font-bold text-gray-900 truncate mb-1">나이키 덩크 로우</h4>
                <div className="flex items-center gap-1.5 text-[12px]">
                  <Loader2 size={12} className="text-[#5B3FD6] animate-spin" />
                  <span className="text-gray-600 font-medium">진행 중 경매</span>
                </div>
              </div>
              <div className="text-[12px] text-gray-400 font-medium whitespace-nowrap">
                2시간 전
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=150&q=80" alt="캐논 EOS 200D" className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[14px] font-bold text-gray-900 truncate mb-1">캐논 EOS 200D</h4>
                <div className="flex items-center gap-1.5 text-[12px]">
                  <CheckCircle2 size={12} className="text-gray-400" />
                  <span className="text-gray-600 font-medium">낙찰 완료</span>
                </div>
              </div>
              <div className="text-[12px] text-gray-400 font-medium whitespace-nowrap">
                1일 전
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                <img src="https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=150&q=80" alt="루이비통 네버풀 MM" className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[14px] font-bold text-gray-900 truncate mb-1">루이비통 네버풀 MM</h4>
                <div className="flex items-center gap-1.5 text-[12px]">
                  <Package size={12} className="text-gray-400" />
                  <span className="text-gray-600 font-medium">등록 완료</span>
                </div>
              </div>
              <div className="text-[12px] text-gray-400 font-medium whitespace-nowrap">
                1일 전
              </div>
            </div>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
};
