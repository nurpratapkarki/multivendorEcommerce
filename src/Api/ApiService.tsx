import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { MEDIA_URL, APIURL } from "./api";
import type {
  BaseUser, Vendor, Customer, Admin, Product, Category, Order, Address,
  PaymentMethod, Review, NotificationItem, RefundRequest, ReturnRequest,
  FAQ, Policy, ShippingMethod, PaymentGateway, VendorDocument,
  LoginCredentials, SignupCredentials, AuthResponse,
  Cart, SystemSettings, ProductVariant
} from "@/types";

// ================== Token Storage Keys ==================
const TOKEN_KEY = 'auth_access_token';
const REFRESH_TOKEN_KEY = 'auth_refresh_token';
const USER_KEY = 'auth_user';

// ================== Utility: Token Functions ==================
export const getAuthToken = (): string | null => localStorage.getItem(TOKEN_KEY);
export const getRefreshToken = (): string | null => localStorage.getItem(REFRESH_TOKEN_KEY);
export const getStoredUser = (): BaseUser | null => {
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
};

// ================== Refresh Token Logic ==================
const refreshAccessToken = async (): Promise<string | null> => {
  const refresh = getRefreshToken();
  if (!refresh) return null;

  try {
    const response = await fetch(`${APIURL}/auth/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem(TOKEN_KEY, data.access);
      return data.access;
    } else {
      localStorage.clear();
      toast.error("Session expired. Please log in again.");
      window.location.href = "/login";
      return null;
    }
  } catch {
    localStorage.clear();
    toast.error("Session expired. Please log in again.");
    window.location.href = "/login";
    return null;
  }
};

// ================== Unified Fetch Wrapper ==================
const apiFetch = async (endpoint: string, options: RequestInit = {}, retry = true, isPublic = false): Promise<any> => {
  const token = getAuthToken();
  const url = `${APIURL}/${endpoint}`;

  // For public endpoints, do NOT send Authorization header
  const headers: HeadersInit = {
    ...(options.headers || {}),
    ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
    ...(!isPublic && token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const response = await fetch(url, { ...options, headers });

  // Token expired: try refreshing once (only for authenticated requests)
  if (response.status === 401 && retry && !isPublic && getRefreshToken()) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      return apiFetch(endpoint, options, false, isPublic);
    }
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    // Don't show toast for public endpoints that fail
    if (!isPublic) {
      toast.error(data.message || data.detail || `HTTP error ${response.status}`);
    }

    const err: any = new Error(data.message || data.detail || response.statusText);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  // Only show success toast for non-GET requests
  if (options.method && options.method !== 'GET') {
    toast.success(data.message || "Success");
  }
  return data;
};

// ================== Core Requests ==================
export const postReq = async (url: string, data: unknown) =>
  apiFetch(url, { method: 'POST', body: JSON.stringify(data) });

export const putReq = async (url: string, data: unknown) =>
  apiFetch(url, { method: 'PUT', body: JSON.stringify(data) });

export const patchReq = async (url: string, data: unknown) =>
  apiFetch(url, { method: 'PATCH', body: JSON.stringify(data) });

export const getReq = async (url: string) =>
  apiFetch(url, { method: 'GET' });

export const getPublicReq = async (url: string) =>
  apiFetch(url, { method: 'GET' }, true, true);

export const deleteReq = async (url: string) =>
  apiFetch(url, { method: 'DELETE' });

export const postReqMultipart = async (url: string, formData: FormData) =>
  apiFetch(url, { method: 'POST', body: formData });

export const patchReqMultipart = async (url: string, formData: FormData) =>
  apiFetch(url, { method: 'PATCH', body: formData });

// ================== Helper: Media URL ==================
export const getMediaUrl = (path: string | null): string | null => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${MEDIA_URL}${path}`;
};

// ==================== AUTHENTICATION APIs ====================
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const data = await postReq('auth/login/', credentials);

  if (data?.tokens && data?.user) {
    localStorage.setItem(TOKEN_KEY, data.tokens.access);
    localStorage.setItem(REFRESH_TOKEN_KEY, data.tokens.refresh);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  }

  return {
    user: data.user || null,
    tokens: data.tokens || null,
    status: data.status || "400",
    message: data.message || "Login failed",
  };
};

export const signup = async (credentials: SignupCredentials): Promise<AuthResponse> => {
  const data = await postReq('auth/signup/', credentials);

  if (data?.tokens && data?.user) {
    localStorage.setItem(TOKEN_KEY, data.tokens.access);
    localStorage.setItem(REFRESH_TOKEN_KEY, data.tokens.refresh);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  }

  return {
    user: data.user || null,
    tokens: data.tokens || null,
    status: data.status || "400",
    message: data.message || "Signup failed",
  };
};

export const logout = async (): Promise<void> => {
  const refresh = getRefreshToken();
  try {
    if (refresh) {
      await postReq('auth/logout/', { refresh });
    }
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    localStorage.clear();
    toast.success("Logged out successfully");
  }
};

// ==================== USER APIs ====================
export const getUsers = async (params?: {
  search?: string;
  role?: string;
  is_active?: boolean;
}): Promise<BaseUser[]> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() ? `users/?${queryParams}` : 'users/';
  return getReq(url);
};

