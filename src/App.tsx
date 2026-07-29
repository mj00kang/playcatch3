import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { AuctionList } from './pages/AuctionList';
import { Search } from './pages/Search';
import { Notifications } from './pages/Notifications';
import { MyPage } from './pages/MyPage';
import { Sell } from './pages/Sell';
import { Favorites } from './pages/Favorites';
import { Category } from './pages/Category';
import { Admin } from './pages/Admin';
import { SellerCenter } from './pages/SellerCenter';
import { SalesDetail } from './pages/SalesDetail';
import { ShippingRequest } from './pages/ShippingRequest';
import { BidHistory } from './pages/BidHistory';
import { Reviews } from './pages/Reviews';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="auctions" element={<AuctionList />} />
          <Route path="search" element={<Search />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="mypage" element={<MyPage />} />
          <Route path="sell" element={<Sell />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="category" element={<Category />} />
          <Route path="admin" element={<Admin />} />
          <Route path="seller-center" element={<SellerCenter />} />
          <Route path="sales-detail" element={<SalesDetail />} />
          <Route path="bid-history" element={<BidHistory />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="shipping-request" element={<ShippingRequest />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

