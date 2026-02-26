import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/types';

interface CompareState {
  items: Product[];
  addToCompare: (product: Product) => void;
  removeFromCompare: (productId: string) => void;
  toggleCompare: (product: Product) => void;
  isInCompare: (productId: string) => boolean;
  clearCompare: () => void;
  canAddMore: () => boolean;
}

const MAX_COMPARE_ITEMS = 3;

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      items: [],

      addToCompare: (product) => {
        set((state) => {
          if (state.items.some((item) => item.id === product.id)) {
            return state;
          }
          if (state.items.length >= MAX_COMPARE_ITEMS) {
            return state;
          }
          return { items: [...state.items, product] };
        });
      },

      removeFromCompare: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        }));
      },

      toggleCompare: (product) => {
        const isInList = get().isInCompare(product.id);
        if (isInList) {
          get().removeFromCompare(product.id);
        } else {
          get().addToCompare(product);
        }
      },

      isInCompare: (productId) => {
        return get().items.some((item) => item.id === productId);
      },

      clearCompare: () => set({ items: [] }),

      canAddMore: () => {
        return get().items.length < MAX_COMPARE_ITEMS;
      },
    }),
    {
      name: 'compare-storage',
    }
  )
);