export const getUser = async (userId: string): Promise<BaseUser> =>
  getReq(`users/${userId}/`);

export const getCurrentUser = async (): Promise<BaseUser> =>
  getReq('users/me/');

export const updateUserProfile = async (data: Partial<BaseUser>): Promise<BaseUser> =>
  patchReq('users/update_profile/', data);

export const getUserStatistics = async (): Promise<{
  total_users: number;
  customers: number;
  vendors: number;
  admins: number;
  active_users: number;
  inactive_users: number;
}> => getReq('users/statistics/');

export const updateUser = async (userId: string, data: Partial<BaseUser>): Promise<BaseUser> =>
  patchReq(`users/${userId}/`, data);

export const deleteUser = async (userId: string): Promise<void> =>
  deleteReq(`users/${userId}/`);

// ==================== CUSTOMER PROFILE APIs ====================
export const getCustomerProfile = async (profileId: string): Promise<Customer> =>
  getReq(`customer-profiles/${profileId}/`);

export const getCustomerProfiles = async (): Promise<Customer[]> =>
  getReq('customer-profiles/');

export const updateCustomerProfile = async (profileId: string, data: Partial<Customer>): Promise<Customer> =>
  patchReq(`customer-profiles/${profileId}/`, data);

export const addToWishlist = async (profileId: string, productId: string): Promise<any> =>
  postReq(`customer-profiles/${profileId}/add_to_wishlist/`, { product_id: productId });

export const removeFromWishlist = async (profileId: string, productId: string): Promise<any> =>
  postReq(`customer-profiles/${profileId}/remove_from_wishlist/`, { product_id: productId });

// ==================== ADMIN PROFILE APIs ====================
export const getAdminProfile = async (profileId: string): Promise<Admin> =>
  getReq(`admin-profiles/${profileId}/`);

export const getAdminProfiles = async (): Promise<Admin[]> =>
  getReq('admin-profiles/');

// ==================== PRODUCT APIs ====================
export const getProducts = async (params?: {
  search?: string;
  category?: string;
  vendor?: string;
  min_price?: number;
  max_price?: number;
  min_rating?: number;
  in_stock?: boolean;
  is_featured?: boolean;
  is_trending?: boolean;
  page?: number;
}): Promise<{ results: Product[]; count: number; next: string | null; previous: string | null }> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() ? `products/?${queryParams}` : 'products/';
  return getPublicReq(url);
};

export const getProduct = async (productId: string): Promise<Product> => {
  try {
    return await getPublicReq(`products/${productId}/`);
  } catch (error) {
    // Fallback to authenticated request if public fails
    return await getReq(`products/${productId}/`);
  }
};

export const getFeaturedProducts = async (): Promise<Product[]> =>
  getPublicReq('products/featured/');

