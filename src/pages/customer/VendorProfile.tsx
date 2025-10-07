import { useParams, useNavigate } from 'react-router-dom';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ProductCard } from '@/components/product/ProductCard';
import { Star, Package, MapPin, ArrowLeft, Phone, Mail, Globe } from 'lucide-react';
import { mockProducts } from '@/data/mockProducts';

const VendorProfile = () => {
  const { vendorId } = useParams();
  const navigate = useNavigate();
  const { isMobile } = useResponsive();

  // Find vendor products
  const vendorProducts = mockProducts.filter(p => p.vendor.id === vendorId);
  const vendor = vendorProducts[0]?.vendor;

  if (!vendor) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className="container mx-auto px-4 py-6">
          <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <p className="text-center text-muted-foreground">Vendor not found</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      
      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        {/* Back Button */}
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        {/* Vendor Header */}
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={vendorProducts[0].image}
              alt={vendor.name}
              className="w-32 h-32 rounded-lg object-cover"
            />
            
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-3xl font-bold">{vendor.name}</h1>
                    <Badge variant="default">Verified</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-warning text-warning" />
                      <span className="font-semibold">{vendor.rating}</span>
                      <span className="text-sm">Rating</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Package className="w-5 h-5" />
                      <span className="font-semibold">{vendor.totalProducts}</span>
                      <span className="text-sm">Products</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-4">
                Premium quality products from {vendor.name}. We are committed to providing the best products and services to our customers.
              </p>

              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>Global</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>+1 234 567 890</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>contact@{vendor.name.toLowerCase()}.com</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Globe className="w-4 h-4" />
                  <span>www.{vendor.name.toLowerCase()}.com</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Products Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4">Products from {vendor.name}</h2>
          <p className="text-muted-foreground mb-6">
            {vendorProducts.length} products available
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {vendorProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default VendorProfile;
