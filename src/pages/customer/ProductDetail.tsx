import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { useCart } from '@/hooks/useCart';
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed';
import { mockProducts } from '@/data/mockProducts';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Heart, Share2, ShoppingCart, Store, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';
import { ProductCard } from '@/components/product/ProductCard';

import { ReviewForm } from '@/components/customer/ReviewForm';
import { ProductVariants } from '@/components/product/ProductVarient';
import { ProductReviews } from '@/components/product/ProductReview';

const ProductDetail = () => {
  const { id } = useParams();
  const { isMobile } = useResponsive();
  const addItem = useCart((state) => state.addItem);
  const addRecentlyViewed = useRecentlyViewed((state) => state.addProduct);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  const product = mockProducts.find(p => p.id === id);
  const relatedProducts = mockProducts.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);

  const variants = [
    {
      id: 'size',
      name: 'Size',
      options: [
        { value: 'S', label: 'Small', available: true },
        { value: 'M', label: 'Medium', available: true },
        { value: 'L', label: 'Large', available: true },
        { value: 'XL', label: 'Extra Large', available: false },
      ]
    },
    {
      id: 'color',
      name: 'Color',
      options: [
        { value: '#000000', label: 'Black', available: true },
        { value: '#FFFFFF', label: 'White', available: true },
        { value: '#FF0000', label: 'Red', available: true },
      ]
    }
  ];

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
    }
  }, [product, addRecentlyViewed]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
          <Link to="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success('Added to cart!', {
      description: `${quantity} x ${product.name}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      
      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        {/* Back Button */}
        <Link to="/products">
          <Button variant="ghost" size="sm" className="mb-4">
            <ChevronLeft className="w-4 h-4" />
            Back to Products
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-muted">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Vendor */}
            <Link to={`/vendor/${product.vendor.id}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-smooth">
              <Store className="w-4 h-4" />
              <span className="text-sm font-medium">{product.vendor.name}</span>
            </Link>

            {/* Name */}
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-warning text-warning" />
                <span className="font-semibold">{product.rating.toFixed(1)}</span>
                <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-4xl font-bold">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-sm font-semibold">
                    Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div>
              {product.inStock ? (
                <span className="text-success font-medium">In Stock</span>
              ) : (
                <span className="text-destructive font-medium">Out of Stock</span>
              )}
            </div>

            {/* Variants */}
            <ProductVariants 
              variants={variants}
              onVariantChange={(variantId, value) => {
                setSelectedVariants(prev => ({ ...prev, [variantId]: value }));
              }}
            />

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="font-medium">Quantity:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </Button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                variant="gradient"
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </Button>
              <Button variant="outline" size="icon" className="h-11 w-11">
                <Heart className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="h-11 w-11">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mb-12">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({product.reviewCount})</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="pt-6">
            <div className="prose max-w-none">
              <h3 className="text-xl font-bold mb-4">Product Description</h3>
              <p className="text-muted-foreground">{product.description}</p>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="pt-6">
            <div className="space-y-8">
              <ReviewForm productId={product.id} productName={product.name} />
              <ProductReviews 
                productId={product.id}
                averageRating={product.rating}
                totalReviews={product.reviewCount}
              />
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default ProductDetail;
