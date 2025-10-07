import { ProductCard } from '@/components/product/ProductCard';
import { mockProducts } from '@/data/mockProducts';

export const FeaturedProducts = () => {
  const featuredProducts = mockProducts.filter(p => p.isFeatured || p.isTrending).slice(0, 4);

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold">Featured Products</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
