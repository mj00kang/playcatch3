import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { SellProcedureModal } from './SellProcedureModal';

export const Layout = () => {
  const [isSellProcedureOpen, setIsSellProcedureOpen] = useState(false);
  const location = useLocation();

  // Hide global BottomNav on product detail page
  const isProductDetail = location.pathname.startsWith('/product/');
  const isSell = location.pathname.startsWith('/sell');
  const isShippingRequest = location.pathname.startsWith('/shipping-request');
  const showBottomNav = !isProductDetail && !isSell && !isShippingRequest;

  return (
    <div className={`min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900 ${showBottomNav ? 'pb-20' : ''}`}>
      <div className="flex-1 max-w-md w-full mx-auto bg-white shadow-sm min-h-screen relative overflow-x-hidden">
        <Outlet />
      </div>
      {showBottomNav && (
        <BottomNav onPrimaryClick={() => setIsSellProcedureOpen(true)} />
      )}
      <SellProcedureModal 
        isOpen={isSellProcedureOpen} 
        onClose={() => setIsSellProcedureOpen(false)} 
      />
    </div>
  );
};

