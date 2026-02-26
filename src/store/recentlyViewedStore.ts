import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/types';

interface RecentlyViewedState {
  items: Product[];
  addToRecentlyViewed: (product: Product) => void;
  clearRecentlyViewed: () => void;
}

const MAX_RECENT_ITEMS = 8;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      items: [],

      addToRecentlyViewed: (product) => {
        set((state) => {
          // Remove if already exists
          const filtered = state.items.filter((item) => item.id !== product.id);
          // Add to beginning
          const updated = [product, ...filtered].slice(0, MAX_RECENT_ITEMS);
          return { items: updated };
        });
      },

      clearRecentlyViewed: () => set({ items: [] }),
    }),
    {
      name: 'recently-viewed-storage',
    }
  )
);
