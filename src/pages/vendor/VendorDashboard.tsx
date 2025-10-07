import { VendorLayout } from '@/components/Layout/VendorLayout';
import { VendorSidebar } from '@/components/vendor/VendorSidebar';
import { VendorStats } from '@/components/vendor/VendorStats';
import { Button } from '@/components/ui/button';
import { Plus, TrendingUp, Package, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const VendorDashboard = () => {
  const recentOrders = [
    { id: 'ORD-001', customer: 'John Doe', product: 'Wireless Headphones', amount: '$199.99', status: 'Pending' },
    { id: 'ORD-002', customer: 'Jane Smith', product: 'Smart Watch', amount: '$149.99', status: 'Shipped' },
    { id: 'ORD-003', customer: 'Mike Johnson', product: 'Laptop Stand', amount: '$79.99', status: 'Delivered' },
  ];

  const lowStockProducts = [
    { name: 'Wireless Headphones', stock: 3, sku: 'WH-001' },
    { name: 'USB-C Cable', stock: 5, sku: 'USB-002' },
  ];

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
          <VendorStats />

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
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{order.id}</p>
                      <p className="text-xs text-muted-foreground">{order.customer}</p>
                      <p className="text-xs text-muted-foreground">{order.product}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{order.amount}</p>
                      <span className={`text-xs px-2 py-1 rounded ${order.status === 'Delivered' ? 'bg-success/10 text-success' :
                          order.status === 'Shipped' ? 'bg-info/10 text-info' :
                            'bg-warning/10 text-warning'
                        }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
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
                {lowStockProducts.map((product) => (
                  <div key={product.sku} className="flex items-center justify-between p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                    <div>
                      <p className="font-semibold text-sm">{product.name}</p>
                      <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-destructive font-bold">{product.stock} left</p>
                      <Button variant="outline" size="sm" className="mt-1">Restock</Button>
                    </div>
                  </div>
                ))}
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
