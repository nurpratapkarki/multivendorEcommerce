import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Package, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockProducts } from '@/data/mockProducts';

// Extract top vendors
const topVendors = Array.from(
  new Map(
    mockProducts
      .sort((a, b) => b.vendor.rating - a.vendor.rating)
      .slice(0, 6)
      .map(p => [
        p.vendor.id,
        {
          ...p.vendor,
          logo: p.image,
        }
      ])
  ).values()
).slice(0, 3);

export const VendorShowcase = () => {
  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Top Vendors</h2>
          <p className="text-muted-foreground">Discover our trusted vendor partners</p>
        </div>
        <Link to="/vendors">
          <Button variant="outline" className="group">
            View All
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {topVendors.map((vendor) => (
          <Link key={vendor.id} to={`/vendor/${vendor.id}`}>
            <Card className="p-6 hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer h-full">
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={vendor.logo}
                  alt={vendor.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg">{vendor.name}</h3>
                    <Badge variant="default" className="text-xs">Verified</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-warning text-warning" />
                      <span>{vendor.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      <span>{vendor.totalProducts}</span>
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