export const getTrendingProducts = async (): Promise<Product[]> =>
  getPublicReq('products/trending/');

export const getBestsellers = async (): Promise<Product[]> =>
  getPublicReq('products/bestsellers/');

export const getNewArrivals = async (): Promise<Product[]> =>
  getPublicReq('products/new_arrivals/');

export const getProductReviews = async (productId: string, params?: {
  rating?: number;
}): Promise<Review[]> => {
  const queryParams = new URLSearchParams();
  if (params?.rating) {
    queryParams.append('rating', String(params.rating));
  }
  const url = queryParams.toString() 
    ? `products/${productId}/reviews/?${queryParams}` 
    : `products/${productId}/reviews/`;
  return getPublicReq(url);
};

export const getSimilarProducts = async (productId: string): Promise<Product[]> =>
  getPublicReq(`products/${productId}/similar/`);

export const createProduct = async (data: FormData): Promise<Product> =>
  postReqMultipart('products/', data);

export const updateProduct = async (productId: string, data: FormData | Partial<Product>): Promise<Product> => {
  if (data instanceof FormData) {
    return patchReqMultipart(`products/${productId}/`, data);
  }
  return patchReq(`products/${productId}/`, data);
};

export const deleteProduct = async (productId: string): Promise<void> =>
  deleteReq(`products/${productId}/`);

export const updateProductStock = async (productId: string, stock: number): Promise<Product> =>
  postReq(`products/${productId}/update_stock/`, { stock });

export const toggleProductFeatured = async (productId: string): Promise<Product> =>
  postReq(`products/${productId}/toggle_featured/`, {});

// ==================== PRODUCT VARIANT APIs ====================
export const getProductVariants = async (productId?: string): Promise<ProductVariant[]> => {
  const url = productId ? `product-variants/?product=${productId}` : 'product-variants/';
  return getReq(url);
};

export const createProductVariant = async (data: {
  product: string;
  name: string;
  options: Array<{
    value: string;
    label: string;
    available: boolean;
    priceModifier?: number;
  }>;
  price_modifier?: number;
}): Promise<ProductVariant> =>
  postReq('product-variants/', data);

export const updateProductVariant = async (
  variantId: string,
  data: Partial<ProductVariant>
): Promise<ProductVariant> =>
  patchReq(`product-variants/${variantId}/`, data);

export const deleteProductVariant = async (variantId: string): Promise<void> =>
  deleteReq(`product-variants/${variantId}/`);

// ==================== CATEGORY APIs ====================
export const getCategories = async (): Promise<Category[]> => 
  getPublicReq('categories/');

export const getCategory = async (categoryId: string): Promise<Category> =>
  getPublicReq(`categories/${categoryId}/`);

export const getCategoryTree = async (): Promise<Category[]> =>
  getPublicReq('categories/tree/');

export const getCategoryProducts = async (categoryId: string): Promise<Product[]> =>
  getPublicReq(`categories/${categoryId}/products/`);

export const createCategory = async (data: Partial<Category>): Promise<Category> =>
  postReq('categories/', data);

export const updateCategory = async (categoryId: string, data: Partial<Category>): Promise<Category> =>
  patchReq(`categories/${categoryId}/`, data);

export const deleteCategory = async (categoryId: string): Promise<void> =>
  deleteReq(`categories/${categoryId}/`);

// ==================== VENDOR APIs ====================
export const getVendors = async (params?: {
  search?: string;
  business_type?: string;
  is_approved?: boolean;
  approval_status?: string;
  ordering?: string;
}): Promise<Vendor[]> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() ? `vendors/?${queryParams}` : 'vendors/';
  return getPublicReq(url);
};

export const getVendor = async (vendorId: string): Promise<Vendor> =>
  getPublicReq(`vendors/${vendorId}/`);

export const createVendor = async (data: Partial<Vendor>): Promise<Vendor> =>
  postReq('vendors/', data);

export const updateVendor = async (vendorId: string, data: Partial<Vendor>): Promise<Vendor> =>
  patchReq(`vendors/${vendorId}/`, data);

