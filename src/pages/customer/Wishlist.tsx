import { useState, useEffect } from 'react';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { ProductCard } from '@/components/product/ProductCard';
import { Heart, Share2, ShoppingCart, Trash2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useBackendCart } from '@/hooks/useBackendCart';
import { useAuth } from '@/hooks/useAuth';
import { useWishlist } from '@/hooks/useWishlist';
import { getWishlist, removeFromWishlist as apiRemoveFromWishlist } from '@/Api/ApiService';
import { Product } from '@/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const Wishlist = () => {
  const { isMobile } = useResponsive();
  const { isAuthenticated } = useAuth();
  const { addItem } = useBackendCart();
  const { items: localWishlistProducts, removeItem, clearWishlist } = useWishlist();
  const [sortBy, setSortBy] = useState('date-added');
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        setLoading(true);
        const data = await getWishlist();
        setWishlistProducts(data);
      } catch (err) {
        console.error('Error fetching wishlist:', err);
        setError('Failed to load wishlist');
        // Fallback to local wishlist
        setWishlistProducts(localWishlistProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [localWishlistProducts]);

  const handleRemoveFromWishlist = async (productId: string) => {
    try {
      await apiRemoveFromWishlist(productId);
      removeItem(productId);
      setWishlistProducts(prev => prev.filter(p => p.id !== productId));
      toast.success('Removed from wishlist');
    } catch (err) {
      console.error('Error removing from wishlist:', err);
      toast.error('Failed to remove from wishlist');
    }
  };

  const handleMoveToCart = async (product: Product) => {
    if (!isAuthenticated) {
      toast.error('Please log in to add items to cart');
      return;
    }

    try {
      await addItem(product, 1);
      handleRemoveFromWishlist(product.id);
      toast.success('Moved to cart!');
    } catch (error) {
      console.error('Error moving to cart:', error);
      toast.error('Failed to move to cart');
    }
  };

  const handleShareWishlist = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    toast.success('Wishlist link copied to clipboard!');
  };

  const handleClearWishlist = () => {
    clearWishlist();
    setWishlistProducts([]);
    toast.success('Wishlist cleared');
  };

  const sortedProducts = [...wishlistProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />

      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-primary fill-primary" />
            <div>
              <h1 className="text-3xl font-bold">My Wishlist</h1>
              <p className="text-muted-foreground">{wishlistProducts.length} items</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={handleShareWishlist}>
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            {wishlistProducts.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear All
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Clear wishlist?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will remove all items from your wishlist. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleClearWishlist}>
                      Clear Wishlist
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </div>

        {wishlistProducts.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex items-center gap-2 text-sm">
              <AlertCircle className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                Items in your wishlist are not reserved and may sell out
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date-added">Date Added</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <div key={product.id} className="relative group">
                <ProductCard product={product} />
                <div className="absolute top-2 right-2 flex flex-col gap-2">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleRemoveFromWishlist(product.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="mt-2">
                  <Button
                    className="w-full"
                    variant="gradient"
                    onClick={() => handleMoveToCart(product)}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Move to Cart
                  </Button>
                </div>
                {!product.inStock && (
                  <div className="mt-2 flex items-center gap-1 text-sm text-warning">
                    <AlertCircle className="w-4 h-4" />
                    <span>Out of stock</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Heart className="w-20 h-20 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-6">Save items you love for later and never lose track of them</p>
            <Button variant="gradient" onClick={() => window.location.href = '/products'}>
              Start Shopping
            </Button>
          </div>
        )}
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default Wishlist;
