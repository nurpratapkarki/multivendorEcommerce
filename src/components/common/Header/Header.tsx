import { Link } from 'react-router-dom';
import { ShoppingCart, User, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';

const Header = () => {
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/home" className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            MarketHub
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/home" className="text-sm font-medium hover:text-primary transition-smooth">
            Home
          </Link>
          <Link to="/products" className="text-sm font-medium hover:text-primary transition-smooth">
            Products
          </Link>
          <Link to="/categories" className="text-sm font-medium hover:text-primary transition-smooth">
            Categories
          </Link>
          <Link to="/vendor/dashboard" className="text-sm font-medium hover:text-primary transition-smooth">
            Vendor Portal
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/wishlist">
            <Button variant="ghost" size="icon">
              <Heart className="w-5 h-5" />
            </Button>
          </Link>
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>
          <Link to="/profile">
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
