import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, Gavel, ShieldCheck, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';

export const Notifications = () => {
  const navigate = useNavigate();

  const notis = [
    { id: 1, icon: Gavel, title: '최고 입찰가 갱신', desc: '입찰 중인 [Rolex Daytona]의 최고 입찰가가 갱신되었습니다. 방어 입찰을 진행하시겠어요?', time: '10분 전', isNew: true, path: '/bid-history' },
    { id: 2, icon: Bell, title: '마감 임박', desc: '관심 등록하신 [포켓몬 카드 PSA 10] 경매가 1시간 후 마감됩니다.', time: '1시간 전', isNew: true, path: '/product/1' },
    { id: 3, icon: CreditCard, title: '결제 대기', desc: '축하합니다! [Air Jordan 1] 경매에 낙찰되었습니다. 24시간 내에 결제를 완료해주세요.', time: '2시간 전', isNew: false, path: '/sales-detail' },
    { id: 4, icon: ShieldCheck, title: '검수 완료', desc: '판매 중인 [BE@RBRICK 1000%] 상품의 정품 검수가 완료되었습니다.', time: '1일 전', isNew: false, path: '/seller-center' },
  ];

  return (
    <div className="bg-white min-h-screen">
      <header className="sticky top-0 z-40 px-5 pt-4 pb-4 flex items-center bg-white border-b border-gray-100">
        <motion.button 
          onClick={() => navigate('/')} 
          className="-ml-2 text-gray-900 mr-2"
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <ChevronLeft size={28} strokeWidth={2.5} />
        </motion.button>
        <h1 className="text-xl font-bold">알림</h1>
      </header>
      
      <div>
        {notis.map(noti => {
          const Icon = noti.icon;
          return (
            <motion.div key={noti.id} onClick={() => navigate(noti.path)} whileTap={{ backgroundColor: 'rgba(0,0,0,0.02)' }} className={`cursor-pointer p-5 border-b border-gray-50 flex gap-4 ${noti.isNew ? 'bg-[#5E42C5]/5' : ''}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${noti.isNew ? 'bg-[#5E42C5] text-white' : 'bg-gray-100 text-gray-500'}`}>
                <Icon size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-[15px]">{noti.title}</h4>
                  <span className="text-[11px] text-gray-400">{noti.time}</span>
                </div>
                <p className="text-[13px] text-gray-600 leading-relaxed">{noti.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
