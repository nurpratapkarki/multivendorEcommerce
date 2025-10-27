import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Category } from '@/types';
import { getCategories, getMediaUrl } from '@/Api/ApiService';
import categoryFashion from '@/assets/category-fashion.jpg';
import categoryElectronics from '@/assets/category-electronics.jpg';
import categoryHome from '@/assets/category-home.jpg';

// Fallback images for categories
const fallbackImages: Record<string, string> = {
  fashion: categoryFashion,
  electronics: categoryElectronics,
  'home-living': categoryHome,
  home: categoryHome,
};

export const CategoryGrid = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const data = await getCategories();
        // Get top-level categories only (no parent)
        const topCategories = data
          .filter(cat => !cat.parentId)
          .sort((a, b) => a.order - b.order)
          .slice(0, 6);
        setCategories(topCategories);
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
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-64 bg-muted animate-pulse rounded-lg" />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Shop by Category</h2>
        </div>
        <p className="text-center text-destructive py-8">{error}</p>
      </section>
    );
  }

  if (categories.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold">Shop by Category</h2>
        <Link to="/categories" className="text-primary hover:underline text-sm font-medium">
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {categories.map((category) => {
          const imageUrl = getMediaUrl(category.image) || fallbackImages[category.slug] || categoryFashion;

          return (
            <Link
              key={category.id}
              to={`/products?category=${category.slug}`}
              className="group relative h-64 rounded-lg overflow-hidden product-card-hover"
            >
              <img
                src={imageUrl}
                alt={category.name}
                className="w-full h-full object-cover transition-smooth group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-foreground mb-1">{category.name}</h3>
                <p className="text-muted-foreground">
                  {category.productCount ? `${category.productCount.toLocaleString()} products` : 'Explore products'}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