export const approveVendor = async (vendorId: string): Promise<Vendor> =>
  postReq(`vendors/${vendorId}/approve/`, {});

export const rejectVendor = async (vendorId: string, reason: string): Promise<Vendor> =>
  postReq(`vendors/${vendorId}/reject/`, { reason });

export const getVendorStatistics = async (vendorId: string): Promise<{
  total_products: number;
  total_sales: number;
  rating: number;
  review_count: number;
  total_revenue: number;
  pending_orders: number;
  processing_orders: number;
}> => getReq(`vendors/${vendorId}/statistics/`);

export const getVendorProducts = async (vendorId: string, params?: {
  category?: string;
  page?: number;
}): Promise<Product[]> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() 
    ? `vendors/${vendorId}/products/?${queryParams}` 
    : `vendors/${vendorId}/products/`;
  return getReq(url);
};

// ==================== VENDOR DOCUMENT APIs ====================
export const getVendorDocuments = async (): Promise<VendorDocument[]> =>
  getReq('vendor-documents/');

export const uploadVendorDocument = async (data: FormData): Promise<VendorDocument> =>
  postReqMultipart('vendor-documents/', data);

export const verifyVendorDocument = async (documentId: string): Promise<VendorDocument> =>
  postReq(`vendor-documents/${documentId}/verify/`, {});

export const rejectVendorDocument = async (documentId: string): Promise<VendorDocument> =>
  postReq(`vendor-documents/${documentId}/reject_document/`, {});

// ==================== ADDRESS APIs ====================
export const getAddresses = async (): Promise<Address[]> => 
  getReq('addresses/');

export const getAddress = async (addressId: string): Promise<Address> =>
  getReq(`addresses/${addressId}/`);

export const createAddress = async (data: Partial<Address>): Promise<Address> =>
  postReq('addresses/', data);

export const updateAddress = async (addressId: string, data: Partial<Address>): Promise<Address> =>
  patchReq(`addresses/${addressId}/`, data);

export const deleteAddress = async (addressId: string): Promise<void> =>
  deleteReq(`addresses/${addressId}/`);

export const setDefaultAddress = async (addressId: string): Promise<Address> =>
  postReq(`addresses/${addressId}/set_default/`, {});

// ==================== PAYMENT METHOD APIs ====================
export const getPaymentMethods = async (): Promise<PaymentMethod[]> =>
  getReq('payment-methods/');

export const createPaymentMethod = async (data: Partial<PaymentMethod>): Promise<PaymentMethod> =>
  postReq('payment-methods/', data);

export const deletePaymentMethod = async (paymentMethodId: string): Promise<void> =>
  deleteReq(`payment-methods/${paymentMethodId}/`);

export const setDefaultPaymentMethod = async (paymentMethodId: string): Promise<PaymentMethod> =>
  postReq(`payment-methods/${paymentMethodId}/set_default/`, {});

// ==================== CART APIs ====================
export const getCart = async (): Promise<Cart> =>
  getReq('cart/my_cart/');

export const addToCart = async (data: {
  product_id: string;
  quantity: number;
  variants?: Record<string, string>;
}): Promise<Cart> =>
  postReq('cart/add_item/', data);

export const updateCartItem = async (data: {
  item_id: string;
  quantity: number;
}): Promise<Cart> =>
  postReq('cart/update_item/', data);

export const removeFromCart = async (itemId: string): Promise<Cart> =>
  postReq('cart/remove_item/', { item_id: itemId });

export const clearCart = async (): Promise<Cart> =>
  postReq('cart/clear/', {});

// ==================== ORDER APIs ====================
export const getOrders = async (params?: {
  status?: string;
  payment_status?: string;
  ordering?: string;
  customer?: string;
}): Promise<Order[]> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() ? `orders/?${queryParams}` : 'orders/';
  return getReq(url);
};

export const getOrder = async (orderId: string): Promise<Order> =>
  getReq(`orders/${orderId}/`);

