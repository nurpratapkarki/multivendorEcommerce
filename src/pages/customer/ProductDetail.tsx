import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { useBackendCart } from '@/hooks/useBackendCart';
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed';
import { useAuth } from '@/hooks/useAuth';
import { getProduct, getProducts, getProductReviews, getMediaUrl } from '@/Api/ApiService';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Heart, Share2, ShoppingCart, Store, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';
import { ProductCard } from '@/components/product/ProductCard';
import { Product, Review } from '@/types';

import { ReviewForm } from '@/components/customer/ReviewForm';
import { ProductVariants } from '@/components/product/ProductVarient';
import { ProductReviews } from '@/components/product/ProductReview';
import { ImageGallery } from '@/components/product/ImageGallery';

const ProductDetail = () => {
  const { id } = useParams();
  const { isMobile } = useResponsive();
  const { isAuthenticated } = useAuth();
  const { addItem } = useBackendCart();
  const addRecentlyViewed = useRecentlyViewed((state) => state.addProduct);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProductData = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError(null);

        // Fetch product details
        const productData = await getProduct(id);
        setProduct(productData);

        // Add to recently viewed
        addRecentlyViewed(productData);

        // Fetch related products
        const categoryId = productData.category_id || productData.categoryId;
        if (categoryId) {
          const relatedData = await getProducts({
            category: categoryId,
           
          });
          setRelatedProducts(relatedData.results.filter(p => p.id !== id).slice(0, 4));
        }

        // Fetch reviews
        const reviewsData = await getProductReviews(id);
        setReviews(reviewsData);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
  }, [id, addRecentlyViewed]);

  // Use variants from product data, or fallback to empty array
  const variants = product?.variants || [];

  const handleAddToCart = async () => {
    if (!product) return;

    if (!isAuthenticated) {
      toast.error('Please log in to add items to cart');
      return;
    }

    try {
      // Validate stock before adding
      const availableStock = product.stock || 0;
      if (quantity > availableStock) {
        toast.error('Insufficient stock', {
          description: `Only ${availableStock} items available`,
        });
        return;
      }

      // Add to backend cart
      await addItem(product, quantity, selectedVariants);

      toast.success('Added to cart!', {
        description: `${quantity} x ${product.name}`,
      });
    } catch (err: any) {
      console.error('Error adding to cart:', err);
      const errorMessage = err?.message || 'Failed to add to cart';
      toast.error('Failed to add to cart', {
        description: errorMessage,
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="aspect-square bg-muted animate-pulse rounded-lg" />
            <div className="space-y-4">
              <div className="h-8 bg-muted animate-pulse rounded w-3/4" />
              <div className="h-4 bg-muted animate-pulse rounded w-1/2" />
              <div className="h-12 bg-muted animate-pulse rounded w-1/3" />
            </div>
          </div>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">{error || 'Product Not Found'}</h1>
          <Link to="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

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
          <ImageGallery
            images={[
              getMediaUrl(product.image) || product.image,
              ...(product.product_images || []).map((img: any) =>
                getMediaUrl(typeof img === 'string' ? img : img.image) || img
              )
            ].filter(Boolean)}
            productName={product.name}
          />

          {/* Product Info */}
          <div className="space-y-6">
            {/* Vendor */}
            {(product.vendor_id || product.vendorId) && (
              <Link to={`/vendor/${product.vendor_id || product.vendorId}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-smooth">
                <Store className="w-4 h-4" />
                <span className="text-sm font-medium">{product.vendor_name || product.vendor?.name || 'Unknown Vendor'}</span>
              </Link>
            )}

            {/* Name */}
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-warning text-warning" />
                <span className="font-semibold">{Number(product.rating || 0).toFixed(1)}</span>
                <span className="text-muted-foreground">({product.review_count || product.reviewCount || 0} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-4xl font-bold">${Number(product.price).toFixed(2)}</span>
              {(product.original_price || product.originalPrice) && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    ${Number(product.original_price || product.originalPrice).toFixed(2)}
                  </span>
                  <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-sm font-semibold">
                    Save {Math.round(((Number(product.original_price || product.originalPrice) - Number(product.price)) / Number(product.original_price || product.originalPrice)) * 100)}%
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div>
              {(product.in_stock ?? product.inStock ?? (product.stock && product.stock > 0)) ? (
                <span className="text-success font-medium">In Stock ({product.stock || 0} available)</span>
              ) : (
                <span className="text-destructive font-medium">Out of Stock</span>
              )}
            </div>

            {/* Variants */}
            {variants && variants.length > 0 && (
              <ProductVariants
                variants={variants}
                onVariantChange={(variantId, value) => {
                  setSelectedVariants(prev => ({ ...prev, [variantId]: value }));
                }}
              />
            )}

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
                disabled={!(product.in_stock ?? product.inStock ?? (product.stock && product.stock > 0))}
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
                averageRating={Number(product.rating || 0)}
                totalReviews={Number(product.review_count || product.reviewCount || 0)}
                reviews={reviews}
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
