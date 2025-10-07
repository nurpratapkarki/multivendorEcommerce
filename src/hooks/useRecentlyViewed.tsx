import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types';

interface RecentlyViewedStore {
  products: Product[];
  addProduct: (product: Product) => void;
  clearAll: () => void;
}

export const useRecentlyViewed = create<RecentlyViewedStore>()(
  persist(
    (set, get) => ({
      products: [],
      
      addProduct: (product) => {
        set((state) => {
          const filtered = state.products.filter(p => p.id !== product.id);
          return {
            products: [product, ...filtered].slice(0, 20)
          };
        });
      },
      
      clearAll: () => {
        set({ products: [] });
      },
    }),
    {
      name: 'recently-viewed-storage',
    }
  )
);