export const createOrder = async (data: {
  vendor: string;
  customer: string;
  items_data: Array<{
    product: string;
    quantity: number;
    price: number;
    variants?: Record<string, string>;
  }>;
  shipping_address: string;
  billing_address?: string;
  payment_method: string;
  shipping?: number;
  tax?: number;
  discount?: number;
  notes?: string;
}): Promise<Order> =>
  postReq('orders/', data);

export const updateOrderStatus = async (orderId: string, data: {
  status: string;
}): Promise<Order> =>
  postReq(`orders/${orderId}/update_status/`, data);

export const updateOrderTracking = async (orderId: string, data: {
  tracking_number?: string;
  carrier?: string;
  tracking_url?: string;
}): Promise<Order> =>
  postReq(`orders/${orderId}/update_tracking/`, data);

export const getOrderStatistics = async (): Promise<{
  total_orders: number;
  pending: number;
  processing: number;
  shipped: number;
  delivered: number;
  cancelled: number;
  total_revenue: number;
}> => getReq('orders/statistics/');

export const cancelOrder = async (orderId: string): Promise<Order> =>
  updateOrderStatus(orderId, { status: 'cancelled' });

// ==================== REVIEW APIs ====================
export const getReviews = async (params?: {
  product?: string;
  rating?: number;
  is_verified_purchase?: boolean;
}): Promise<Review[]> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() ? `reviews/?${queryParams}` : 'reviews/';
  return getPublicReq(url);
};

export const createReview = async (data: {
  product: string;
  rating: number;
  title?: string;
  comment: string;
  images?: string[];
}): Promise<Review> =>
  postReq('reviews/', data);

export const updateReview = async (reviewId: string, data: Partial<Review>): Promise<Review> =>
  patchReq(`reviews/${reviewId}/`, data);

export const deleteReview = async (reviewId: string): Promise<void> =>
  deleteReq(`reviews/${reviewId}/`);

export const markReviewHelpful = async (reviewId: string): Promise<Review> =>
  postReq(`reviews/${reviewId}/mark_helpful/`, {});

// ==================== VENDOR RESPONSE APIs ====================
export const createVendorResponse = async (data: {
  review: string;
  comment: string;
}): Promise<any> =>
  postReq('vendor-responses/', data);

// ==================== NOTIFICATION APIs ====================
export const getNotifications = async (params?: {
  type?: string;
  read?: boolean;
}): Promise<NotificationItem[]> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() ? `notifications/?${queryParams}` : 'notifications/';
  return getReq(url);
};

export const getUnreadNotificationCount = async (): Promise<{ unread_count: number }> =>
  getReq('notifications/unread_count/');

export const markNotificationRead = async (notificationId: string): Promise<NotificationItem> =>
  postReq(`notifications/${notificationId}/mark_read/`, {});

export const markAllNotificationsRead = async (): Promise<void> =>
  postReq('notifications/mark_all_read/', {});

// ==================== REFUND & RETURN APIs ====================
export const getRefundRequests = async (params?: {
  status?: string;
}): Promise<RefundRequest[]> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() ? `refund-requests/?${queryParams}` : 'refund-requests/';
  return getReq(url);
};

export const createRefundRequest = async (data: {
  order: string;
  reason: string;
  amount: number;
}): Promise<RefundRequest> =>
  postReq('refund-requests/', data);

export const processRefundRequest = async (
  refundId: string, 
  status: string, 
  admin_notes?: string
): Promise<any> =>
  postReq(`refund-requests/${refundId}/process/`, { status, admin_notes });

export const getReturnRequests = async (params?: {
  status?: string;
}): Promise<ReturnRequest[]> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() ? `return-requests/?${queryParams}` : 'return-requests/';
  return getReq(url);
};

export const createReturnRequest = async (data: {
  order: string;
  items: Array<{
    product: string;
    quantity: number;
  }>;
  reason: string;
  images?: string[];
}): Promise<ReturnRequest> =>
  postReq('return-requests/', data);

