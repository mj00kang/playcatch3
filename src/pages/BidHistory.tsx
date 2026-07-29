import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Home, Clock, CheckCircle2, XCircle, ListOrdered } from 'lucide-react';
import { dummyProducts, formatPrice } from '../data';
import { Countdown } from '../components/Countdown';
import { motion, AnimatePresence } from 'motion/react';
import { ProductImage } from '../components/ProductImage';
import { cn } from '../lib/utils';

export const BidHistory = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('진행 중');

  const tabs = ['진행 중', '종료 (낙찰/패찰)'];


  const [inProgressBids, setInProgressBids] = useState<any[]>([]);
  const [endedBids, setEndedBids] = useState<any[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('collectra_my_bids');
      if (saved) {
        const myBids = JSON.parse(saved);
        const inProgress: any[] = [];
        const ended: any[] = [];
        
        const now = new Date().getTime();
        
        myBids.forEach((bid: any) => {
          const product = dummyProducts.find(p => p.id === bid.productId);
          if (product) {
            const isEnded = new Date(product.endTime).getTime() <= now;
            const enhancedBid = {
              ...product,
              myBid: bid.myBid,
              status: isEnded 
                ? (bid.myBid >= product.currentBid ? 'won' : 'lost') 
                : bid.status
            };
            if (isEnded) {
              ended.push({ ...enhancedBid, finalBid: Math.max(product.currentBid, bid.myBid) });
            } else {
              inProgress.push(enhancedBid);
            }
          }
        });
        
        // Sort by most recent
        inProgress.sort((a, b) => new Date(a.endTime).getTime() - new Date(b.endTime).getTime());
        ended.sort((a, b) => new Date(b.endTime).getTime() - new Date(a.endTime).getTime());
        
        setInProgressBids(inProgress);
        setEndedBids(ended);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);


  const currentBids = activeTab === '진행 중' ? inProgressBids : endedBids;

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header */}
      <header className="bg-white sticky top-0 z-40 px-5 pt-4 pb-4 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center">
          <motion.button 
            onClick={() => navigate('/')} 
            className="-ml-2 text-gray-900 mr-2"
            whileTap={{ scale: 1.15 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <ChevronLeft size={28} strokeWidth={2.5} />
          </motion.button>
          <h1 className="text-xl font-bold">내 입찰 내역</h1>
        </div>
        <motion.button 
          onClick={() => navigate('/')} 
          className="text-gray-900"
          whileTap={{ scale: 1.15 }}
        >
          <Home size={24} strokeWidth={2} />
        </motion.button>
      </header>

      {/* Tabs */}
      <div className="flex bg-white px-5 border-b border-gray-200 sticky top-[72px] z-30">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 py-3 text-[14px] font-bold relative transition-colors",
              activeTab === tab ? "text-gray-900" : "text-gray-400"
            )}
          >
            {tab}
            {activeTab === tab && (
              <motion.div 
                layoutId="bidTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-900" 
              />
            )}
          </button>
        ))}
      </div>

      {/* Bids List */}
      <div className="p-5 flex flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {currentBids.length > 0 ? (
            currentBids.map((bid, idx) => (
              <motion.div 
                key={idx} 
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                onClick={() => navigate(`/product/${bid.id}`)}
                className="bg-white rounded-[20px] p-4 flex flex-col gap-3 shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200 transition"
              >
                <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                  {bid.status === 'winning' && <span className="text-[12px] font-bold text-[#5E42C5] flex items-center gap-1"><CheckCircle2 size={14}/>최고 입찰자</span>}
                  {bid.status === 'outbid' && <span className="text-[12px] font-bold text-red-500 flex items-center gap-1"><XCircle size={14}/>상위 입찰 있음</span>}
                  {bid.status === 'won' && <span className="text-[12px] font-bold text-[#5E42C5] flex items-center gap-1"><CheckCircle2 size={14}/>낙찰 성공!</span>}
                  {bid.status === 'lost' && <span className="text-[12px] font-bold text-gray-500 flex items-center gap-1"><XCircle size={14}/>패찰</span>}
                  
                  {activeTab === '진행 중' ? (
                    <div className="text-gray-500 flex items-center gap-1 text-[11px] font-bold">
                      마감까지 <Countdown endTime={bid.endTime} />
                    </div>
                  ) : (
                    <span className="text-[11px] text-gray-400 font-medium">경매 종료</span>
                  )}
                </div>

                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-2">
                    <ProductImage 
                      productId={bid.id}
                      defaultImage={bid.image} 
                      alt={bid.title} 
                      className="w-full h-full object-contain mix-blend-multiply" 
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="text-[14px] font-bold text-gray-900 line-clamp-2 leading-tight mb-2">{bid.title}</h4>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] text-gray-500 font-medium">내 입찰가</span>
                        <span className="text-[13px] font-bold text-gray-900">{formatPrice(bid.myBid)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] text-gray-500 font-medium">{activeTab === '진행 중' ? '현재 최고가' : '최종 낙찰가'}</span>
                        <span className={cn(
                          "text-[13px] font-black",
                          bid.status === 'winning' || bid.status === 'won' ? "text-[#5E42C5]" : "text-gray-900"
                        )}>
                          {formatPrice(activeTab === '진행 중' ? bid.currentBid : ((bid as any).finalBid || bid.currentBid))}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-24 text-center flex flex-col items-center justify-center"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-4">
                <ListOrdered size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">입찰 내역이 없습니다</h3>
              <p className="text-sm text-gray-400">다양한 상품에 입찰해보세요.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
