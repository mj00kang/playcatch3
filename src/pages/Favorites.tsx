import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Heart, Clock, HeartOff } from 'lucide-react';
import { dummyProducts, formatPrice } from '../data';
import { Countdown } from '../components/Countdown';
import { motion, AnimatePresence } from 'motion/react';
import { ProductImage } from '../components/ProductImage';

export const Favorites = () => {
  const navigate = useNavigate();
  const [favoriteList, setFavoriteList] = useState<typeof dummyProducts>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('collectra_favorites');
      if (saved) {
        const ids = JSON.parse(saved) as string[];
        // Filter dummyProducts that are favorited
        const filtered = dummyProducts.filter(p => ids.includes(p.id));
        setFavoriteList(filtered);
      } else {
        // Fallback initial demo set if none created yet
        const demoIds = [dummyProducts[1].id, dummyProducts[2].id];
        setFavoriteList(dummyProducts.filter(p => demoIds.includes(p.id)));
        localStorage.setItem('collectra_favorites', JSON.stringify(demoIds));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleRemoveFavorite = (e: React.MouseEvent, productId: string) => {
    e.stopPropagation();
    try {
      const saved = localStorage.getItem('collectra_favorites');
      let ids = saved ? JSON.parse(saved) as string[] : [];
      ids = ids.filter(id => id !== productId);
      localStorage.setItem('collectra_favorites', JSON.stringify(ids));
      setFavoriteList(prev => prev.filter(p => p.id !== productId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header */}
      <header className="bg-white sticky top-0 z-40 px-5 pt-4 pb-4 flex items-center border-b border-gray-100">
        <motion.button 
          onClick={() => navigate('/')} 
          className="-ml-2 text-gray-900 mr-2"
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <ChevronLeft size={28} strokeWidth={2.5} />
        </motion.button>
        <h1 className="text-xl font-bold">관심 상품</h1>
      </header>

      {/* Favorites List */}
      <div className="p-5 flex flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {favoriteList.length > 0 ? (
            favoriteList.map(product => (
              <motion.div 
                key={product.id} 
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                onClick={() => navigate(`/product/${product.id}`)}
                className="bg-white rounded-[20px] p-4 flex gap-4 shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200 transition"
              >
                <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-2">
                  <ProductImage 
                    productId={product.id}
                    defaultImage={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-contain mix-blend-multiply" 
                  />
                </div>
                <div className="flex-1 py-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-1 gap-1">
                      <h4 className="text-[14px] font-bold text-gray-900 line-clamp-2 pr-2">{product.title}</h4>
                      <motion.button 
                        className="text-red-500 shrink-0 p-1 hover:bg-red-50 rounded-full"
                        whileTap={{ scale: 1.25 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        onClick={(e) => handleRemoveFavorite(e, product.id)}
                      >
                        <Heart size={18} className="fill-red-500 text-red-500" />
                      </motion.button>
                    </div>
                    <span className="text-[10px] text-gray-400 font-extrabold bg-gray-100 px-2 py-0.5 rounded">
                      {product.category}
                    </span>
                  </div>
                  
                  <div className="mt-3">
                    <div className="bg-[#5B3FD6] border-2 border-[#5B3FD6] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit mb-1.5 leading-none shadow-sm">
                      <Clock size={11} className="stroke-[2.5]" />
                      <Countdown endTime={product.endTime} />
                    </div>
                    <div className="text-[17px] font-black text-gray-900 whitespace-nowrap">{formatPrice(product.currentBid)}</div>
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
                <HeartOff size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">관심 상품이 비어있습니다</h3>
              <p className="text-sm text-gray-400">마음에 드는 상품의 하트를 눌러보세요.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
