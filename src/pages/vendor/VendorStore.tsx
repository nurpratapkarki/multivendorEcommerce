import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { ProductCard } from '@/components/product/ProductCard';
import { Store, Star, MapPin, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VendorLayout } from '@/components/Layout/VendorLayout';
import { getVendor, getProducts } from '@/Api/ApiService';
import { toast } from 'sonner';
import type { Vendor, Product } from '@/types';

const VendorStore = () => {
  const { id } = useParams();
  const { isMobile } = useResponsive();
  const [loading, setLoading] = useState(true);
  const [vendor, setVendor] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (id) {
      fetchVendorData();
    }
  }, [id]);

  const fetchVendorData = async () => {
    try {
      setLoading(true);
      const [vendorData, productsData] = await Promise.all([
        getVendor(id!),
        getProducts({ vendor: id })
      ]);
      setVendor(vendorData);
      setProducts(productsData);
    } catch (error) {
      console.error('Error fetching vendor data:', error);
      toast.error('Failed to load vendor store');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <VendorLayout title="Store" description="Loading store...">
        <div className="min-h-screen bg-background">
          <TopNav />
          <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
            <div className="flex items-center justify-center min-h-[400px]">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          </main>
          {isMobile && <BottomNav />}
        </div>
      </VendorLayout>
    );
  }

  if (!vendor) {
    return (
      <VendorLayout title="Store" description="Vendor not found">
        <div className="min-h-screen bg-background">
          <TopNav />
          <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
            <div className="flex items-center justify-center min-h-[400px]">
              <p className="text-muted-foreground">Vendor not found</p>
            </div>
          </main>
          {isMobile && <BottomNav />}
        </div>
      </VendorLayout>
    );
  }

  return (
    <VendorLayout title="Store" description={vendor.description}>
      <div className="min-h-screen bg-background">
        <TopNav />

        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          {/* Vendor Header */}
          <div className="bg-card border border-border rounded-lg p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-6">
              {vendor.store_logo ? (
                <img
                  src={vendor.store_logo}
                  alt={vendor.business_name}
                  className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-24 h-24 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <Store className="w-12 h-12 text-white" />
                </div>
              )}

              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{vendor.business_name}</h1>
                <p className="text-muted-foreground mb-4">{vendor.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Rating</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-warning text-warning" />
                      <span className="font-bold">{vendor.rating || 0}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Products</p>
                    <p className="font-bold">{vendor.total_products || 0}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Sales</p>
                    <p className="font-bold">{vendor.total_sales || 0}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="font-bold capitalize">{vendor.approval_status || 'N/A'}</p>
                  </div>
                </div>

                {vendor.business_address && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{vendor.business_address.city}, {vendor.business_address.state}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Button variant="gradient">Contact Vendor</Button>
                <Button variant="outline">Follow</Button>
              </div>
            </div>
          </div>

          {/* Vendor Products */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Products from {vendor.business_name}</h2>
            {products.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-12">No products available</p>
            )}
          </div>
        </main>

        {isMobile && <BottomNav />}
      </div>
    </VendorLayout>
  );
};

export default VendorStore;
