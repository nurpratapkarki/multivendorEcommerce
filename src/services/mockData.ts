/**
 * Mock Data Repository
 * Centralized mock data for development and testing
 */

import { Product, VendorInfo, Category, Vendor, Customer, Admin, Order } from '@/types';

// Vendor Info (simplified for product listings)
export const mockVendorInfo: VendorInfo[] = [
  {
    id: '1',
    name: 'TechGear Pro',
    logo: '',
    rating: 4.8,
    totalProducts: 45,
  },
  {
    id: '2',
    name: 'Fashion Hub',
    logo: '',
    rating: 4.6,
    totalProducts: 123,
  },
  {
    id: '3',
    name: 'Home Essentials',
    logo: '',
    rating: 4.7,
    totalProducts: 89,
  },
];

// Full Vendor Profiles
export const mockVendors: Vendor[] = [
  {
    id: '1',
    email: 'vendor@techgear.com',
    role: 'vendor',
    firstName: 'John',
    lastName: 'Smith',
    phone: '+1-555-0101',
    avatar: '',
    isActive: true,
    dateJoined: '2024-01-15T10:00:00Z',
    lastLogin: '2025-10-07T09:30:00Z',
    businessName: 'TechGear Pro',
    businessType: 'Electronics Retailer',
    description: 'Premium electronics and accessories',
    businessEmail: 'contact@techgear.com',
    businessPhone: '+1-555-0101',
    businessAddress: {
      id: 'addr-1',
      userId: '1',
      fullName: 'TechGear Pro',
      phone: '+1-555-0101',
      street: '123 Tech Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105',
      country: 'USA',
      isDefault: true,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
    },
    storeLogo: '',
    documents: [],
    isApproved: true,
    approvalStatus: 'approved',
    totalProducts: 45,
    totalSales: 125000,
    rating: 4.8,
    reviewCount: 342,
    commission: 10,
    paymentMethods: [],
  },
];

// Categories
export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    slug: 'electronics',
    description: 'All electronic devices and accessories',
    image: '/assets/category-electronics.jpg',
    productCount: 245,
    isActive: true,
    order: 1,
  },
  {
    id: '2',
    name: 'Fashion',
    slug: 'fashion',
    description: 'Clothing, shoes, and accessories',
    image: '/assets/category-fashion.jpg',
    productCount: 532,
    isActive: true,
    order: 2,
  },
  {
    id: '3',
    name: 'Home & Garden',
    slug: 'home-garden',
    description: 'Home decor and garden essentials',
    image: '/assets/category-home.jpg',
    productCount: 178,
    isActive: true,
    order: 3,
  },
];

// Products
export const mockProducts: Product[] = [
  {
    id: '1',
    vendorId: '1',
    vendor: mockVendorInfo[0],
    name: 'Wireless Headphones',
    description: 'Premium noise-canceling wireless headphones with 30-hour battery life',
    category: 'Electronics',
    categoryId: '1',
    price: 199.99,
    originalPrice: 249.99,
    discount: 20,
    stock: 50,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e'],
    tags: ['headphones', 'wireless', 'noise-canceling'],
    rating: 4.8,
    reviewCount: 324,
    reviews: [],
    isActive: true,
    isFeatured: true,
    createdAt: '2024-06-01T10:00:00Z',
    updatedAt: '2024-09-15T14:30:00Z',
  },
  {
    id: '2',
    vendorId: '1',
    vendor: mockVendorInfo[0],
    name: 'Smart Watch',
    description: 'Feature-rich smartwatch with health tracking and notifications',
    category: 'Electronics',
    categoryId: '1',
    price: 149.99,
    stock: 100,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30'],
    tags: ['smartwatch', 'health', 'fitness'],
    rating: 4.6,
    reviewCount: 218,
    reviews: [],
    isActive: true,
    isTrending: true,
    createdAt: '2024-07-10T11:00:00Z',
    updatedAt: '2024-09-20T16:45:00Z',
  },
];

// Export Order types from main types file
export type { Order, OrderItem, Address, OrderStatus, PaymentStatus, RefundRequest, ReturnRequest } from '@/types';

export const mockOrders: Order[] = [];

// Vendor Stats
export interface VendorStatistics {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  averageRating: number;
  pendingOrders: number;
  lowStockProducts: number;
  revenueGrowth: number;
}

export const mockVendorStats: VendorStatistics = {
  totalRevenue: 24567.89,
  totalOrders: 148,
  totalProducts: 45,
  averageRating: 4.8,
  pendingOrders: 12,
  lowStockProducts: 3,
  revenueGrowth: 23,
};

// Admin Vendors
export interface AdminVendor {
  id: string;
  name: string;
  email: string;
  status: 'pending' | 'approved' | 'rejected';
  products: number;
  sales: number;
  joinedDate: string;
  commission: number;
}

export const mockAdminVendors: AdminVendor[] = [
  {
    id: '1',
    name: 'TechGear Pro',
    email: 'contact@techgear.com',
    status: 'approved',
    products: 45,
    sales: 12500,
    joinedDate: '2025-09-15',
    commission: 10,
  },
  {
    id: '2',
    name: 'Fashion Hub',
    email: 'info@fashionhub.com',
    status: 'approved',
    products: 123,
    sales: 45800,
    joinedDate: '2025-08-10',
    commission: 10,
  },
  {
    id: '3',
    name: 'Home Essentials',
    email: 'support@homeessentials.com',
    status: 'pending',
    products: 89,
    sales: 32100,
    joinedDate: '2025-07-22',
    commission: 10,
  },
];

// Mock Customers
export const mockCustomers: Customer[] = [
  {
    id: 'cust-1',
    email: 'customer@example.com',
    role: 'customer',
    firstName: 'Jane',
    lastName: 'Doe',
    phone: '+1-555-0202',
    isActive: true,
    dateJoined: '2024-03-10T08:00:00Z',
    lastLogin: '2025-10-07T10:15:00Z',
    addresses: [],
    wishlist: [],
    recentlyViewed: [],
    notifications: [],
  },
];

// Mock Admins
export const mockAdmins: Admin[] = [
  {
    id: 'admin-1',
    email: 'admin@example.com',
    role: 'admin',
    firstName: 'Admin',
    lastName: 'User',
    isActive: true,
    dateJoined: '2023-01-01T00:00:00Z',
    lastLogin: '2025-10-07T08:00:00Z',
    permissions: ['manage_users', 'manage_vendors', 'manage_products', 'manage_orders', 'view_reports'],
    department: 'Operations',
  },
];

// User Profile
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'customer' | 'vendor' | 'admin';
  phone?: string;
  businessName?: string;
  storeName?: string;
}

export const mockUserProfile: UserProfile = {
  id: 'USER-001',
  name: 'John Vendor',
  email: 'vendor@example.com',
  role: 'vendor',
  phone: '+1 234 567 8900',
  businessName: 'TechVendor LLC',
  storeName: 'TechVendor',
};
