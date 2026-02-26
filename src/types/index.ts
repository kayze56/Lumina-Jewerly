export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'rings' | 'earrings' | 'necklaces' | 'bracelets';
  material: 'gold' | 'silver' | 'rose-gold';
  gemstone?: string;
  images: string[];
  description: string;
  details: {
    metal: string;
    weight: string;
    dimensions: string;
    gemstone?: string;
    carat?: string;
  };
  sizes?: string[];
  inStock: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
  hasEngraving?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  engraving?: string;
  giftWrap?: boolean;
  giftMessage?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  slug: string;
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'popular';

export interface FilterState {
  category: string[];
  material: string[];
  gemstone: string[];
  priceRange: [number, number];
}
