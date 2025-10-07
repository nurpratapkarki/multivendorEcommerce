import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  BarChart3,
  Settings,
  Store,
  LogOut,
  ShoppingCart,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export const VendorSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/vendor/dashboard' },
    { icon: Package, label: 'Products', path: '/vendor/products' },
    { icon: ShoppingBag, label: 'Orders', path: '/vendor/orders' },
    { icon: BarChart3, label: 'Analytics', path: '/vendor/analytics' },
    { icon: Store, label: 'Store Settings', path: '/vendor/settings' },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border min-h-screen p-4 hidden md:block flex flex-col">
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-2 mb-8 px-2">
        <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
          <ShoppingCart className="w-6 h-6 text-white" />
        </div>
        <div>
          <span className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent block">
            MarketHub
          </span>
          <span className="text-xs text-muted-foreground">Vendor Portal</span>
        </div>
      </Link>

      {/* Navigation */}
      <nav className="space-y-1 flex-1">
        {menuItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg transition-smooth',
                isActive
                  ? 'bg-primary text-primary-foreground font-medium'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="space-y-2 mt-4">
        <Link to="/" className="block">
          <Button variant="outline" className="w-full justify-start">
            <ShoppingCart className="w-4 h-4 mr-2" />
            View Storefront
          </Button>
        </Link>
        <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </aside>
  );
};