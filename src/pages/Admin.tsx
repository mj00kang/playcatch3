import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Users, Package, AlertCircle, TrendingUp, CheckCircle, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import { MigrationModal } from '../components/MigrationModal';
import { useState } from 'react';

export const Admin = () => {
  const [isMigrationOpen, setIsMigrationOpen] = useState(false);
  const navigate = useNavigate();

  const stats = [
    { label: '전체 회원 수', value: '12,450', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: '활성 경매 수', value: '3,214', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50' },
    { label: '검수 대기 상품', value: '45', icon: Package, color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: '거래 완료 건수', value: '8,901', icon: CheckCircle, color: 'text-teal-500', bg: 'bg-teal-50' },
    { label: '신고 상품 수', value: '12', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
    { label: '배송 중', value: '342', icon: Truck, color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <header className="bg-white sticky top-0 z-40 px-5 pt-4 pb-4 flex items-center border-b border-gray-100">
        <motion.button 
          onClick={() => navigate('/')} 
          className="-ml-2 text-gray-900 mr-2"
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <ChevronLeft size={28} strokeWidth={2.5} />
        </motion.button>
        <h1 className="text-xl font-bold">관리자 대시보드</h1>
      </header>

      <div className="p-5">
        <h2 className="text-lg font-bold mb-4">플랫폼 현황</h2>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <div className={`w-10 h-10 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center mb-3`}>
                  <Icon size={20} />
                </div>
                <div className="text-2xl font-black text-gray-900 mb-1">{stat.value}</div>
                <div className="text-[12px] text-gray-500 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <h2 className="text-lg font-bold mb-4">최근 검수 상태 테이블</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden text-sm">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
              <tr>
                <th className="p-3">상품명</th>
                <th className="p-3">상태</th>
                <th className="p-3">요청자</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-medium">Rolex Daytona...</td>
                <td className="p-3 text-[#5E42C5] font-bold">검수완료</td>
                <td className="p-3 text-gray-500">user_123</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-medium">BE@RBRICK...</td>
                <td className="p-3 text-orange-500 font-bold">대기중</td>
                <td className="p-3 text-gray-500">sell_king</td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Chanel Bag</td>
                <td className="p-3 text-red-500 font-bold">반려 (가품)</td>
                <td className="p-3 text-gray-500">luxury_v</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-8">
          <h2 className="text-lg font-bold mb-4">데이터 관리</h2>
          <button 
            onClick={() => setIsMigrationOpen(true)}
            className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-gray-800 transition"
          >
            기존 이미지 Firebase 이전
          </button>
        </div>
      </div>
      <MigrationModal isOpen={isMigrationOpen} onClose={() => setIsMigrationOpen(false)} />
    </div>
  );
};
