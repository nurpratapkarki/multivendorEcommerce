import { HeroSection } from '@/components/home/HeroSection';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { VendorShowcase } from '@/components/home/VendorShowcase';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import Footer from '@/components/common/Footer/Footer';
import { useResponsive } from '@/hooks/useResponsive';

const Home = () => {
  const { isMobile } = useResponsive();

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <HeroSection />
        <CategoryGrid />
        <VendorShowcase />
        <FeaturedProducts />
      </main>

      {isMobile && <BottomNav />}
      <Footer />
    </div>
  );
};

export default Home;
