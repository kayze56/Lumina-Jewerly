import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, CartItem } from '@/types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  giftWrap: boolean;
  giftMessage: string;
  addToCart: (product: Product, quantity?: number, size?: string, engraving?: string) => void;
  removeFromCart: (productId: string, size?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string) => void;
  updateEngraving: (productId: string, engraving: string, size?: string) => void;
  toggleGiftWrap: () => void;
  setGiftMessage: (message: string) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setCartOpen: (isOpen: boolean) => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getGiftWrapPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      giftWrap: false,
      giftMessage: '',

      addToCart: (product, quantity = 1, size, engraving) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.id === product.id && item.size === size
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id && item.size === size
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }

          return {
            items: [...state.items, { product, quantity, size, engraving }],
          };
        });
        get().setCartOpen(true);
      },

      removeFromCart: (productId, size) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.product.id === productId && item.size === size)
          ),
        }));
      },

      updateQuantity: (productId, quantity, size) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, size);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId && item.size === size
              ? { ...item, quantity }
              : item
          ),
        }));
      },

      updateEngraving: (productId, engraving, size) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId && item.size === size
              ? { ...item, engraving }
              : item
          ),
        }));
      },

      toggleGiftWrap: () => {
        set((state) => ({ giftWrap: !state.giftWrap }));
      },

      setGiftMessage: (message) => {
        set({ giftMessage: message });
      },

      clearCart: () => set({ items: [], giftWrap: false, giftMessage: '' }),

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      setCartOpen: (isOpen) => set({ isOpen }),

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        const itemsTotal = get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
        return itemsTotal + get().getGiftWrapPrice();
      },

      getGiftWrapPrice: () => {
        return get().giftWrap ? 5000 : 0;
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ 
        items: state.items, 
        giftWrap: state.giftWrap,
        giftMessage: state.giftMessage 
      }),
    }
  )
);
