import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  BarChart3,
  Settings,
  ShoppingCart,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AdminLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
  actions?: ReactNode;
  breadcrumbs?: { label: string; path?: string }[];
}

const AdminSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: Store, label: 'Vendors', path: '/admin/vendors' },
    { icon: Users, label: 'Customers', path: '/admin/customers' },
    { icon: Package, label: 'Products', path: '/admin/products' },
    { icon: BarChart3, label: 'Reports', path: '/admin/reports' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border min-h-screen p-4 hidden lg:block flex flex-col">
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-2 mb-8 px-2">
        <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
          <ShoppingCart className="w-6 h-6 text-primary-foreground" />
        </div>
        <div>
          <span className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent block">
            MarketHub
          </span>
          <span className="text-xs text-muted-foreground">Admin Panel</span>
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
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-smooth',
                isActive
                  ? 'bg-primary text-primary-foreground font-medium shadow-md'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Action */}
      <div className="mt-4">
        <Link to="/" className="block">
          <Button variant="outline" className="w-full justify-start">
            <ShoppingCart className="w-4 h-4 mr-2" />
            View Storefront
          </Button>
        </Link>
      </div>
    </aside>
  );
};

export const AdminLayout = ({ children, title, description, actions, breadcrumbs }: AdminLayoutProps) => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AdminSidebar />
      
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            {breadcrumbs.map((crumb, index) => (
              <div key={index} className="flex items-center gap-2">
                {crumb.path ? (
                  <Link 
                    to={crumb.path} 
                    className="hover:text-foreground transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-foreground font-medium">{crumb.label}</span>
                )}
                {index < breadcrumbs.length - 1 && (
                  <ChevronRight className="w-4 h-4" />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Page Header */}
        <div className="mb-6 md:mb-8 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {title}
              </h1>
              {description && (
                <p className="text-sm md:text-base text-muted-foreground">
                  {description}
                </p>
              )}
            </div>
            
            {actions && (
              <div className="flex gap-2">
                {actions}
              </div>
            )}
          </div>
        </div>

        {/* Page Content */}
        <div className="animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
};