import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/customer/Home";
import ProductListing from "./pages/customer/ProductListing";
import ProductDetail from "./pages/customer/ProductDetail";
import Cart from "./pages/customer/Cart";
import Profile from "./pages/customer/Profile";
import Auth from "./pages/customer/Auth";
import Signup from "./pages/customer/Signup";
import VendorSignup from "./pages/vendor/VendorSignup";
import ResetPassword from "./pages/customer/ResetPassword";
import Categories from "./pages/customer/Categories";
import Orders from "./pages/customer/Orders";
import Wishlist from "./pages/customer/Wishlist";
import Checkout from "./pages/customer/Checkout";
import VendorStore from "./pages/vendor/VendorStore";
import Vendors from "./pages/customer/Vendors";
import Addresses from "./pages/customer/Addresses";
import ProfileEdit from "./pages/customer/ProfileEdit";
import PaymentMethods from "./pages/vendor/PaymentMethod";
import VendorDashboard from "./pages/vendor/VendorDashboard";
import VendorProducts from "./pages/vendor/VendorProducts";
import VendorOrders from "./pages/vendor/VendorOrders";
import VendorAnalytics from "./pages/vendor/VendorAnalytics";
import VendorSettings from "./pages/vendor/VendorSettings";
import VendorReviews from "./pages/vendor/VendorReviews";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminVendors from "./pages/admin/Vendors";
import AdminCustomers from "./pages/admin/Customers";
import AdminProducts from "./pages/admin/Products";
import AdminAddProduct from "./pages/admin/AddProduct";
import AdminEditProduct from "./pages/admin/EditProduct";
import AdminReports from "./pages/admin/Reports";
import AdminUserManager from "./pages/admin/UserManager";
import AdminSystemSettings from "./pages/admin/SystemSettings";
import DocumentVerification from "./pages/admin/DocumentVerification";
import CategoryManagement from "./pages/admin/CategoryManagement";
import FAQManagement from "./pages/admin/FAQManagement";
import PolicyManagement from "./pages/admin/PolicyManagement";
import { AuthProvider } from "@/hooks/useAuth";
import ForgotPassword from "./pages/customer/ForgetPassword";
import OrderDetail from "./pages/customer/OrderDetail";
import OrderTracking from "./pages/customer/OrderTracking";
import AddProduct from "./pages/vendor/AddProducts";
import EditProduct from "./pages/vendor/EditProduct";
import VendorOrderDetail from "./pages/vendor/VendorOrderDetail";

import ShippingPolicy from "./pages/vendor/ShippingPolicy";
import RefundPolicy from "./pages/vendor/RefundPolicy";
import ReturnRequest from "./pages/customer/ReturnRequest";
import Notifications from "./pages/customer/Notifications";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import { Contact } from "lucide-react";
import FAQ from "./pages/FAQ";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import { ProtectedRoute } from "./components/auth/ProtectedRoutes";
import VendorProfile from "./pages/customer/VendorProfile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/home" element={<Home />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/vendor-signup" element={<VendorSignup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route path="/products" element={<ProductListing />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<ProtectedRoute allowedRoles={['customer']}><Checkout /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute allowedRoles={['customer']}><Orders /></ProtectedRoute>} />
            <Route path="/orders/:id" element={<ProtectedRoute allowedRoles={['customer']}><OrderDetail /></ProtectedRoute>} />
            <Route path="/orders/:id/track" element={<ProtectedRoute allowedRoles={['customer']}><OrderTracking /></ProtectedRoute>} />
            <Route path="/wishlist" element={<ProtectedRoute allowedRoles={['customer']}><Wishlist /></ProtectedRoute>} />
            <Route path="/addresses" element={<ProtectedRoute allowedRoles={['customer']}><Addresses /></ProtectedRoute>} />
            <Route path="/profile/edit" element={<ProtectedRoute allowedRoles={['customer']}><ProfileEdit /></ProtectedRoute>} />
            <Route path="/profile/payment-methods" element={<ProtectedRoute allowedRoles={['customer']}><PaymentMethods /></ProtectedRoute>} />
            <Route path="/vendors" element={<Vendors />} />
            <Route path="/vendor/:vendorId" element={<VendorProfile />} />
            <Route path="/vendor/apply" element={<VendorSignup />} />
            <Route path="/vendor/dashboard" element={<ProtectedRoute allowedRoles={['vendor']}><VendorDashboard /></ProtectedRoute>} />
            <Route path="/vendor/products" element={<ProtectedRoute allowedRoles={['vendor']}><VendorProducts /></ProtectedRoute>} />
            <Route path="/vendor/products/new" element={<ProtectedRoute allowedRoles={['vendor']}><AddProduct /></ProtectedRoute>} />
            <Route path="/vendor/products/edit/:id" element={<ProtectedRoute allowedRoles={['vendor']}><EditProduct /></ProtectedRoute>} />
            <Route path="/vendor/orders" element={<ProtectedRoute allowedRoles={['vendor']}><VendorOrders /></ProtectedRoute>} />
            <Route path="/vendor/orders/:id" element={<ProtectedRoute allowedRoles={['vendor']}><VendorOrderDetail /></ProtectedRoute>} />
            <Route path="/vendor/reviews" element={<ProtectedRoute allowedRoles={['vendor']}><VendorReviews /></ProtectedRoute>} />
            <Route path="/vendor/analytics" element={<ProtectedRoute allowedRoles={['vendor']}><VendorAnalytics /></ProtectedRoute>} />
            <Route path="/vendor/settings" element={<ProtectedRoute allowedRoles={['vendor']}><VendorSettings /></ProtectedRoute>} />
            <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/vendors" element={<ProtectedRoute allowedRoles={['admin']}><AdminVendors /></ProtectedRoute>} />
            <Route path="/admin/documents" element={<ProtectedRoute allowedRoles={['admin']}><DocumentVerification /></ProtectedRoute>} />
            <Route path="/admin/customers" element={<ProtectedRoute allowedRoles={['admin']}><AdminCustomers /></ProtectedRoute>} />
            <Route path="/admin/products" element={<ProtectedRoute allowedRoles={['admin']}><AdminProducts /></ProtectedRoute>} />
            <Route path="/admin/products/new" element={<ProtectedRoute allowedRoles={['admin']}><AdminAddProduct /></ProtectedRoute>} />
            <Route path="/admin/products/:id/edit" element={<ProtectedRoute allowedRoles={['admin']}><AdminEditProduct /></ProtectedRoute>} />
            <Route path="/admin/categories" element={<ProtectedRoute allowedRoles={['admin']}><CategoryManagement /></ProtectedRoute>} />
            <Route path="/admin/faqs" element={<ProtectedRoute allowedRoles={['admin']}><FAQManagement /></ProtectedRoute>} />
            <Route path="/admin/policies" element={<ProtectedRoute allowedRoles={['admin']}><PolicyManagement /></ProtectedRoute>} />
            <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><AdminReports /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUserManager /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><AdminSystemSettings /></ProtectedRoute>} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/shipping-policy" element={<ShippingPolicy />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/orders/:orderId/return" element={<ProtectedRoute allowedRoles={['customer']}><ReturnRequest /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute allowedRoles={['customer']}><Notifications /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
