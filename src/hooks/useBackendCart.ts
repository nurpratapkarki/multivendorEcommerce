import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart as clearCartAPI
} from '@/Api/ApiService';
import type { CartItem } from '@/types';
import type { Cart, CartItem, Product } from '@/types';

interface UseBackendCartReturn {
  cart: Cart | null;
  items: CartItem[];
  loading: boolean;
  error: string | null;
  addItem: (product: Product, quantity?: number, variants?: Record<string, string>) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  syncCart: () => Promise<void>;
  getTotal: () => number;
  getItemCount: () => number;
}

/**
 * Hook for managing cart with backend synchronization
 * Provides persistent, cross-device cart management
 */
export const useBackendCart = (): UseBackendCartReturn => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch cart from backend
  const syncCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const cartData = await getCart();
      setCart(cartData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sync cart';
      setError(errorMessage);
      console.error('Error syncing cart:', err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Sync cart on mount and when authentication changes
  useEffect(() => {
    syncCart();
  }, [isAuthenticated, syncCart]);

  // Add item to cart
  const addItem = useCallback(
    async (product: Product, quantity = 1, variants?: Record<string, string>) => {
      if (!isAuthenticated) {
        setError('Please log in to add items to cart');
        return;
      }

      try {
        setError(null);
        const updatedCart = await addToCart({
          product_id: product.id,
          quantity,
          variants: variants || {},
        });
        setCart(updatedCart);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to add item to cart';
        setError(errorMessage);
        console.error('Error adding to cart:', err);
        throw err;
      }
    },
    [isAuthenticated]
  );

  // Remove item from cart
  const removeItem = useCallback(
    async (itemId: string) => {
      if (!isAuthenticated) {
        setError('Please log in to remove items from cart');
        return;
      }

      try {
        setError(null);
        const updatedCart = await removeFromCart(itemId);
        setCart(updatedCart);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to remove item from cart';
        setError(errorMessage);
        console.error('Error removing from cart:', err);
        throw err;
      }
    },
    [isAuthenticated]
  );

  // Update item quantity
  const updateQuantity = useCallback(
    async (itemId: string, quantity: number) => {
      if (!isAuthenticated) {
        setError('Please log in to update cart');
        return;
      }

      if (quantity <= 0) {
        await removeItem(itemId);
        return;
      }

      try {
        setError(null);
        const updatedCart = await updateCartItem({
          item_id: itemId,
          quantity,
        });
        setCart(updatedCart);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to update cart item';
        setError(errorMessage);
        console.error('Error updating cart item:', err);
        throw err;
      }
    },
    [isAuthenticated, removeItem]
  );

  // Clear cart
  const clearCart = useCallback(async () => {
    if (!isAuthenticated) {
      setError('Please log in to clear cart');
      return;
    }

    try {
      setError(null);
      const updatedCart = await clearCartAPI();
      setCart(updatedCart);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to clear cart';
      setError(errorMessage);
      console.error('Error clearing cart:', err);
      throw err;
    }
  }, [isAuthenticated]);

  // Calculate total
  const getTotal = useCallback(() => {
    if (!cart?.items) return 0;
    return cart.items.reduce((total, item) => total + (item.subtotal || 0), 0);
  }, [cart]);

  // Calculate item count
  const getItemCount = useCallback(() => {
    if (!cart?.items) return 0;
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  return {
    cart,
    items: cart?.items || [],
    loading,
    error,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    syncCart,
    getTotal,
    getItemCount,
  };
};

