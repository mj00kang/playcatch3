import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Settings, ShieldCheck, ListOrdered, Box, Heart, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export const MyPage = () => {
  const [myBidsCount, setMyBidsCount] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('collectra_my_bids');
      if (saved) {
        const myBids = JSON.parse(saved);
        setMyBidsCount(myBids.length);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true); // Default logged in for prototype

  if (!isLogin) {
    return (
      <div className="bg-white min-h-screen flex flex-col items-center justify-center p-5">
        <h1 className="text-3xl font-black mb-4 tracking-tighter">
          <span className="text-[#5B3FD6]">PLAY</span>
          <span className="text-[#13111E]">CATCH</span>
        </h1>
        <p className="text-gray-500 mb-10 text-center text-sm">수집가를 위한 안전한<br/>프리미엄 경매 플랫폼에 참여하세요</p>
        
        <div className="w-full space-y-3">
          <input type="email" placeholder="이메일" className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-4" />
          <input type="password" placeholder="비밀번호" className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-4" />
          <motion.button 
            onClick={() => setIsLogin(true)} 
            className="w-full h-14 bg-[#5E42C5] text-white rounded-xl font-bold mt-2 shadow-lg"
            whileTap={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 450, damping: 15 }}
          >
            이메일로 로그인
          </motion.button>
        </div>
      </div>
    );
  }

  const menuItems = [
    { icon: ListOrdered, label: '내 입찰 내역', count: myBidsCount, path: '/bid-history' },
    { icon: ShieldCheck, label: '낙찰 완료 상품', count: 1, path: '/sales-detail' },
    { icon: Box, label: '판매 중 상품', count: 2, path: '/seller-center' },
    { icon: Heart, label: '관심 상품', count: 12, path: '/favorites' },
    { icon: MessageSquare, label: '거래 후기', count: 0, path: '/reviews' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <header className="bg-white px-5 pt-6 pb-4 flex justify-between items-center border-b border-gray-100">
        <h1 className="text-2xl font-bold">마이페이지</h1>
        <motion.button
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <Settings size={24} className="text-gray-600" />
        </motion.button>
      </header>

      {/* Profile */}
      <div className="bg-white p-5 mb-2">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              김수집님 <ShieldCheck size={18} className="text-[#5E42C5]" />
            </h2>
            <p className="text-sm text-gray-500">인증된 프리미엄 회원</p>
          </div>
        </div>
        <motion.button 
          onClick={() => navigate('/seller-center')}
          className="w-full h-[48px] bg-[#F5F3FF] text-[#5E42C5] rounded-[14px] font-bold text-[14px] flex items-center justify-center gap-2 border border-[#E9E4FF]"
          whileTap={{ scale: 0.98 }}
        >
          <Box size={18} />
          판매자 센터로 이동
        </motion.button>
      </div>

      <div className="bg-white py-2">
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.button 
              key={idx} 
              onClick={() => {
                if (item.path) {
                  navigate(item.path);
                }
              }}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition border-b border-gray-50 last:border-0 text-left"
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 450, damping: 15 }}
            >
              <div className="flex items-center gap-3 text-[15px] font-bold text-gray-800">
                <Icon size={22} className="text-gray-400" />
                {item.label}
              </div>
              <div className="flex items-center gap-2">
                {item.count > 0 && <span className="text-[#5E42C5] font-bold">{item.count}</span>}
                <ChevronRight size={20} className="text-gray-300" />
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  );
};
