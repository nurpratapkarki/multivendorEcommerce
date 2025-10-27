import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import heroBanner from '@/assets/hero-banner.jpg';
import api from '@/services';

export const HeroSection = () => {
  return (
    <section className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden rounded-lg mb-8">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Shop the latest products"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
          Discover Amazing Products
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Shop from thousands of vendors worldwide. Quality products at unbeatable prices.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <Link to="/products">
            <Button variant="gradient" size="xl" className="group">
              Start Shopping
              <ArrowRight className="w-5 h-5 transition-smooth group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link to="/vendors">
            <Button variant="outline" size="xl" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
              Explore Vendors
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
