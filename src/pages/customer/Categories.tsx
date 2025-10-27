import { useState, useEffect } from 'react';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Link } from 'react-router-dom';
import { getCategories } from '@/Api/ApiService';
import { Category } from '@/types';
import categoryFashion from '@/assets/category-fashion.jpg';
import categoryElectronics from '@/assets/category-electronics.jpg';
import categoryHome from '@/assets/category-home.jpg';

const Categories = () => {
  const { isMobile } = useResponsive();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setError('Failed to load categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <h1 className="text-3xl font-bold mb-6">Browse Categories</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-muted animate-pulse rounded-lg" />
            ))}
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
        <h1 className="text-3xl font-bold mb-2">Browse Categories</h1>
        <p className="text-muted-foreground mb-8">Explore products by category</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div key={category.id} className="group bg-card border border-border rounded-lg overflow-hidden product-card-hover">
              {/* Category Image */}
              <Link to={`/products?category=${category.slug}`} className="block">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image || categoryFashion}
                    alt={category.name}
                    className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-foreground mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.description || 'Browse products'}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default Categories;
