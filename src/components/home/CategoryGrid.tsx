import { Link } from 'react-router-dom';
import { Category } from '@/types';
import categoryFashion from '@/assets/category-fashion.jpg';
import categoryElectronics from '@/assets/category-electronics.jpg';
import categoryHome from '@/assets/category-home.jpg';

const categories: Category[] = [
  {
    id: '1',
    name: 'Fashion',
    slug: 'fashion',
    image: categoryFashion,
    productCount: 1234,
    isActive: true,
    order: 1,
  },
  {
    id: '2',
    name: 'Electronics',
    slug: 'electronics',
    image: categoryElectronics,
    productCount: 856,
    isActive: true,
    order: 2,
  },
  {
    id: '3',
    name: 'Home & Living',
    slug: 'home-living',
    image: categoryHome,
    productCount: 2104,
    isActive: true,
    order: 3,
  },
];

export const CategoryGrid = () => {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold">Shop by Category</h2>
        <Link to="/categories" className="text-primary hover:underline text-sm font-medium">
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${category.slug}`}
            className="group relative h-64 rounded-lg overflow-hidden product-card-hover"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover transition-smooth group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-bold text-foreground mb-1">{category.name}</h3>
              <p className="text-muted-foreground">{category.productCount.toLocaleString()} products</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
