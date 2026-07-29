export type Category = '아트토이' | '스니커즈' | '트레이딩 카드' | 'K-POP' | '명품 / 럭셔리' | '시계' | '카메라 / 렌즈' | 'LP / 음반' | '레트로 게임' | '희귀 도서' | '전체';

export interface Product {
  id: string;
  title: string;
  category: Category;
  currentBid: number;
  bidCount: number;
  endTime: string; // ISO string or simple string for prototype
  image: string;
  isInspected: boolean;
  brand?: string;
  isPremium?: boolean;
  startPrice?: number;
  instantPrice?: number;
  condition?: string;
  components?: string;
  sellerRating?: string;
  description?: string;
}

export interface User {
  id: string;
  name: string;
  profileImage?: string;
  isAuthenticated: boolean;
}
