import { Search, ShoppingCart, User, Menu, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useBackendCart } from '@/hooks/useBackendCart';
import { useAuth } from '@/hooks/useAuth';
import { useState, useEffect } from 'react';
import { getUnreadNotificationCount } from '@/Api/ApiService';

export const TopNav = () => {
  const { getItemCount } = useBackendCart();
  const itemCount = getItemCount();
  const { user } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch unread notification count
  useEffect(() => {
    const fetchUnreadCount = async () => {
      if (user) {
        try {
          const data = await getUnreadNotificationCount();
          setUnreadCount(data.unread_count || 0);
        } catch (error) {
          console.error('Failed to fetch unread notification count:', error);
          setUnreadCount(0);
        }
      }
    };

    fetchUnreadCount();

    // Poll for updates every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);

    return () => clearInterval(interval);
  }, [user]);
  return <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div className="container flex h-16 items-center justify-between">
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-2">
        <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
          <ShoppingCart className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">MarketHub</span>
      </Link>

      {/* Search Bar - Desktop */}
      <div className="hidden md:flex flex-1 max-w-xl mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search products, vendors..." className="pl-10 w-full" />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">

        <Link to="/notifications">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-destructive text-white text-xs">
                {unreadCount > 99 ? '99+' : unreadCount}
              </Badge>
            )}
          </Button>
        </Link>
        <Link to="/cart">
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
              {itemCount > 99 ? '99+' : itemCount}
            </span>}
          </Button>
        </Link>
        {user ? <Link to="/profile">
          <Button variant="ghost" size="icon">
            <User className="w-5 h-5 text-primary" />
          </Button>
        </Link> : <Link to="/login">
          <Button variant="ghost" size="icon">
            <User className="w-5 h-5" />
          </Button>
        </Link>}
      </div>
    </div>

    {/* Mobile Search */}
    <div className="container pb-3 md:hidden">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search products..." className="pl-10 w-full" />
      </div>
    </div>
  </header>;
};