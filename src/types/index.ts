// ==================== USER TYPES ====================
export type UserRole = 'customer' | 'vendor' | 'admin';

export interface BaseUser {
  id: string;
  email: string;
  role: UserRole;
  firstName?: string;
  lastName?: string;
  first_name?: string; // Backend field name
  last_name?: string; // Backend field name
  phone?: string;
  avatar?: string;
  isActive?: boolean;
  is_active?: boolean; // Backend field name
  dateJoined?: string;
  date_joined?: string; // Backend field name
  lastLogin?: string;
  last_login?: string; // Backend field name
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number; // seconds
}

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  firstName?: string;
  lastName?: string;
  phone?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role: UserRole;
}

export interface SignupCredentials extends LoginCredentials {
  firstName?: string;
  lastName?: string;
}

export interface AuthResponse {
  user: AuthUser;
  tokens: AuthTokens;
  status: string;
  message: string;
}

export interface Customer extends BaseUser {
  role: 'customer';
  addresses: Address[];
  wishlist: string[]; // Product IDs
  recentlyViewed: string[]; // Product IDs
  notifications: NotificationItem[];
}

export interface Vendor extends BaseUser {
  role: 'vendor';
  businessName?: string; // camelCase
  business_name?: string; // snake_case from backend
  businessType?: string; // camelCase
  business_type?: string; // snake_case from backend
  description?: string;
  businessEmail?: string; // camelCase
  business_email?: string; // snake_case from backend
  businessPhone?: string; // camelCase
  business_phone?: string; // snake_case from backend
  businessAddress?: Address; // camelCase
  business_address?: string; // snake_case from backend (ID)
  business_address_detail?: Address; // Full address object from backend
  storeLogo?: string; // camelCase
  store_logo?: string; // snake_case from backend
  storeBanner?: string; // camelCase
  store_banner?: string; // snake_case from backend
  documents?: VendorDocument[];
  isApproved?: boolean; // camelCase
  is_approved?: boolean; // snake_case from backend
  approvalStatus?: 'pending' | 'approved' | 'rejected'; // camelCase
  approval_status?: 'pending' | 'approved' | 'rejected'; // snake_case from backend
  rejectionReason?: string; // camelCase
  rejection_reason?: string; // snake_case from backend
  totalProducts?: number; // camelCase
  total_products?: number; // snake_case from backend
  totalSales?: number; // camelCase
  total_sales?: number; // snake_case from backend
  rating?: number;
  reviewCount?: number; // camelCase
  review_count?: number; // snake_case from backend
  refundPolicy?: string; // camelCase
  refund_policy?: string; // snake_case from backend
  shippingPolicy?: string; // camelCase
  shipping_policy?: string; // snake_case from backend
  commission?: number; // Percentage
  paymentMethods?: PaymentMethod[];
  user?: BaseUser; // User object from backend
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
  vendorId?: string; // From backend: vendor_id
  vendor_id?: string; // Backend field name
  vendor_name?: string; // Backend field name
  vendor?: VendorInfo; // Full vendor object (when available)
  name: string;
  description?: string;
  categoryId?: string; // From backend: category_id
  category_id?: string; // Backend field name
  category_name?: string; // Backend field name
  category?: Category; // Full category object (when available)
  price: number;
  originalPrice?: number; // From backend: original_price
  original_price?: number; // Backend field name
  discount?: number;
  stock?: number;
  stockQuantity?: number; // Alternative field name
  stock_quantity?: number; // Backend field name
  inStock?: boolean; // From backend: in_stock
  in_stock?: boolean; // Backend field name
  image?: string;
  images?: ProductImage[] | string[]; // Can be array of objects or strings (deprecated, use product_images)
  product_images?: ProductImage[]; // New field for multiple product images
  tags?: string[];
  variants?: ProductVariant[];
  specifications?: Record<string, string>;
  rating?: number | string; // Can be number or string from backend
  reviewCount?: number | string; // From backend: review_count
  review_count?: number | string; // Backend field name
  reviews?: Review[];
  isActive?: boolean; // From backend: is_active
  is_active?: boolean; // Backend field name
  isFeatured?: boolean; // From backend: is_featured
  is_featured?: boolean; // Backend field name
  isTrending?: boolean; // From backend: is_trending
  is_trending?: boolean; // Backend field name
  createdAt?: string; // From backend: created_at
  created_at?: string; // Backend field name
  updatedAt?: string; // From backend: updated_at
  updated_at?: string; // Backend field name
}

export interface VendorInfo {
  id: string;
  name: string;
  businessName?: string;
  business_name?: string;
  logo?: string;
  rating?: number;
  totalProducts?: number;
  total_products?: number;
}

export interface ProductVariantOption {
  value: string; // e.g., "red", "M"
  label: string; // e.g., "Red", "Medium"
  available: boolean; // Whether this option is in stock
  priceModifier?: number; // Additional cost for this specific option
}

export interface ProductVariant {
  id: string;
  product?: string; // Product ID (from backend)
  name: string; // e.g., "Color", "Size", "Material"
  options: ProductVariantOption[]; // Array of variant options
  price_modifier?: number; // Default price modifier for this variant type
  priceModifier?: number; // Alternative field name
}

