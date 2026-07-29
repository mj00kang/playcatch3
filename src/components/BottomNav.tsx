import React from 'react';
import { Home, Gavel, Plus, Heart, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface BottomNavProps {
  onPrimaryClick?: () => void;
}

export const BottomNav = ({ onPrimaryClick }: BottomNavProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { icon: Home, label: '홈', path: '/' },
    { icon: Gavel, label: '경매', path: '/auctions' },
    { icon: Plus, label: '출품하기', path: '/sell', isPrimary: true },
    { icon: Heart, label: '관심', path: '/favorites' },
    { icon: User, label: '마이페이지', path: '/mypage' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 flex flex-col justify-center pb-safe" style={{ height: '76px' }}>
      <div className="flex justify-between items-center max-w-md mx-auto w-full px-2 relative -top-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          if (item.isPrimary) {
            return (
              <motion.button
                key={item.path}
                onClick={() => {
                  if (onPrimaryClick) {
                    onPrimaryClick();
                  } else {
                    navigate(item.path);
                  }
                }}
                className="flex flex-col items-center justify-center -mt-8"
                whileTap={{ scale: 1.12 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                <div className="bg-[#5E42C5] text-white rounded-full shadow-[0_4px_12px_rgba(94,66,197,0.4)] flex items-center justify-center w-[52px] h-[52px]">
                  <Icon size={28} />
                </div>
                <span className="text-[10px] mt-1 text-gray-500 font-semibold">{item.label}</span>
              </motion.button>
            );
          }

          return (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex flex-col items-center justify-center w-16 h-12 gap-1",
                isActive ? "text-[#5E42C5]" : "text-gray-400"
              )}
              whileTap={{ scale: 1.15 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <Icon size={24} strokeWidth={isActive ? 2 : 1.5} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

