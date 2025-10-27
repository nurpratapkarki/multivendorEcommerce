import { Package, DollarSign, TrendingUp, Users } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ComponentType<{ className?: string }>;
  trend: 'up' | 'down';
}

export const StatCard = ({ title, value, change, icon: Icon, trend }: StatCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 rounded-lg bg-primary/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${trend === 'up' ? 'text-success' : 'text-destructive'
          }`}>
          <TrendingUp className={`w-4 h-4 ${trend === 'down' ? 'rotate-180' : ''}`} />
          {change}
        </div>
      </div>
      <h3 className="text-2xl font-bold mb-1">{value}</h3>
      <p className="text-sm text-muted-foreground">{title}</p>
    </div>
  );
};

interface VendorStatsProps {
  stats?: {
    total_revenue: number;
    total_orders: number;
    total_products: number;
    pending_orders: number;
    low_stock_products: number;
    rating: number;
    review_count: number;
  } | null;
}

export const VendorStats = ({ stats }: VendorStatsProps) => {
  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-card border border-border rounded-lg p-6 animate-pulse">
            <div className="h-12 bg-muted rounded mb-4"></div>
            <div className="h-8 bg-muted rounded mb-2"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Products',
      value: stats.total_products.toString(),
      change: `${stats.low_stock_products} low stock`,
      icon: Package,
      trend: 'up' as const
    },
    {
      title: 'Total Revenue',
      value: `$${stats.total_revenue.toFixed(2)}`,
      change: `${stats.rating.toFixed(1)} ⭐`,
      icon: DollarSign,
      trend: 'up' as const
    },
    {
      title: 'Total Orders',
      value: stats.total_orders.toString(),
      change: `${stats.pending_orders} pending`,
      icon: Package,
      trend: 'up' as const
    },
    {
      title: 'Reviews',
      value: stats.review_count.toString(),
      change: `${stats.rating.toFixed(1)} avg`,
      icon: Users,
      trend: 'up' as const
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {statCards.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
};
