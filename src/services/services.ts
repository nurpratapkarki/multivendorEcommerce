/**
 * API Services
 * Service layer for all API interactions
 * Automatically uses mock data or real API based on configuration
 */

import { apiClient } from './apiClient';
import {
  mockProducts,
  mockOrders,
  mockVendors,
  mockCategories,
  mockVendorStats,
  mockAdminVendors,
  mockUserProfile,
  Order,
  VendorStatistics,
  AdminVendor,
  UserProfile,
} from './mockData';
import { Product, Vendor, Category } from '@/types';

/**
 * Simulates network delay for mock data
 */
const mockDelay = (ms: number = 500) => 
  new Promise(resolve => setTimeout(resolve, ms));

// ============= PRODUCT SERVICES =============

export const productService = {
  /**
   * Get all products
   */
  async getAll(filters?: { category?: string; vendor?: string }): Promise<Product[]> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      let products = [...mockProducts];
      
      if (filters?.category) {
        products = products.filter(p => p.category === filters.category);
      }
      if (filters?.vendor) {
        products = products.filter(p => p.vendor.id === filters.vendor);
      }
      
      return products;
    }
    
    return apiClient.get<Product[]>('/products', filters);
  },

  /**
   * Get product by ID
   */
  async getById(id: string): Promise<Product | null> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      return mockProducts.find(p => p.id === id) || null;
    }
    
    return apiClient.get<Product>(`/products/${id}`);
  },

  /**
   * Create new product
   */
  async create(product: Omit<Product, 'id'>): Promise<Product> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      const newProduct: Product = {
        ...product,
        id: `PROD-${Date.now()}`,
      };
      mockProducts.push(newProduct);
      return newProduct;
    }
    
    return apiClient.post<Product>('/products', product);
  },

  /**
   * Update product
   */
  async update(id: string, updates: Partial<Product>): Promise<Product> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      const index = mockProducts.findIndex(p => p.id === id);
      if (index === -1) throw new Error('Product not found');
      
      mockProducts[index] = { ...mockProducts[index], ...updates };
      return mockProducts[index];
    }
    
    return apiClient.put<Product>(`/products/${id}`, updates);
  },

  /**
   * Partial update product
   */
  async patch(id: string, updates: Partial<Product>): Promise<Product> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      const index = mockProducts.findIndex(p => p.id === id);
      if (index === -1) throw new Error('Product not found');
      
      mockProducts[index] = { ...mockProducts[index], ...updates };
      return mockProducts[index];
    }
    
    return apiClient.patch<Product>(`/products/${id}`, updates);
  },

  /**
   * Delete product
   */
  async delete(id: string): Promise<void> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      const index = mockProducts.findIndex(p => p.id === id);
      if (index !== -1) {
        mockProducts.splice(index, 1);
      }
      return;
    }
    
    return apiClient.delete(`/products/${id}`);
  },
};

// ============= ORDER SERVICES =============

export const orderService = {
  async getAll(filters?: { vendorId?: string; status?: string }): Promise<Order[]> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      let orders = [...mockOrders];
      
      if (filters?.vendorId) {
        orders = orders.filter(o => o.vendorId === filters.vendorId);
      }
      if (filters?.status) {
        orders = orders.filter(o => o.status === filters.status);
      }
      
      return orders;
    }
    
    return apiClient.get<Order[]>('/orders', filters);
  },

  async getById(id: string): Promise<Order | null> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      return mockOrders.find(o => o.id === id) || null;
    }
    
    return apiClient.get<Order>(`/orders/${id}`);
  },

  async updateStatus(id: string, status: Order['status']): Promise<Order> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      const index = mockOrders.findIndex(o => o.id === id);
      if (index === -1) throw new Error('Order not found');
      
      mockOrders[index] = {
        ...mockOrders[index],
        status,
        updatedAt: new Date().toISOString(),
      };
      return mockOrders[index];
    }
    
    return apiClient.patch<Order>(`/orders/${id}`, { status });
  },
};

// ============= VENDOR SERVICES =============

export const vendorService = {
  async getStats(vendorId: string): Promise<VendorStatistics> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      return mockVendorStats;
    }
    
    return apiClient.get<VendorStatistics>(`/vendors/${vendorId}/stats`);
  },

  async getProfile(vendorId: string): Promise<UserProfile> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      return mockUserProfile;
    }
    
    return apiClient.get<UserProfile>(`/vendors/${vendorId}/profile`);
  },

  async updateProfile(vendorId: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      Object.assign(mockUserProfile, updates);
      return mockUserProfile;
    }
    
    return apiClient.patch<UserProfile>(`/vendors/${vendorId}/profile`, updates);
  },
};

// ============= CATEGORY SERVICES =============

export const categoryService = {
  async getAll(): Promise<Category[]> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      return mockCategories;
    }
    
    return apiClient.get<Category[]>('/categories');
  },

  async getById(id: string): Promise<Category | null> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      return mockCategories.find(c => c.id === id) || null;
    }
    
    return apiClient.get<Category>(`/categories/${id}`);
  },
};

// ============= ADMIN SERVICES =============

export const adminService = {
  async getVendors(filters?: { status?: string }): Promise<AdminVendor[]> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      let vendors = [...mockAdminVendors];
      
      if (filters?.status) {
        vendors = vendors.filter(v => v.status === filters.status);
      }
      
      return vendors;
    }
    
    return apiClient.get<AdminVendor[]>('/admin/vendors', filters);
  },

  async approveVendor(vendorId: string): Promise<AdminVendor> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      const index = mockAdminVendors.findIndex(v => v.id === vendorId);
      if (index === -1) throw new Error('Vendor not found');
      
      mockAdminVendors[index] = {
        ...mockAdminVendors[index],
        status: 'approved',
      };
      return mockAdminVendors[index];
    }
    
    return apiClient.patch<AdminVendor>(`/admin/vendors/${vendorId}/approve`, {});
  },

  async rejectVendor(vendorId: string): Promise<AdminVendor> {
    if (apiClient.isMockMode()) {
      await mockDelay();
      const index = mockAdminVendors.findIndex(v => v.id === vendorId);
      if (index === -1) throw new Error('Vendor not found');
      
      mockAdminVendors[index] = {
        ...mockAdminVendors[index],
        status: 'rejected',
      };
      return mockAdminVendors[index];
    }
    
    return apiClient.patch<AdminVendor>(`/admin/vendors/${vendorId}/reject`, {});
  },
};

// ============= EXPORT ALL SERVICES =============

export const api = {
  products: productService,
  orders: orderService,
  vendors: vendorService,
  categories: categoryService,
  admin: adminService,
};

export default api;