export const processReturnRequest = async (
  returnId: string,
  status: string,
  admin_notes?: string
): Promise<any> =>
  postReq(`return-requests/${returnId}/process/`, { status, admin_notes });

// ==================== MESSAGE APIs ====================
export const getMessages = async (): Promise<any[]> =>
  getReq('messages/');

export const getMessage = async (messageId: string): Promise<any> =>
  getReq(`messages/${messageId}/`);

export const sendMessage = async (data: {
  recipient: string;
  vendor?: string;
  product?: string;
  order?: string;
  subject: string;
  message: string;
}): Promise<any> =>
  postReq('messages/', data);

export const markMessageRead = async (messageId: string): Promise<any> =>
  postReq(`messages/${messageId}/mark_read/`, {});

export const getConversations = async (): Promise<any[]> =>
  getReq('messages/conversations/');

export const getConversationWith = async (userId: string): Promise<any[]> =>
  getReq(`messages/conversation_with/?user_id=${userId}`);

// ==================== COUPON APIs ====================
export const getCoupons = async (params?: {
  is_active?: boolean;
  discount_type?: string;
  vendor?: string;
}): Promise<any[]> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() ? `coupons/?${queryParams}` : 'coupons/';
  return getReq(url);
};

export const validateCoupon = async (data: {
  code: string;
  subtotal: number;
}): Promise<{
  valid: boolean;
  discount: number;
  coupon_id: string;
  message: string;
}> =>
  postReq('coupons/validate/', data);

export const createCoupon = async (data: any): Promise<any> =>
  postReq('coupons/', data);

export const updateCoupon = async (couponId: string, data: any): Promise<any> =>
  patchReq(`coupons/${couponId}/`, data);

export const deleteCoupon = async (couponId: string): Promise<void> =>
  deleteReq(`coupons/${couponId}/`);

// ==================== FAQ & POLICY APIs ====================
export const getFAQs = async (params?: { 
  category?: string;
  is_active?: boolean;
}): Promise<FAQ[]> => {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });
  }
  const url = queryParams.toString() ? `faqs/?${queryParams}` : 'faqs/';
  return getPublicReq(url);
};

export const getFAQsByCategory = async (): Promise<Record<string, FAQ[]>> =>
  getPublicReq('faqs/by_category/');

export const getPolicies = async (): Promise<Policy[]> => 
  getPublicReq('policies/');

export const getPolicy = async (type: string): Promise<Policy> =>
  getPublicReq(`policies/${type}/`);

// ==================== SYSTEM SETTINGS APIs ====================
export const getSystemSettings = async (): Promise<SystemSettings[]> =>
  getReq('system-settings/');

export const updateSystemSettings = async (
  settingsId: string, 
  data: Partial<SystemSettings>
): Promise<SystemSettings> =>
  patchReq(`system-settings/${settingsId}/`, data);

// ==================== SHIPPING & PAYMENT GATEWAY APIs ====================
export const getShippingMethods = async (): Promise<ShippingMethod[]> =>
  getPublicReq('shipping-methods/');

export const getPaymentGateways = async (): Promise<PaymentGateway[]> =>
  getReq('payment-gateways/');

export const createShippingMethod = async (data: Partial<ShippingMethod>): Promise<ShippingMethod> =>
  postReq('shipping-methods/', data);

export const updateShippingMethod = async (
  methodId: string,
  data: Partial<ShippingMethod>
): Promise<ShippingMethod> =>
  patchReq(`shipping-methods/${methodId}/`, data);

export const deleteShippingMethod = async (methodId: string): Promise<void> =>
  deleteReq(`shipping-methods/${methodId}/`);

// ==================== LEGACY/COMPATIBILITY FUNCTIONS ====================
// These functions provide backward compatibility with existing frontend code

export const getCustomer = (customerId: string) => getCustomerProfile(customerId);
export const getAdmin = (adminId: string) => getAdminProfile(adminId);

// Search-related (if you add these endpoints later)
export const getSearchSuggestions = async (query: string, limit: number = 10) => {
  // Placeholder - implement when backend endpoint exists
  return [];
};

