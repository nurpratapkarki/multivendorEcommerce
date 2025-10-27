import { useState, useEffect } from 'react';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, Star, Package, MapPin, ArrowRight, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getVendors, getMediaUrl } from '@/Api/ApiService';
import { Vendor } from '@/types';

const Vendors = () => {
  const { isMobile } = useResponsive();
  const [searchQuery, setSearchQuery] = useState('');
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        setLoading(true);
        const data = await getVendors();

        // Filter only approved vendors
        const approvedVendors = data.filter(
          (vendor: Vendor) =>
            vendor.isApproved && vendor.approvalStatus === 'approved'
        );

        setVendors(approvedVendors);
      } catch (err) {
        setError('Failed to load vendors');
        console.error('Error fetching vendors:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, []);

  const filteredVendors = vendors.filter(vendor =>
    vendor.businessName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vendor.businessType?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Explore Vendors</h1>
          <p className="text-muted-foreground">
            Discover trusted vendors and their products
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search vendors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading vendors...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <p className="text-destructive">{error}</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => window.location.reload()}
            >
              Try Again
            </Button>
          </div>
        )}

        {/* Vendors Grid */}
        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVendors.map((vendor) => (
                <Link key={vendor.id} to={`/vendor/${vendor.id}`}>
                  <Card className="p-6 hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer">
                    <div className="flex items-start gap-4 mb-4">
                      {vendor.storeLogo ? (
                        <img
                          src={getMediaUrl(vendor.storeLogo) || ''}
                          alt={vendor.businessName || 'Vendor'}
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
                            {vendor.businessName}
                          </h3>
                          <Badge variant="default" className="text-xs">Verified</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">
                          {vendor.businessType}
                        </p>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-warning text-warning" />
                            <span>{vendor.rating ? Number(vendor.rating).toFixed(1) : '0.0'}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Package className="w-4 h-4" />
                            <span>{vendor.reviewCount || 0} reviews</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4">
                      Premium quality {vendor.businessType?.toLowerCase()} products from {vendor.businessName}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>Global</span>
                      </div>
                      <Button variant="ghost" size="sm" className="group">
                        View Store
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            {filteredVendors.length === 0 && !loading && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {searchQuery
                    ? `No vendors found matching "${searchQuery}"`
                    : 'No vendors available at the moment'
                  }
                </p>
              </div>
            )}
          </>
        )}
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default Vendors;