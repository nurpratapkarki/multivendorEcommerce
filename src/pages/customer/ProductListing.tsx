import { useState, useEffect } from 'react';
import { ProductCard } from '@/components/product/ProductCard';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { getProducts } from '@/Api/ApiService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SlidersHorizontal, Grid2X2, List, Search, Loader2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';


import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AdvancedFilters } from '@/components/product/AdvanceFilters';
import { Product } from '@/types';
import { useDebounce } from '@/hooks/useDebounce';

const ProductListing = () => {
  const { isMobile } = useResponsive();
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category');

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [filters, setFilters] = useState<any>({});
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Debounce search query to avoid excessive API calls
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        // Build query parameters
        const params: any = {};

        if (debouncedSearchQuery.trim()) {
          params.search = debouncedSearchQuery;
        }

        if (categoryFromUrl) {
          params.category = categoryFromUrl;
        }

        // Apply advanced filters
        if (filters.priceRange) {
          params.min_price = filters.priceRange[0];
          params.max_price = filters.priceRange[1];
        }

        if (filters.minRating > 0) {
          params.min_rating = filters.minRating;
        }

        if (filters.inStockOnly) {
          params.in_stock = true;
        }

        // Apply sorting
        switch (sortBy) {
          case 'price-low':
            params.ordering = 'price';
            break;
          case 'price-high':
            params.ordering = '-price';
            break;
          case 'rating':
            params.ordering = '-rating';
            break;
          case 'newest':
            params.ordering = '-created_at';
            break;
          case 'popular':
          default:
            
            break;
        }

        const data = await getProducts(params);
        // Fix: Safely handle the response - use empty array if results is undefined
        setProducts(Array.isArray(data?.results) ? data.results : []);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products');
        setProducts([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedSearchQuery, filters, sortBy, categoryFromUrl]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <div className="mb-6">
            <div className="h-10 w-64 bg-muted animate-pulse rounded mb-2" />
            <div className="h-6 w-32 bg-muted animate-pulse rounded" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-80 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <div className="text-center py-12">
            <p className="text-destructive text-lg mb-4">{error}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {categoryFromUrl ? `${categoryFromUrl.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} Products` : 'All Products'}
          </h1>
          <p className="text-muted-foreground">{products.length} products found</p>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10"
            />
            {searchQuery !== debouncedSearchQuery && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground animate-spin" />
            )}
          </div>
        </div>

        {/* Filters and Sort Bar */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <AdvancedFilters
            onApplyFilters={setFilters}
            trigger={
              <Button variant="outline" size={isMobile ? 'sm' : 'default'}>
                <SlidersHorizontal className="w-4 h-4" />
                {!isMobile && 'Filters'}
              </Button>
            }
          />

          <div className="flex items-center gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className={isMobile ? 'w-32' : 'w-48'}>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
              </SelectContent>
            </Select>

            {!isMobile && (
              <div className="flex gap-1 ml-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid2X2 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className={viewMode === 'grid'
            ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
            : 'flex flex-col gap-4'
          }>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No products found matching your criteria</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchQuery('');
                setFilters({});
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default ProductListing;