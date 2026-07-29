import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { get, set } from 'idb-keyval';
import { motion } from 'motion/react';

export const Header = ({ onLogoClick }: { onLogoClick?: () => void }) => {
  const navigate = useNavigate();
  const [logoImg, setLogoImg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    get('app_logo').then((savedLogo) => {
      if (savedLogo) {
        setLogoImg(savedLogo);
      }
    }).catch(console.error);
  }, []);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const newLogo = event.target.result as string;
          setLogoImg(newLogo);
          set('app_logo', newLogo).catch(console.error);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <header className="bg-white sticky top-0 z-40 px-5 pt-4 pb-2 flex items-center justify-between">
      <div className="relative group cursor-pointer" onClick={() => onLogoClick ? onLogoClick() : navigate('/')}>
        {logoImg ? (
          <img src={logoImg} alt="PLAYCATCH Logo" className="h-[26px] object-contain" />
        ) : (
          <button className="text-[26px] font-black tracking-tighter outline-none focus:outline-none">
            <span className="text-[#5B3FD6]">PLAY</span>
            <span className="text-[#13111E]">CATCH</span>
          </button>
        )}
        <input 
          type="file" 
          ref={fileInputRef}
          accept="image/*"
          onChange={handleLogoUpload}
          className="hidden" 
        />
        <motion.button 
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
          className="absolute -right-6 top-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-100 rounded-full p-1 text-gray-500 hover:text-gray-900"
          title="로고 이미지 변경"
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
        </motion.button>
      </div>
      <div className="flex items-center gap-4 text-gray-800">
        <motion.button 
          onClick={() => navigate('/search')}
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <Search size={26} strokeWidth={1.5} />
        </motion.button>
        <motion.button 
          onClick={() => navigate('/notifications')} 
          className="relative"
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <Bell size={26} strokeWidth={1.5} />
          <span className="absolute top-1 right-0 w-2 h-2 bg-[#5E42C5] rounded-full border-2 border-white"></span>
        </motion.button>
        <motion.button 
          onClick={() => navigate('/mypage')}
          whileTap={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <User size={26} strokeWidth={1.5} />
        </motion.button>
      </div>
    </header>
  );
};
