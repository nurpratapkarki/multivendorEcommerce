import { useState, useMemo } from 'react';
import { ProductCard } from '@/components/product/ProductCard';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { mockProducts } from '@/data/mockProducts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SlidersHorizontal, Grid2X2, List, Search } from 'lucide-react';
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

const ProductListing = () => {
  const { isMobile } = useResponsive();
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category');
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [filters, setFilters] = useState<any>({});

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...mockProducts];

    // Apply category filter from URL
    if (categoryFromUrl) {
      const categoryMap: Record<string, string> = {
        'electronics': 'Electronics',
        'fashion': 'Fashion',
        'home-living': 'Home & Living',
        'sports': 'Sports',
        'beauty': 'Beauty'
      };
      const categoryName = categoryMap[categoryFromUrl] || categoryFromUrl;
      filtered = filtered.filter(p => p.category === categoryName);
    }

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.vendor.name.toLowerCase().includes(query)
      );
    }

    // Apply advanced filters
    if (filters.priceRange) {
      filtered = filtered.filter(
        p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
      );
    }

    if (filters.categories?.length > 0) {
      filtered = filtered.filter(p => filters.categories.includes(p.category));
    }

    if (filters.brands?.length > 0) {
      filtered = filtered.filter(p => filters.brands.includes(p.vendor.name));
    }

    if (filters.minRating > 0) {
      filtered = filtered.filter(p => p.rating >= filters.minRating);
    }

    if (filters.inStockOnly) {
      filtered = filtered.filter(p => p.inStock);
    }

    if (filters.onSaleOnly) {
      filtered = filtered.filter(p => p.discount);
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // Keep original order for newest
        break;
      case 'popular':
      default:
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return filtered;
  }, [mockProducts, searchQuery, filters, sortBy, categoryFromUrl]);

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      
      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {categoryFromUrl ? `${categoryFromUrl.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} Products` : 'All Products'}
          </h1>
          <p className="text-muted-foreground">{filteredProducts.length} products found</p>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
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
        {filteredProducts.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
            : 'flex flex-col gap-4'
          }>
            {filteredProducts.map((product) => (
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
