// ==================== USER TYPES ====================

export type UserRole = 'customer' | 'vendor' | 'admin';

export interface BaseUser {
  id: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  isActive: boolean;
  dateJoined: string;
  lastLogin?: string;
}

export interface Customer extends BaseUser {
  role: 'customer';
  addresses: Address[];
  wishlist: string[]; // Product IDs
  recentlyViewed: string[]; // Product IDs
  notifications: Notification[];
}

export interface Vendor extends BaseUser {
  role: 'vendor';
  businessName: string;
  businessType: string;
  description: string;
  businessEmail: string;
  businessPhone: string;
  businessAddress: Address;
  storeLogo?: string;
  storeBanner?: string;
  documents: VendorDocument[];
  isApproved: boolean;
  approvalStatus: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  totalProducts: number;
  totalSales: number;
  rating: number;
  reviewCount: number;
  refundPolicy?: string;
  shippingPolicy?: string;
  commission: number; // Percentage
  paymentMethods: PaymentMethod[];
}

export interface Admin extends BaseUser {
  role: 'admin';
  permissions: AdminPermission[];
  department?: string;
}

export interface VendorDocument {
  id: string;
  type: 'business_license' | 'tax_id' | 'identity_proof' | 'other';
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
  status: 'pending' | 'verified' | 'rejected';
}

export type AdminPermission =
  | 'manage_users'
  | 'manage_vendors'
  | 'manage_products'
  | 'manage_orders'
  | 'manage_categories'
  | 'view_reports'
  | 'manage_settings'
  | 'manage_payments';

// ==================== PRODUCT TYPES ====================

export interface Product {
  id: string;
  vendorId: string;
  vendor: VendorInfo; // Simplified vendor info for product listing
  name: string;
  description: string;
  category: string;
  categoryId: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  stock: number;
  inStock: boolean;
  image: string;
  images: string[];
  tags: string[];
  variants?: ProductVariant[];
  specifications?: Record<string, string>;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  isActive: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface VendorInfo {
  id: string;
  name: string;
  logo?: string;
  rating: number;
  totalProducts: number;
}

export interface ProductVariant {
  id: string;
  name: string; // e.g., "Color", "Size"
  options: string[]; // e.g., ["Red", "Blue"], ["S", "M", "L"]
  priceModifier?: number; // Additional cost for this variant
}

export interface ProductImage {
  id: string;
  productId: string;
  imageUrl: string;
  altText?: string;
  isPrimary: boolean;
  order: number;
}

// ==================== CATEGORY TYPES ====================

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image: string;
  parentId?: string;
  children?: Category[];
  productCount: number;
  isActive: boolean;
  order: number;
}

// ==================== ORDER TYPES ====================

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customer: CustomerInfo;
  vendorId: string;
  vendor: VendorInfo;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  shippingAddress: Address;
  billingAddress?: Address;
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
  deliveredAt?: string;
  cancelledAt?: string;
  refundRequest?: RefundRequest;
  returnRequest?: ReturnRequest;
}

export interface CustomerInfo {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'
  | 'returned';

export type PaymentStatus =
  | 'pending'
  | 'processing'
  | 'paid'
  | 'failed'
  | 'refunded'
  | 'partially_refunded';

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
  subtotal: number;
  variants?: Record<string, string>;
}

// ==================== CART TYPES ====================

export interface Cart {
  id: string;
  customerId: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  itemCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  selectedVariants?: Record<string, string>;
  price: number;
  subtotal: number;
}

// ==================== ADDRESS TYPES ====================

export interface Address {
  id: string;
  userId: string;
  label?: string; // e.g., "Home", "Office"
  fullName: string;
  phone: string;
  street: string;
  street2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

// ==================== PAYMENT TYPES ====================

export interface PaymentMethod {
  id: string;
  userId: string;
  type: 'card' | 'paypal' | 'bank_transfer' | 'cash_on_delivery';
  isDefault: boolean;
  // Card details (encrypted in real implementation)
  cardLast4?: string;
  cardBrand?: string;
  cardExpiry?: string;
  // PayPal details
  paypalEmail?: string;
  // Bank details
  bankName?: string;
  accountNumber?: string;
  createdAt: string;
}

// ==================== REVIEW TYPES ====================

export interface Review {
  id: string;
  productId: string;
  customerId: string;
  customer: CustomerInfo;
  rating: number;
  title?: string;
  comment: string;
  images?: string[];
  isVerifiedPurchase: boolean;
  helpfulCount: number;
  createdAt: string;
  updatedAt: string;
  vendorResponse?: VendorResponse;
}

export interface VendorResponse {
  id: string;
  vendorId: string;
  comment: string;
  createdAt: string;
}

// ==================== NOTIFICATION TYPES ====================

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
  data?: Record<string, any>;
}

export type NotificationType =
  | 'order'
  | 'payment'
  | 'shipping'
  | 'product'
  | 'promotion'
  | 'system'
  | 'vendor_approval'
  | 'review';

// ==================== REFUND & RETURN TYPES ====================

export interface RefundRequest {
  id: string;
  orderId: string;
  customerId: string;
  reason: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'processing' | 'completed';
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
  processedAt?: string;
  processedBy?: string;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  customerId: string;
  items: OrderItem[];
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'received' | 'refunded';
  images?: string[];
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
  processedAt?: string;
}

// ==================== ANALYTICS TYPES ====================

export interface VendorAnalytics {
  vendorId: string;
  period: 'day' | 'week' | 'month' | 'year';
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  averageOrderValue: number;
  topProducts: TopProduct[];
  revenueByDate: RevenueData[];
  ordersByStatus: { status: OrderStatus; count: number }[];
  lowStockProducts: Product[];
  recentOrders: Order[];
}

export interface TopProduct {
  product: Product;
  salesCount: number;
  revenue: number;
}

export interface RevenueData {
  date: string;
  revenue: number;
  orders: number;
}

export interface AdminAnalytics {
  period: 'day' | 'week' | 'month' | 'year';
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalVendors: number;
  pendingVendors: number;
  topVendors: { vendor: VendorInfo; revenue: number }[];
  topProducts: TopProduct[];
  revenueByDate: RevenueData[];
  ordersByStatus: { status: OrderStatus; count: number }[];
}

// ==================== SYSTEM TYPES ====================

export interface SystemSettings {
  id: string;
  siteName: string;
  siteDescription: string;
  siteLogo: string;
  contactEmail: string;
  contactPhone: string;
  defaultCommission: number;
  currency: string;
  taxRate: number;
  shippingMethods: ShippingMethod[];
  paymentGateways: PaymentGateway[];
  socialMedia: Record<string, string>;
  maintenanceMode: boolean;
  updatedAt: string;
}

export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  cost: number;
  estimatedDays: number;
  isActive: boolean;
}

export interface PaymentGateway {
  id: string;
  name: string;
  isActive: boolean;
  credentials?: Record<string, string>;
}

// ==================== FAQ & STATIC CONTENT TYPES ====================

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  isActive: boolean;
}

export interface Policy {
  id: string;
  type: 'privacy' | 'terms' | 'refund' | 'shipping';
  title: string;
  content: string;
  updatedAt: string;
}
