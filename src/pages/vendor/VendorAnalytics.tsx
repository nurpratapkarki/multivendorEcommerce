import { VendorLayout } from '@/components/Layout/VendorLayout';
import { VendorSidebar } from '@/components/vendor/VendorSidebar';
import { TrendingUp, DollarSign, ShoppingBag, Users } from 'lucide-react';

const VendorAnalytics = () => {
  const salesData = [
    { month: 'Jan', sales: 12500 },
    { month: 'Feb', sales: 15200 },
    { month: 'Mar', sales: 18900 },
    { month: 'Apr', sales: 16300 },
    { month: 'May', sales: 21500 },
    { month: 'Jun', sales: 24800 },
  ];

  const topProducts = [
    { name: 'Wireless Headphones', sales: 156, revenue: 31199.44 },
    { name: 'Smart Watch', sales: 89, revenue: 13349.11 },
    { name: 'Laptop Stand', sales: 234, revenue: 18711.66 },
  ];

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
              <h3 className="text-3xl font-bold mb-1">$24,800</h3>
              <p className="text-white/80">Total Revenue</p>
              <p className="text-sm text-white/60 mt-2">+15.3% from last month</p>
            </div>

            <div className="bg-card border border-border p-6 rounded-lg">
              <ShoppingBag className="w-8 h-8 mb-3 text-primary" />
              <h3 className="text-3xl font-bold mb-1">479</h3>
              <p className="text-muted-foreground">Total Orders</p>
              <p className="text-sm text-success mt-2">+12.5% from last month</p>
            </div>

            <div className="bg-card border border-border p-6 rounded-lg">
              <Users className="w-8 h-8 mb-3 text-primary" />
              <h3 className="text-3xl font-bold mb-1">234</h3>
              <p className="text-muted-foreground">Active Customers</p>
              <p className="text-sm text-success mt-2">+8.1% from last month</p>
            </div>

            <div className="bg-card border border-border p-6 rounded-lg">
              <TrendingUp className="w-8 h-8 mb-3 text-primary" />
              <h3 className="text-3xl font-bold mb-1">$51.80</h3>
              <p className="text-muted-foreground">Avg Order Value</p>
              <p className="text-sm text-success mt-2">+5.2% from last month</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Sales Chart */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">Sales Overview</h2>
              <div className="space-y-4">
                {salesData.map((data, index) => (
                  <div key={data.month}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{data.month}</span>
                      <span className="text-sm font-bold">${data.sales.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-primary h-2 rounded-full transition-smooth"
                        style={{ width: `${(data.sales / 25000) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">Top Products</h2>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={product.name} className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-primary text-white font-bold">
                      #{index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.sales} sales</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${product.revenue.toLocaleString()}</p>
                      <p className="text-xs text-success">Revenue</p>
                    </div>
                  </div>
                ))}
              </div>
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
