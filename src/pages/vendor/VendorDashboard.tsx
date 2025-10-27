import { useState, useEffect } from 'react';
import { VendorLayout } from '@/components/Layout/VendorLayout';
import { VendorSidebar } from '@/components/vendor/VendorSidebar';
import { VendorStats } from '@/components/vendor/VendorStats';
import { Button } from '@/components/ui/button';
import { Plus, TrendingUp, Package, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getVendorStats } from '@/Api/ApiService';
import type { Order, Product } from '@/types';
import { toast } from 'sonner';

const VendorDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await getVendorStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching vendor stats:', error);
        toast.error('Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <VendorLayout title="Dashboard" description="Welcome back! Here's your store overview.">
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </VendorLayout>
    );
  }

  return (
    <VendorLayout title="Dashboard" description="Welcome back! Here's your store overview.">
      <div className="flex min-h-screen bg-background">
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Here's your store overview.</p>
            </div>
            <Link to="/vendor/products/new">
              <Button variant="gradient" size="lg">
                <Plus className="w-5 h-5" />
                Add Product
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <VendorStats stats={stats} />

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Recent Orders</h2>
                <Link to="/vendor/orders">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>

              <div className="space-y-3">
                {stats?.recent_orders && stats.recent_orders.length > 0 ? (
                  stats.recent_orders.map((order: Order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{order.order_number}</p>
                        <p className="text-xs text-muted-foreground">{order.customer_name || 'Customer'}</p>
                        <p className="text-xs text-muted-foreground">{order.items?.length || 0} items</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${Number(order.total).toFixed(2)}</p>
                        <span className={`text-xs px-2 py-1 rounded ${order.status === 'delivered' ? 'bg-success/10 text-success' :
                            order.status === 'shipped' ? 'bg-info/10 text-info' :
                              'bg-warning/10 text-warning'
                          }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No recent orders</p>
                )}
              </div>
            </div>

            {/* Low Stock Alerts */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-warning" />
                  Low Stock Alerts
                </h2>
                <Link to="/vendor/products">
                  <Button variant="ghost" size="sm">Manage</Button>
                </Link>
              </div>

              <div className="space-y-3">
                {stats?.low_stock_items && stats.low_stock_items.length > 0 ? (
                  stats.low_stock_items.map((product: Product) => (
                    <div key={product.id} className="flex items-center justify-between p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                      <div>
                        <p className="font-semibold text-sm">{product.name}</p>
                        <p className="text-xs text-muted-foreground">ID: {product.id.substring(0, 8)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-destructive font-bold">{product.stock} left</p>
                        <Link to={`/vendor/products/${product.id}/edit`}>
                          <Button variant="outline" size="sm" className="mt-1">Restock</Button>
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No low stock products</p>
                )}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-primary p-6 rounded-lg text-white">
              <TrendingUp className="w-8 h-8 mb-3" />
              <h3 className="text-2xl font-bold mb-1">+23%</h3>
              <p className="text-white/80">Sales Growth</p>
            </div>
            <div className="bg-gradient-secondary p-6 rounded-lg text-white">
              <Package className="w-8 h-8 mb-3" />
              <h3 className="text-2xl font-bold mb-1">12</h3>
              <p className="text-white/80">Pending Orders</p>
            </div>
            <div className="bg-card border border-border p-6 rounded-lg">
              <div className="text-primary mb-3">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-1">4.8/5</h3>
              <p className="text-muted-foreground">Store Rating</p>
            </div>
          </div>
        </main>
      </div>
    </VendorLayout>
  );
};

export default VendorDashboard;
