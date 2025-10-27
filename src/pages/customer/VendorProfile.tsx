import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ProductCard } from '@/components/product/ProductCard';
import { Star, Package, MapPin, ArrowLeft, Phone, Mail, Loader } from 'lucide-react';
import { getReq } from '@/Api/ApiService';
import type { Vendor, Product } from '@/types';

const VendorProfile = () => {
  const { vendorId } = useParams();
  const navigate = useNavigate();
  const { isMobile } = useResponsive();
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVendorData = async () => {
      try {
        setLoading(true);
        // Fetch vendor details
        const vendorData = await getReq(`vendors/${vendorId}/`);
        setVendor(vendorData);

        // Fetch vendor products
        const productsData = await getReq(`products?vendor=${vendorId}`);
        setProducts(productsData || []);
      } catch (err: any) {
        setError(err.message || 'Failed to load vendor');
      } finally {
        setLoading(false);
      }
    };

    if (vendorId) {
      fetchVendorData();
    }
  }, [vendorId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className="container mx-auto px-4 py-6 flex items-center justify-center">
          <Loader className="w-8 h-8 animate-spin" />
        </main>
      </div>
    );
  }

  if (error || !vendor) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className="container mx-auto px-4 py-6">
          <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <p className="text-center text-muted-foreground">{error || 'Vendor not found'}</p>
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
            {vendor.store_logo && (
              <img
                src={vendor.store_logo}
                alt={vendor.business_name}
                className="w-32 h-32 rounded-lg object-cover"
              />
            )}

            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-3xl font-bold">{vendor.business_name}</h1>
                    {vendor.approval_status === 'approved' && (
                      <Badge variant="default">Verified</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-warning text-warning" />
                      <span className="font-semibold">{vendor.rating || 4.5}</span>
                      <span className="text-sm">Rating</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Package className="w-5 h-5" />
                      <span className="font-semibold">{products.length}</span>
                      <span className="text-sm">Products</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-4">
                {vendor.description || `Premium quality products from ${vendor.business_name}. We are committed to providing the best products and services to our customers.`}
              </p>

              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>Global</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>{vendor.business_phone || '+1 234 567 890'}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>{vendor.business_email}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Products Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4">Products from {vendor.business_name}</h2>
          <p className="text-muted-foreground mb-6">
            {products.length} products available
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">No products available from this vendor</p>
        )}
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default VendorProfile;
