import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Package, ArrowRight, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getReq, getMediaUrl, getVendor } from '@/Api/ApiService';

interface VendorData {
  id: string;
  business_name: string;
  business_type: string;
  store_logo: string | null;
  rating: string;
  review_count: number;
  is_approved: boolean;
  approval_status: string;
}

export const VendorShowcase = () => {
  const [vendors, setVendors] = useState<VendorData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        setLoading(true);
        const data = await getReq('vendors/');
        if (!Array.isArray(data)) {
          throw new Error('Invalid response format');
        }

        const approvedVendors = data
          .filter(
            (vendor: VendorData) =>
              vendor.is_approved && vendor.approval_status === 'approved'
          )
          .sort(
            (a: VendorData, b: VendorData) =>
              parseFloat(b.rating) - parseFloat(a.rating)
          )
          .slice(0, 3);

        setVendors(approvedVendors);
      } catch (err) {
        console.error('Error fetching vendors:', err);
        setError('Failed to load vendors');
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, []);

  if (loading)
    return (
      <section className="py-12 text-center">
        <p className="text-muted-foreground">Loading vendors...</p>
      </section>
    );

  if (error)
    return (
      <section className="py-12 text-center">
        <p className="text-destructive">{error}</p>
      </section>
    );

  if (vendors.length === 0)
    return (
      <section className="py-12 text-center">
        <p className="text-muted-foreground">No vendors available at the moment.</p>
      </section>
    );

  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Top Vendors</h2>
          <p className="text-muted-foreground">
            Discover our trusted vendor partners
          </p>
        </div>
        <Link to="/vendors">
          <Button variant="outline" className="group">
            View All
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vendors.map((vendor) => (
          <Link key={vendor.id} to={`/vendor/${vendor.id}`}>
            <Card className="p-6 hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer h-full">
              <div className="flex items-start gap-4 mb-4">
                {vendor.store_logo ? (
                  <img
                    src={getMediaUrl(vendor.store_logo) || ''}
                    alt={vendor.business_name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                    <Store className="w-8 h-8 text-muted-foreground" />
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg line-clamp-1">
                      {vendor.business_name}
                    </h3>
                    <Badge variant="default" className="text-xs">
                      Verified
                    </Badge>
                  </div>

                  <p className="text-xs text-muted-foreground mb-2">
                    {vendor.business_type}
                  </p>

                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-warning text-warning" />
                      <span>{parseFloat(vendor.rating).toFixed(1)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      <span>{vendor.review_count} reviews</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button variant="ghost" size="sm" className="w-full group">
                Visit Store
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
};
