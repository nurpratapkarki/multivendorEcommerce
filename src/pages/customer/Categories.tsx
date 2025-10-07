import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Link } from 'react-router-dom';
import categoryFashion from '@/assets/category-fashion.jpg';
import categoryElectronics from '@/assets/category-electronics.jpg';
import categoryHome from '@/assets/category-home.jpg';

const Categories = () => {
  const { isMobile } = useResponsive();

  const categories = [
    {
      id: '1',
      name: 'Fashion',
      slug: 'fashion',
      image: categoryFashion,
      productCount: 1234,
      subcategories: ['Clothing', 'Shoes', 'Accessories', 'Jewelry'],
    },
    {
      id: '2',
      name: 'Electronics',
      slug: 'electronics',
      image: categoryElectronics,
      productCount: 856,
      subcategories: ['Computers', 'Phones', 'Audio', 'Cameras'],
    },
    {
      id: '3',
      name: 'Home & Living',
      slug: 'home-living',
      image: categoryHome,
      productCount: 2104,
      subcategories: ['Furniture', 'Decor', 'Kitchen', 'Bedding'],
    },
    {
      id: '4',
      name: 'Beauty & Personal Care',
      slug: 'beauty',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=600&fit=crop',
      productCount: 678,
      subcategories: ['Skincare', 'Makeup', 'Haircare', 'Fragrances'],
    },
    {
      id: '5',
      name: 'Sports & Outdoors',
      slug: 'sports',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop',
      productCount: 923,
      subcategories: ['Fitness', 'Camping', 'Sports Equipment', 'Activewear'],
    },
    {
      id: '6',
      name: 'Books & Media',
      slug: 'books',
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=600&fit=crop',
      productCount: 1567,
      subcategories: ['Books', 'Music', 'Movies', 'Games'],
    },
  ];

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
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-foreground mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.productCount.toLocaleString()} products</p>
                  </div>
                </div>
              </Link>

              {/* Subcategories */}
              <div className="p-4">
                <div className="flex flex-wrap gap-2">
                  {category.subcategories.map((sub) => (
                    <Link
                      key={sub}
                      to={`/products?category=${category.slug}&sub=${sub.toLowerCase()}`}
                      className="px-3 py-1 bg-muted hover:bg-primary hover:text-primary-foreground rounded-full text-sm transition-smooth"
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default Categories;
