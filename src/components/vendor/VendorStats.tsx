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
        <div className={`flex items-center gap-1 text-sm font-medium ${
          trend === 'up' ? 'text-success' : 'text-destructive'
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

export const VendorStats = () => {
  const stats = [
    { title: 'Total Products', value: '156', change: '+12%', icon: Package, trend: 'up' as const },
    { title: 'Total Sales', value: '$12,345', change: '+8.2%', icon: DollarSign, trend: 'up' as const },
    { title: 'Orders', value: '89', change: '+23%', icon: Package, trend: 'up' as const },
    { title: 'Customers', value: '234', change: '+5.1%', icon: Users, trend: 'up' as const },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
};