export const getSearchHistory = async (limit: number = 10) => {
  // Placeholder - implement when backend endpoint exists
  return [];
};

export const saveSearch = async (query: string) => {
  // Placeholder - implement when backend endpoint exists
  return { status: 'ok' };
};

export const clearSearchHistory = async () => {
  // Placeholder - implement when backend endpoint exists
  return { status: 'ok' };
};

// Wishlist convenience functions (using customer profile endpoints)
export const getWishlist = async () => {
  // This would need to be implemented through customer profile
  return [];
};

export const toggleWishlist = async (productId: string) => {
  // This would need customer profile ID - implement based on your auth state
  return { status: 'ok' };
};

export const isInWishlist = async (productId: string) => {
  // Placeholder
  return { in_wishlist: false };
};

// Recently viewed (implement via customer profile if needed)
export const getRecentlyViewed = async (limit: number = 10) => {
  return [];
};

export const addRecentlyViewed = async (productId: string) => {
  return { status: 'ok' };
};

export const clearRecentlyViewed = async () => {
  return { status: 'ok' };
};

// Admin stats (if implemented)
export const getAdminStats = async () => {
  return getUserStatistics();
};

export const getAdminReports = async (params?: { range?: string }) => {
  // Placeholder - implement when backend endpoint exists
  return {
    totalSales: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    growth: 0,
    byVendor: [],
    byCategory: []
  };
};

// Vendor stats convenience
export const getVendorStats = async () => {
  // This needs the vendor ID - should be called from vendor context
  const user = getStoredUser();
  if (user && user.role === 'vendor') {
    // Get vendor ID from user's vendor profile
    // This is a placeholder - adjust based on your user structure
    return { status: 'ok' };
  }
  throw new Error('Not a vendor');
};

// Payment-related (implement when payment endpoints exist)
export const createPaymentIntent = async (orderId: string, paymentMethod: string = 'stripe') => {
  // Placeholder
  return { client_secret: '' };
};

export const confirmPayment = async (orderId: string, paymentIntentId: string) => {
  // Placeholder
  return { status: 'confirmed' };
};

export const calculateTax = async (subtotal: number, shippingAddress: any) => {
  // Placeholder
  return { tax: 0, tax_rate: 0, subtotal };
};

// Shipping-related (implement when shipping endpoints exist)
export const calculateShipping = async (data: any) => {
  // Placeholder
  return [];
};

export const generateShippingLabel = async (orderId: string, data: any) => {
  // Placeholder
  return {
    tracking_number: '',
    carrier: '',
    service: '',
    label_url: '',
    estimated_delivery: '',
    created_at: ''
  };
};

// Product bulk operations (implement if needed)
export const bulkUploadProducts = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  // Placeholder
  return { status: 'ok', created: 0, errors: [], products: [] };
};

export const downloadProductTemplate = async (): Promise<Blob> => {
  // Placeholder
  return new Blob();
};

// Order marking helpers (using updateOrderStatus)
export const markOrderProcessing = (orderId: string) => 
  updateOrderStatus(orderId, { status: 'processing' });

export const markOrderShipped = (orderId: string, data: any) => 
  updateOrderTracking(orderId, data);

export const markOrderDelivered = (orderId: string) => 
  updateOrderStatus(orderId, { status: 'delivered' });

// Message helpers
export const getInbox = () => getMessages();
export const getSentMessages = () => getMessages();
export const replyToMessage = (messageId: string, message: string) => 
  sendMessage({ recipient: '', subject: 'Re:', message });
export const getUnreadMessageCount = () => 
  getReq('messages/').then((msgs: any[]) => ({ unread_count: msgs.filter(m => !m.is_read).length }));

// Refund helper
export const executeRefund = (refundId: string) => 
  processRefundRequest(refundId, 'completed');

// Change password (implement if endpoint exists)
export const changePassword = async (data: { 
  current_password: string; 
  new_password: string 
}) => {
  // Placeholder
  return { status: 'ok', message: 'Password changed' };
};