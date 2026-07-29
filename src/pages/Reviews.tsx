import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MessageSquare, Star } from 'lucide-react';
import { motion } from 'motion/react';

export const Reviews = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="bg-white sticky top-0 z-40 px-5 pt-4 pb-4 flex items-center border-b border-gray-100">
        <motion.button 
          onClick={() => navigate('/')} 
          className="-ml-2 text-gray-900 mr-2"
          whileTap={{ scale: 1.15 }}
        >
          <ChevronLeft size={28} strokeWidth={2.5} />
        </motion.button>
        <h1 className="text-xl font-bold">거래 후기</h1>
      </header>
      
      <div className="p-5 flex flex-col items-center justify-center min-h-[60vh] text-center text-gray-500">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <MessageSquare size={32} className="text-gray-400" />
        </div>
        <h3 className="font-bold text-gray-900 text-lg mb-2">아직 받은 거래 후기가 없습니다.</h3>
        <p className="text-sm">첫 거래를 완료하고 후기를 받아보세요!</p>
      </div>
    </div>
  );
};
