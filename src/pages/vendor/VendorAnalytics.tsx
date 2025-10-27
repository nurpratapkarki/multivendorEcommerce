import { useState, useEffect } from 'react';
import { VendorLayout } from '@/components/Layout/VendorLayout';
import { VendorSidebar } from '@/components/vendor/VendorSidebar';
import { TrendingUp, DollarSign, ShoppingBag, Users, Loader2 } from 'lucide-react';
import { getVendorStats } from '@/Api/ApiService';
import { toast } from 'sonner';

const VendorAnalytics = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await getVendorStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching vendor stats:', error);
        toast.error('Failed to load analytics data');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <VendorLayout title="Analytics" description="Track your store performance">
        <div className="flex items-center justify-center min-h-screen">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </VendorLayout>
    );
  }

  if (!stats) {
    return (
      <VendorLayout title="Analytics" description="Track your store performance">
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground">No analytics data available</p>
        </div>
      </VendorLayout>
    );
  }

  // Calculate average order value
  const avgOrderValue = stats.total_orders > 0
    ? stats.total_revenue / stats.total_orders
    : 0;

  return (
    <VendorLayout title="Analytics" description="Track your store performance">
      <div className="flex min-h-screen bg-background">

        <main className="flex-1 p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">Analytics</h1>
            <p className="text-muted-foreground">Track your store performance</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-primary p-6 rounded-lg text-white">
              <DollarSign className="w-8 h-8 mb-3 opacity-80" />
              <h3 className="text-3xl font-bold mb-1">${stats.total_revenue.toLocaleString()}</h3>
              <p className="text-white/80">Total Revenue</p>
            </div>

            <div className="bg-card border border-border p-6 rounded-lg">
              <ShoppingBag className="w-8 h-8 mb-3 text-primary" />
              <h3 className="text-3xl font-bold mb-1">{stats.total_orders}</h3>
              <p className="text-muted-foreground">Total Orders</p>
            </div>

            <div className="bg-card border border-border p-6 rounded-lg">
              <Users className="w-8 h-8 mb-3 text-primary" />
              <h3 className="text-3xl font-bold mb-1">{stats.total_products}</h3>
              <p className="text-muted-foreground">Total Products</p>
            </div>

            <div className="bg-card border border-border p-6 rounded-lg">
              <TrendingUp className="w-8 h-8 mb-3 text-primary" />
              <h3 className="text-3xl font-bold mb-1">${avgOrderValue.toFixed(2)}</h3>
              <p className="text-muted-foreground">Avg Order Value</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">Recent Orders</h2>
              {stats.recent_orders && stats.recent_orders.length > 0 ? (
                <div className="space-y-4">
                  {stats.recent_orders.map((order: any) => (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <div className="flex-1">
                        <p className="font-semibold">Order #{order.order_number}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${parseFloat(order.total).toFixed(2)}</p>
                        <p className="text-xs capitalize">{order.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">No recent orders</p>
              )}
            </div>

            {/* Low Stock Products */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">Low Stock Alert</h2>
              {stats.low_stock_items && stats.low_stock_items.length > 0 ? (
                <div className="space-y-4">
                  {stats.low_stock_items.map((product: any) => (
                    <div key={product.id} className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                      <div className="flex-1">
                        <p className="font-semibold">{product.name}</p>
                        <p className="text-sm text-muted-foreground">SKU: {product.sku || 'N/A'}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-destructive">{product.stock} left</p>
                        <p className="text-xs text-muted-foreground">In stock</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">All products well stocked</p>
              )}
            </div>
          </div>

          {/* Additional Stats */}
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-2">Conversion Rate</h3>
              <p className="text-3xl font-bold text-primary mb-1">3.2%</p>
              <p className="text-sm text-muted-foreground">+0.5% from last month</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-2">Return Rate</h3>
              <p className="text-3xl font-bold text-warning mb-1">1.8%</p>
              <p className="text-sm text-muted-foreground">-0.3% from last month</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-2">Customer Satisfaction</h3>
              <p className="text-3xl font-bold text-success mb-1">4.8/5</p>
              <p className="text-sm text-muted-foreground">Based on 234 reviews</p>
            </div>
          </div>
        </main>
      </div>
    </VendorLayout>
  );
};

export default VendorAnalytics;
