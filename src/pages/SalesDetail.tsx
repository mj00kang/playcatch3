import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Home, Calendar, User, Wallet, Clock, ShieldCheck, Gavel } from 'lucide-react';

export const SalesDetail = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white h-[100dvh] flex flex-col font-sans text-gray-900 overflow-hidden">
      {/* Header */}
      <header className="shrink-0 bg-white h-12 flex items-center justify-between px-4 border-b border-gray-100">
        <button onClick={() => navigate('/')} className="-ml-2 p-2">
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>
        <h1 className="text-[15px] font-bold">판매 내역 상세</h1>
        <div className="w-9"></div>
      </header>

      <main className="flex-1 p-3 flex flex-col overflow-hidden">
        <div className="flex flex-col gap-1.5">
          {/* Top Status Area */}
          <div className="shrink-0">
            <span className="inline-block bg-[#F5F3FF] text-[#5E42C5] text-[11px] font-bold px-2 py-0.5 rounded mb-1">낙찰 완료</span>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-[18px] font-black tracking-tight">낙찰되었습니다!</h2>
              <div className="w-[32px] h-[32px] rounded-full bg-gradient-to-br from-[#8C6DF0] to-[#5E42C5] flex items-center justify-center shrink-0 shadow-sm shadow-[#5E42C5]/20">
                <Gavel size={16} className="text-white transform -rotate-12" strokeWidth={2.5} />
              </div>
            </div>
            <p className="text-[12px] text-gray-500 font-medium leading-tight">
              구매자 결제가 완료되었습니다.<br />
              안전하고 빠른 발송을 부탁드립니다.
            </p>
          </div>

          {/* Product Card */}
          <div className="bg-[#F8F9FA] rounded-[12px] p-2 flex gap-3 shrink-0">
            <div className="w-14 h-14 bg-white rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-1.5 shadow-sm">
              <img src="https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=200&q=80" alt="샤넬 가방" className="w-full object-contain" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-[12px] font-bold text-gray-900 leading-snug mb-0.5">
                샤넬 클래식 미디움 플랩 백
              </h3>
              <p className="text-[11px] text-gray-500 mb-0.5 font-medium">A01112 / 블랙</p>
              <div className="text-[14px] font-extrabold tracking-tight whitespace-nowrap">3,450,000원</div>
            </div>
          </div>

          {/* Info List */}
          <div className="space-y-1 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-500">
                <Calendar size={15} strokeWidth={2} />
                <span className="text-[12px] font-medium">낙찰일</span>
              </div>
              <span className="text-[12px] font-medium text-gray-900">2024.05.20 14:32</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-500">
                <User size={15} strokeWidth={2} />
                <span className="text-[12px] font-medium">구매자</span>
              </div>
              <span className="text-[12px] font-medium text-gray-900">김플레이</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-500">
                <Wallet size={15} strokeWidth={2} />
                <span className="text-[12px] font-medium">결제 금액</span>
              </div>
              <span className="text-[12px] font-medium text-gray-900 whitespace-nowrap">3,450,000원</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-500">
                <Clock size={15} strokeWidth={2} />
                <span className="text-[12px] font-medium">결제 완료 시간</span>
              </div>
              <span className="text-[12px] font-medium text-gray-900">2024.05.20 14:35</span>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-[#F8F7FF] border border-[#E9E4FF] rounded-[12px] p-2 flex gap-2.5 shrink-0">
            <div className="shrink-0 mt-0.5">
              <ShieldCheck size={16} className="text-[#5E42C5]" strokeWidth={2} />
            </div>
            <div>
              <h4 className="text-[12px] font-bold text-[#5E42C5] mb-0.5">구매자 결제 완료</h4>
              <p className="text-[11px] text-gray-600 font-medium leading-relaxed">
                구매자 결제가 완료되어 판매자님게 정산이 진행될 예정입니다.
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={() => navigate('/shipping-request')}
          className="w-full bg-[#5B3FD6] text-white font-bold text-[15px] h-[48px] rounded-[14px] shrink-0 mt-6"
        >
          발송 접수하기
        </button>
      </main>
    </div>
  );
};
