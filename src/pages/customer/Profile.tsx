import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { TopNav } from '@/components/common/TopNav';
import { Button } from '@/components/ui/button';
import { User, Package, Heart, MapPin, Settings, LogOut, Store } from 'lucide-react';
import Footer from '@/components/common/Footer/Footer';
import { getCurrentUser } from '@/Api/ApiService';
import { BaseUser } from '@/types';

const Profile = () => {
  const { user: authUser, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState<BaseUser | null>(authUser);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getCurrentUser();
        setUser(data);
      } catch (err) {
        console.error('Error fetching user:', err);
        setUser(authUser);
      }
    };

    // Only fetch if auth is loaded and user exists
    if (!authLoading && authUser) {
      fetchUser();
    }
  }, [authUser, authLoading]);

  if (!user) {
    return null;
  }

  if (user.role === 'vendor') {
    const vendorMenuItems = [
      { icon: Store, label: 'Vendor Dashboard', path: '/vendor/dashboard' },
      { icon: Package, label: 'My Products', path: '/vendor/products' },
      { icon: Package, label: 'Add New Product', path: '/vendor/products/new' },
      { icon: Package, label: 'Orders', path: '/vendor/orders' },
      { icon: Settings, label: 'Store Settings', path: '/vendor/settings' },
    ];

    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopNav />
        <header className="container py-6">
          <h1 className="text-3xl font-bold mb-2 text-primary">Vendor Account</h1>
          <p className="text-muted-foreground">Welcome back, {user.email}</p>
        </header>
        <main className="container flex-1 pb-12">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
            {vendorMenuItems.map((item) => (
              <div
                key={item.path}
                onClick={() => navigate(item.path)}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-semibold text-lg">{item.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Account Information</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Store className="w-5 h-5" />
                <span>Role: Vendor</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <User className="w-5 h-5" />
                <span>{user.email}</span>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={async () => {
                await logout();
                navigate('/login');
              }}
              className="mt-6"
            >
              <LogOut className="w-5 h-5 mr-2" /> Log Out
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (user.role === 'admin') {
    const adminMenuItems = [
      { icon: User, label: 'Admin Dashboard', path: '/admin/dashboard' },
      { icon: Store, label: 'Manage Vendors', path: '/admin/vendors' },
      { icon: User, label: 'Manage Customers', path: '/admin/customers' },
      { icon: Package, label: 'Manage Products', path: '/admin/products' },
      { icon: Package, label: 'Add New Product', path: '/admin/products/new' },
      { icon: Settings, label: 'System Settings', path: '/admin/settings' },
    ];

    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopNav />
        <header className="container py-6">
          <h1 className="text-3xl font-bold mb-2 text-primary">Admin Account</h1>
          <p className="text-muted-foreground">Welcome back, {user.email}</p>
        </header>
        <main className="container flex-1 pb-12">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
            {adminMenuItems.map((item) => (
              <div
                key={item.path}
                onClick={() => navigate(item.path)}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-semibold text-lg">{item.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Account Information</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <User className="w-5 h-5" />
                <span>Role: Administrator</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <User className="w-5 h-5" />
                <span>{user.email}</span>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={async () => {
                await logout();
                navigate('/login');
              }}
              className="mt-6"
            >
              <LogOut className="w-5 h-5 mr-2" /> Log Out
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Customer profile
  const menuItems = [
    { icon: User, label: 'Edit Profile', path: '/profile/edit' },
    { icon: Package, label: 'My Orders', path: '/orders' },
    { icon: Heart, label: 'Wishlist', path: '/wishlist' },
    { icon: MapPin, label: 'Addresses', path: '/addresses' },
    { icon: Settings, label: 'Payment Methods', path: '/profile/payment-methods' },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      <header className="container py-6">
        <h1 className="text-3xl font-bold mb-2 text-primary">My Account</h1>
        <p className="text-muted-foreground">Welcome back, {user.email}</p>
      </header>
      <main className="container flex-1 pb-12">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
          {menuItems.map((item) => (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="font-semibold text-lg">{item.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Account Information</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="w-5 h-5" />
              <span>Role: Customer</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="w-5 h-5" />
              <span>{user.email}</span>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={async () => {
              await logout();
              navigate('/login');
            }}
            className="mt-6"
          >
            <LogOut className="w-5 h-5 mr-2" /> Log Out
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