export interface ProductImage {
  id: string;
  productId?: string;
  product_id?: string;
  imageUrl?: string;
  image_url?: string;
  image?: string; // Backend field name
  altText?: string;
  alt_text?: string;
  isPrimary?: boolean;
  is_primary?: boolean;
  order?: number;
}

// ==================== CATEGORY TYPES ====================

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image: string;
  parentId?: string;
  parent?: Category; // Optional parent category object
  children?: Category[];
  productCount: number;
  isActive: boolean;
  order: number;
}

// ==================== ORDER TYPES ====================

export interface Order {
  id: string;
  order_number: string;
  customer: string | { id: string }; // UUID or object with id
  customer_name?: string; // From serializer
  vendor: string; // UUID
  vendor_name?: string; // From serializer
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  status: OrderStatus;
  payment_status: PaymentStatus;
  payment_method: string;
  shipping_address: Record<string, any>; // JSONField
  billing_address?: Record<string, any>; // JSONField
  tracking_number?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
  estimated_delivery?: string;
  delivered_at?: string;
  cancelled_at?: string;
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
  order: string; // UUID
  product: string; // UUID
  product_name: string;
  product_image: string;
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
  customerId?: string;
  id: string;
  user?: string; // Backend field
  userId?: string; // Frontend field
  label?: string; // e.g., "Home", "Office"
  full_name?: string; // Backend field
  fullName?: string; // Frontend field
  phone: string;
  street: string;
  street2?: string;
  city: string;
  state: string;
  zip_code?: string; // Backend field
  zipCode?: string; // Frontend field
  country: string;
  is_default?: boolean; // Backend field
  full_address?: string; // Backend field
  isDefault?: boolean; // Frontend field
  created_at?: string; // Backend field
  createdAt?: string; // Frontend field
  updated_at?: string; // Backend field
  updatedAt?: string; // Frontend field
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
  created_at?: string;
  updated_at?: string;
  vendorResponse?: VendorResponse;
}

export interface VendorResponse {
  id: string;
  reviewId: string;
  vendorId: string;
  comment: string;
  createdAt: string;
}

// ==================== NOTIFICATION ITEM TYPES ====================

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  read: boolean;
  timestamp: string;
}

export type NotificationType =
  | 'order'
  | 'payment'
  | 'shipping'
  | 'product'
  | 'promotion'
  | 'system'
  | 'vendor_approval'
  | 'review'
  | 'message';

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
// Note: These are computed/aggregated types, not stored in database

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

  // General Settings
  siteName?: string;
  site_name?: string;
  siteDescription?: string;
  site_description?: string;
  siteLogo?: string;
  site_logo?: string;
  contactEmail?: string;
  contact_email?: string;
  supportEmail?: string;
  support_email?: string;
  contactPhone?: string;
  contact_phone?: string;

  // Financial Settings
  defaultCommission?: number;
  default_commission?: number;
  currency?: string;
  taxRate?: number;
  tax_rate?: number;

  // Payment Gateway Settings
  stripePublicKey?: string;
  stripe_public_key?: string;
  stripeSecretKey?: string;
  stripe_secret_key?: string;
  paypalClientId?: string;
  paypal_client_id?: string;
  paypalSecret?: string;
  paypal_secret?: string;
  testMode?: boolean;
  payment_test_mode?: boolean;

  // Shipping Settings
  defaultShippingRate?: number;
  default_shipping_rate?: number;
  freeShippingThreshold?: number;
  free_shipping_threshold?: number;

  // Email/SMTP Settings
  smtpHost?: string;
  smtp_host?: string;
  smtpPort?: number;
  smtp_port?: number;
  smtpUsername?: string;
  smtp_username?: string;
  smtpPassword?: string;
  smtp_password?: string;
  smtpUseTls?: boolean;
  smtp_use_tls?: boolean;

  // Notification Settings
  pushNotifications?: boolean;
  push_notifications_enabled?: boolean;
  emailNotifications?: boolean;
  email_notifications_enabled?: boolean;
  smsGateway?: string;
  sms_gateway?: string;

  // SEO Settings
  metaTitle?: string;
  meta_title?: string;
  metaDescription?: string;
  meta_description?: string;
  metaKeywords?: string;
  meta_keywords?: string;
  googleAnalyticsId?: string;
  google_analytics_id?: string;

  // Security Settings
  sslEnforced?: boolean;
  ssl_enforced?: boolean;
  rateLimiting?: boolean;
  rate_limiting_enabled?: boolean;

  // System Settings
  shippingMethods?: ShippingMethod[];
  paymentGateways?: PaymentGateway[];
  socialMedia?: Record<string, string>;
  social_media?: Record<string, string>;
  maintenanceMode?: boolean;
  maintenance_mode?: boolean;
  updatedAt?: string;
  updated_at?: string;
}

export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  cost: number | string; // Can be number or string from backend
  estimated_days?: number; // Backend field
  estimatedDays?: number; // Frontend field
  is_active?: boolean; // Backend field
  isActive?: boolean; // Frontend field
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

// ==================== NOTIFICATION TYPES ====================

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  read: boolean;
  timestamp: string;
}