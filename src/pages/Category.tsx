import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Category = () => {
  const navigate = useNavigate();
  
  const categories = [
    '아트토이',
    '스니커즈',
    '트레이딩 카드',
    'K-POP',
    '명품 / 럭셔리',
    '시계',
    '카메라 / 렌즈',
    'LP / 음반',
    '레트로 게임',
    '희귀 도서'
  ];

  return (
    <div className="bg-white min-h-screen">
      <header className="sticky top-0 z-40 px-5 pt-4 pb-4 flex items-center bg-white">
        <motion.button 
          onClick={() => navigate('/')} 
          className="-ml-2 text-gray-900 mr-2"
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <ChevronLeft size={28} strokeWidth={2.5} />
        </motion.button>
        <h1 className="text-xl font-bold">카테고리</h1>
      </header>

      <div className="flex flex-col">
        {categories.map((cat, idx) => (
          <motion.button 
            key={idx}
            onClick={() => navigate(`/auctions?category=${cat}`)}
            className="flex items-center justify-between px-5 py-4 border-b border-gray-100 hover:bg-gray-50 transition text-left w-full"
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 450, damping: 15 }}
          >
            <span className="text-[15px] font-bold text-gray-800">{cat}</span>
            <ChevronRight size={20} className="text-gray-300" />
          </motion.button>
        ))}
      </div>
    </div>
  );
};
