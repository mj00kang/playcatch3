import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search as SearchIcon, X, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export const Search = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const recentSearches = ['Rolex', 'BE@RBRICK', '포켓몬 카드'];
  const recommendedSearches = ['Rolex', 'Jordan', '포켓몬 카드', '베어브릭', 'Leica', '한정판'];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/auctions`);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <header className="sticky top-0 z-40 px-5 pt-4 pb-4 flex items-center bg-white border-b border-gray-100">
        <motion.button 
          onClick={() => navigate('/')} 
          className="-ml-2 text-gray-900 mr-2 shrink-0"
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <ChevronLeft size={28} strokeWidth={2.5} />
        </motion.button>
        <form onSubmit={handleSearch} className="flex-1 relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="브랜드, 모델명, 컬렉션 검색"
            className="w-full bg-gray-100 h-10 rounded-full pl-10 pr-10 text-[15px] focus:outline-none focus:ring-1 focus:ring-[#5E42C5]"
            autoFocus
          />
          <SearchIcon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          {query && (
            <motion.button 
              type="button" 
              onClick={() => setQuery('')} 
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 bg-gray-200 rounded-full p-0.5 flex items-center justify-center"
              whileTap={{ scale: 1.15 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <X size={14} />
            </motion.button>
          )}
        </form>
      </header>

      <div className="p-5">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[15px] text-gray-900">최근 검색어</h3>
            <motion.button 
              className="text-xs text-gray-400 font-medium"
              whileTap={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              지우기
            </motion.button>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term, i) => (
              <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-[13px] text-gray-700">
                <Clock size={12} className="text-gray-400" /> {term}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-[15px] text-gray-900 mb-4">추천 검색어</h3>
          <div className="flex flex-wrap gap-2">
            {recommendedSearches.map((term, i) => (
              <motion.button 
                key={i} 
                onClick={() => setQuery(term)}
                className="px-4 py-2 bg-gray-50 rounded-full text-[14px] font-medium text-gray-700 hover:bg-gray-100"
                whileTap={{ scale: 1.08 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                {term}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
