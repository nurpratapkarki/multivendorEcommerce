import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { useBackendCart } from '@/hooks/useBackendCart';
import { useWishlist } from '@/hooks/useWishlist';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard = ({ product, className }: ProductCardProps) => {
  const { isAuthenticated } = useAuth();
  const { addItem } = useBackendCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please log in to add items to cart');
      return;
    }

    try {
      await addItem(product, 1);
      toast.success('Added to cart!', {
        description: product.name,
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart', {
        description: 'Please try again',
      });
    }
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!', {
      description: product.name,
    });
  };

  const originalPrice = product.original_price || product.originalPrice;
  const discountPercentage = originalPrice
    ? Math.round(((Number(originalPrice) - Number(product.price)) / Number(originalPrice)) * 100)
    : 0;

  return (
    <Link to={`/product/${product.id}`}>
      <div className={cn('group relative bg-card rounded-lg border border-border overflow-hidden product-card-hover', className)}>
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.image || '/placeholder-product.jpg'}
            alt={product.name}
            className="object-cover w-full h-full transition-smooth group-hover:scale-105"
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-2">
            {(product.discount || discountPercentage > 0) && (
              <span className="bg-secondary text-secondary-foreground text-xs font-semibold px-2 py-1 rounded">
                -{discountPercentage}%
              </span>
            )}
            {(product.is_trending || product.isTrending) && (
              <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded">
                Trending
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            className={cn(
              "absolute top-2 right-2 p-2 rounded-full backdrop-blur-sm transition-smooth",
              inWishlist
                ? "bg-primary/90 hover:bg-primary opacity-100"
                : "bg-background/80 hover:bg-background opacity-0 group-hover:opacity-100"
            )}
            onClick={handleToggleWishlist}
          >
            <Heart className={cn("w-4 h-4", inWishlist && "fill-primary-foreground text-primary-foreground")} />
          </button>

          {/* Quick Add to Cart */}
          
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Vendor */}
          <p className="text-xs text-muted-foreground mb-1">
            {product.vendor_name || product.vendor?.name || 'Unknown Vendor'}
          </p>

          {/* Name */}
          <h3 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-primary transition-smooth">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-4 h-4 fill-warning text-warning" />
            <span className="text-sm font-medium">{Number(product.rating || 0).toFixed(1)}</span>
            <span className="text-xs text-muted-foreground">({product.review_count || product.reviewCount || 0})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold">${Number(product.price).toFixed(2)}</span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${Number(originalPrice).toFixed(2)}
              </span>
            )}
          </div>

          {/* Stock Status */}
          {!(product.in_stock ?? product.inStock ?? (product.stock && product.stock > 0)) && (
            <p className="text-xs text-destructive mt-2">Out of stock</p>
          )}
        </div>
      </div>
    </Link>
  );
};
